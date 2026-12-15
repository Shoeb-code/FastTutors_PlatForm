import crypto from "crypto";
import CMSPage from "./models/cmsPage.model.js";
import CMSRevision from "./models/cmsRevision.model.js";
import MediaAsset from "./models/mediaAsset.model.js";
import NavigationConfig from "./models/navigationConfig.model.js";
import FooterConfig from "./models/footerConfig.model.js";
import GlobalSiteSettings from "./models/globalSiteSettings.model.js";
import FAQ from "./models/faq.model.js";
import SubscriptionPlan from "../subscriptions/subscriptionPlan.model.js";
import cloudinary from "../../app/config/cloudinary.js";
import uploadToCloudinary from "../../app/utils/uploadToCloudinary.js";
import {
  normalizeSlug,
  sanitizeCmsValue,
  sanitizePlainText,
  sanitizeRichText,
  sanitizeUrl,
} from "./utils/sanitizeCms.js";

const RESERVED_SLUGS = new Set([
  "admin",
  "api",
  "auth",
  "login",
  "parent-login",
  "forgot-password",
  "tutor-register",
  "parent",
  "tutor",
]);

const ALLOWED_IMAGE_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
]);

function httpError(status, message) {
  const err = new Error(message);
  err.status = status;
  return err;
}

function verifyImageMagicBytes(buffer, mimeType) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) return false;
  if (mimeType === "image/jpeg") {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mimeType === "image/png") {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (mimeType === "image/gif") {
    const head = buffer.subarray(0, 6).toString("ascii");
    return head === "GIF87a" || head === "GIF89a";
  }
  if (mimeType === "image/webp") {
    return (
      buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
      buffer.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  if (mimeType === "image/avif") {
    return buffer.subarray(4, 8).toString("ascii") === "ftyp";
  }
  return false;
}

async function createPageRevision({ page, action, snapshot, adminUser, note = "" }) {
  const latest = await CMSRevision.findOne({ pageId: page._id })
    .sort({ version: -1 })
    .select("version")
    .lean();

  const nextVersion = (latest?.version || 0) + 1;

  return CMSRevision.create({
    pageId: page._id,
    pageSlug: page.slug,
    pageTitle: page.title,
    version: nextVersion,
    action,
    note: sanitizePlainText(note).slice(0, 240),
    snapshot,
    createdBy: adminUser,
  });
}

/* =========================================================
   ADMIN OVERVIEW
   ========================================================= */

export async function getCmsOverviewService() {
  const [
    totalPages,
    publishedPages,
    draftPages,
    totalMedia,
    totalFaqs,
    allPagesForSections,
    recentlyUpdatedPages,
    recentActivity,
  ] = await Promise.all([
    CMSPage.countDocuments(),
    CMSPage.countDocuments({ status: "published" }),
    CMSPage.countDocuments({ status: "draft" }),
    MediaAsset.countDocuments(),
    FAQ.countDocuments(),
    CMSPage.find().select("draftSnapshot.sections publishedSnapshot.sections").lean(),
    CMSPage.find()
      .sort({ updatedAt: -1 })
      .limit(6)
      .select("title slug routePath pageType status hasUnpublishedChanges updatedAt publishedAt updatedBy")
      .lean(),
    CMSRevision.find()
      .sort({ createdAt: -1 })
      .limit(8)
      .select("pageId pageSlug pageTitle version action note createdBy createdAt")
      .lean(),
  ]);

  const totalSections = allPagesForSections.reduce((acc, doc) => {
    const count =
      doc.draftSnapshot?.sections?.length ??
      doc.publishedSnapshot?.sections?.length ??
      0;
    return acc + count;
  }, 0);

  return {
    metrics: {
      totalPages,
      publishedPages,
      draftPages,
      totalSections,
      totalMedia,
      totalFaqs,
    },
    recentlyUpdatedPages,
    recentActivity,
  };
}

/* =========================================================
   PAGES CRUD + BUILDER WORKFLOW
   ========================================================= */

export async function listAdminPagesService(query = {}) {
  const { search = "", status = "", sortBy = "updatedAt", page = 1, limit = 50 } = query;

  const filter = {};
  if (status === "published" || status === "draft") {
    filter.status = status;
  }
  if (search && String(search).trim()) {
    const regex = new RegExp(String(search).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [{ title: regex }, { slug: regex }, { routePath: regex }];
  }

  const sortMap = {
    updatedAt: { updatedAt: -1 },
    title: { title: 1 },
    publishedAt: { publishedAt: -1 },
  };
  const sort = sortMap[sortBy] || sortMap.updatedAt;

  const pageNum = Math.max(1, Number(page) || 1);
  const limitNum = Math.min(100, Math.max(1, Number(limit) || 50));

  const [items, total] = await Promise.all([
    CMSPage.find(filter)
      .sort(sort)
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum)
      .select("-draftSnapshot.contentPayload -publishedSnapshot.contentPayload")
      .lean(),
    CMSPage.countDocuments(filter),
  ]);

  return {
    pages: items.map((doc) => ({
      ...doc,
      sectionCount: doc.draftSnapshot?.sections?.length || 0,
      seo: doc.draftSnapshot?.seo || {},
    })),
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum) || 1,
    },
  };
}

export async function createAdminPageService(payload, adminUser) {
  const title = sanitizePlainText(payload?.title || "");
  if (!title || title.length < 2) {
    throw httpError(400, "Page title must be at least 2 characters.");
  }

  const rawSlug = payload?.slug || title;
  const slug = normalizeSlug(rawSlug);
  if (!slug || slug.length < 2) {
    throw httpError(400, "Please provide a valid URL slug.");
  }
  if (RESERVED_SLUGS.has(slug)) {
    throw httpError(400, `Slug "${slug}" is reserved by system routes.`);
  }

  const existing = await CMSPage.findOne({ slug }).select("_id").lean();
  if (existing) {
    throw httpError(409, `A page with slug "${slug}" already exists.`);
  }

  const sanitizedSections = Array.isArray(payload?.sections)
    ? sanitizeCmsValue(payload.sections).map((s, idx) => ({
        sectionId: sanitizePlainText(s.sectionId || `sec-${Date.now()}-${idx}`),
        type: sanitizePlainText(s.type || "rich-text"),
        title: sanitizePlainText(s.title || "Section"),
        enabled: s.enabled !== false,
        order: Number.isFinite(Number(s.order)) ? Number(s.order) : idx + 1,
        theme: sanitizePlainText(s.theme || "white"),
        content: sanitizeCmsValue(s.content || {}),
      }))
    : [
        {
          sectionId: `hero-${Date.now()}`,
          type: "hero",
          title: "Hero Section",
          enabled: true,
          order: 1,
          theme: "ivory",
          content: {
            eyebrow: "FASTTUTORS",
            title,
            description: "Manage this page layout and content using the visual Page Builder.",
            primaryLabel: "Explore Tutors",
            primaryHref: "/find-tutors",
            secondaryLabel: "",
            secondaryHref: "",
          },
        },
      ];

  const seo = sanitizeCmsValue({
    title: payload?.seo?.title || `${title} | FastTutors`,
    description:
      payload?.seo?.description ||
      "Discover trusted educators and personalized learning support on FastTutors.",
    canonicalUrl: payload?.seo?.canonicalUrl || `https://fasttutors.in/pages/${slug}`,
    ogTitle: payload?.seo?.ogTitle || `${title} | FastTutors`,
    ogDescription: payload?.seo?.ogDescription || "",
    ogImage: payload?.seo?.ogImage || "",
    noIndex: Boolean(payload?.seo?.noIndex),
  });

  const draftSnapshot = {
    title,
    sections: sanitizedSections,
    contentPayload: sanitizeCmsValue(payload?.contentPayload || {}),
    seo,
    updatedAt: new Date(),
  };

  const doc = await CMSPage.create({
    title,
    slug,
    routePath: `/pages/${slug}`,
    pageType: "custom",
    isSystemPage: false,
    renderMode: "sections",
    status: "draft",
    hasUnpublishedChanges: true,
    draftSnapshot,
    publishedSnapshot: null,
    updatedBy: adminUser,
  });

  await createPageRevision({
    page: doc,
    action: "create",
    snapshot: draftSnapshot,
    adminUser,
    note: "Created page draft",
  });

  return doc;
}

export async function getAdminPageByIdService(id) {
  const page = await CMSPage.findById(id).lean();
  if (!page) {
    throw httpError(404, "CMS page not found.");
  }
  return page;
}

export async function saveAdminPageDraftService(id, payload, adminUser) {
  const page = await CMSPage.findById(id);
  if (!page) {
    throw httpError(404, "CMS page not found.");
  }

  const nextTitle = payload?.title
    ? sanitizePlainText(payload.title)
    : page.title;

  if (!nextTitle || nextTitle.length < 2) {
    throw httpError(400, "Page title must be at least 2 characters.");
  }

  // Only allow slug edits on non-system pages, enforcing uniqueness
  if (payload?.slug !== undefined && !page.isSystemPage) {
    const candidateSlug = normalizeSlug(payload.slug);
    if (!candidateSlug || candidateSlug.length < 2) {
      throw httpError(400, "Invalid page slug.");
    }
    if (RESERVED_SLUGS.has(candidateSlug)) {
      throw httpError(400, `Slug "${candidateSlug}" is reserved.`);
    }
    if (candidateSlug !== page.slug) {
      const clash = await CMSPage.findOne({ slug: candidateSlug, _id: { $ne: page._id } })
        .select("_id")
        .lean();
      if (clash) {
        throw httpError(409, `Slug "${candidateSlug}" is already in use.`);
      }
      page.slug = candidateSlug;
      page.routePath = `/pages/${candidateSlug}`;
    }
  }

  const rawSections = Array.isArray(payload?.sections)
    ? payload.sections
    : page.draftSnapshot?.sections || [];

  const sanitizedSections = rawSections.map((section, idx) => ({
    sectionId: sanitizePlainText(section.sectionId || `section-${idx + 1}`),
    type: sanitizePlainText(section.type || "rich-text"),
    title: sanitizePlainText(section.title || "Section"),
    enabled: section.enabled !== false,
    order: idx + 1,
    theme: sanitizePlainText(section.theme || "white"),
    content: sanitizeCmsValue(section.content || {}),
  }));

  const currentSeo = page.draftSnapshot?.seo?.toObject
    ? page.draftSnapshot.seo.toObject()
    : page.draftSnapshot?.seo || {};

  const nextSeo = payload?.seo
    ? {
        title: sanitizePlainText(payload.seo.title ?? currentSeo.title ?? ""),
        description: sanitizePlainText(payload.seo.description ?? currentSeo.description ?? ""),
        canonicalUrl: sanitizeUrl(payload.seo.canonicalUrl ?? currentSeo.canonicalUrl ?? ""),
        ogTitle: sanitizePlainText(payload.seo.ogTitle ?? currentSeo.ogTitle ?? ""),
        ogDescription: sanitizePlainText(
          payload.seo.ogDescription ?? currentSeo.ogDescription ?? ""
        ),
        ogImage: sanitizeUrl(payload.seo.ogImage ?? currentSeo.ogImage ?? ""),
        noIndex: Boolean(payload.seo.noIndex),
      }
    : currentSeo;

  const nextPayload =
    payload?.contentPayload !== undefined
      ? sanitizeCmsValue(payload.contentPayload)
      : page.draftSnapshot?.contentPayload || {};

  const draftSnapshot = {
    title: nextTitle,
    sections: sanitizedSections,
    contentPayload: nextPayload,
    seo: nextSeo,
    updatedAt: new Date(),
  };

  page.title = nextTitle;
  page.draftSnapshot = draftSnapshot;
  page.hasUnpublishedChanges = true;
  page.updatedBy = adminUser;

  await page.save();

  await createPageRevision({
    page,
    action: "draft",
    snapshot: draftSnapshot,
    adminUser,
    note: payload?.note || "Saved draft changes",
  });

  return page.toObject();
}

export async function publishAdminPageService(id, adminUser, note = "Published changes") {
  const page = await CMSPage.findById(id);
  if (!page) {
    throw httpError(404, "CMS page not found.");
  }

  const snapshot = page.draftSnapshot?.toObject
    ? page.draftSnapshot.toObject()
    : JSON.parse(JSON.stringify(page.draftSnapshot || {}));

  snapshot.updatedAt = new Date();

  page.publishedSnapshot = snapshot;
  page.status = "published";
  page.hasUnpublishedChanges = false;
  page.publishedAt = new Date();
  page.publishedBy = adminUser;
  page.updatedBy = adminUser;

  await page.save();

  await createPageRevision({
    page,
    action: "publish",
    snapshot,
    adminUser,
    note,
  });

  return page.toObject();
}

export async function unpublishAdminPageService(id, adminUser) {
  const page = await CMSPage.findById(id);
  if (!page) {
    throw httpError(404, "CMS page not found.");
  }
  if (page.isSystemPage && page.slug === "home") {
    throw httpError(400, "The primary Homepage cannot be unpublished completely.");
  }

  page.status = "draft";
  page.hasUnpublishedChanges = true;
  page.updatedBy = adminUser;

  await page.save();

  await createPageRevision({
    page,
    action: "unpublish",
    snapshot: page.draftSnapshot,
    adminUser,
    note: "Unpublished page",
  });

  return page.toObject();
}

export async function duplicateAdminPageService(id, adminUser) {
  const source = await CMSPage.findById(id).lean();
  if (!source) {
    throw httpError(404, "Source page not found.");
  }

  const baseSlug = normalizeSlug(`${source.slug}-copy`);
  let slug = baseSlug;
  let suffix = 2;
  while (await CMSPage.findOne({ slug }).select("_id").lean()) {
    slug = `${baseSlug}-${suffix++}`;
  }

  const clonedTitle = `${source.title} (Copy)`;
  const clonedDraft = JSON.parse(JSON.stringify(source.draftSnapshot || {}));
  clonedDraft.title = clonedTitle;
  clonedDraft.updatedAt = new Date();
  if (clonedDraft.seo) {
    clonedDraft.seo.canonicalUrl = `https://fasttutors.in/pages/${slug}`;
  }

  const doc = await CMSPage.create({
    title: clonedTitle,
    slug,
    routePath: `/pages/${slug}`,
    pageType: "custom",
    isSystemPage: false,
    renderMode: source.renderMode === "structured" ? "sections" : source.renderMode,
    status: "draft",
    hasUnpublishedChanges: true,
    draftSnapshot: clonedDraft,
    publishedSnapshot: null,
    updatedBy: adminUser,
  });

  await createPageRevision({
    page: doc,
    action: "create",
    snapshot: clonedDraft,
    adminUser,
    note: `Duplicated from "${source.title}"`,
  });

  return doc.toObject();
}

export async function deleteAdminPageService(id) {
  const page = await CMSPage.findById(id);
  if (!page) {
    throw httpError(404, "CMS page not found.");
  }
  if (page.isSystemPage) {
    throw httpError(403, "System-critical routes cannot be deleted.");
  }

  await CMSRevision.deleteMany({ pageId: page._id });
  await CMSPage.deleteOne({ _id: page._id });

  return { deletedId: id, slug: page.slug };
}

export async function previewAdminPageService(id) {
  const page = await CMSPage.findById(id).lean();
  if (!page) {
    throw httpError(404, "CMS page not found.");
  }
  return {
    id: page._id,
    title: page.title,
    slug: page.slug,
    routePath: page.routePath,
    status: page.status,
    renderMode: page.renderMode,
    hasUnpublishedChanges: page.hasUnpublishedChanges,
    previewSnapshot: page.draftSnapshot,
  };
}

export async function getPageRevisionsService(id) {
  const page = await CMSPage.findById(id).select("title slug").lean();
  if (!page) {
    throw httpError(404, "CMS page not found.");
  }
  const revisions = await CMSRevision.find({ pageId: id })
    .sort({ version: -1 })
    .limit(25)
    .lean();
  return { page, revisions };
}

export async function restorePageRevisionService(pageId, revisionId, adminUser) {
  const [page, revision] = await Promise.all([
    CMSPage.findById(pageId),
    CMSRevision.findOne({ _id: revisionId, pageId }),
  ]);

  if (!page) throw httpError(404, "CMS page not found.");
  if (!revision) throw httpError(404, "Revision not found.");

  const restored = JSON.parse(JSON.stringify(revision.snapshot || {}));
  restored.updatedAt = new Date();

  page.draftSnapshot = restored;
  if (restored.title) page.title = restored.title;
  page.hasUnpublishedChanges = true;
  page.updatedBy = adminUser;

  await page.save();

  await createPageRevision({
    page,
    action: "restore",
    snapshot: restored,
    adminUser,
    note: `Restored revision v${revision.version}`,
  });

  return page.toObject();
}

/* =========================================================
   MEDIA LIBRARY
   ========================================================= */

export async function listMediaAssetsService(query = {}) {
  const { search = "", mimeType = "", page = 1, limit = 24 } = query;
  const filter = {};
  if (mimeType && ALLOWED_IMAGE_MIME.has(mimeType)) {
    filter.mimeType = mimeType;
  }
  if (search && String(search).trim()) {
    const regex = new RegExp(String(search).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = [{ title: regex }, { filename: regex }, { altText: regex }];
  }

  const pageNum = Math.max(1, Number(page) || 1);
  const limitNum = Math.min(100, Math.max(1, Number(limit) || 24));

  const [assets, total] = await Promise.all([
    MediaAsset.find(filter)
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum)
      .lean(),
    MediaAsset.countDocuments(filter),
  ]);

  return {
    assets,
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum) || 1,
    },
  };
}

export async function uploadMediaAssetService(file, body, adminUser) {
  if (!file) {
    throw httpError(400, "No image file provided.");
  }
  if (!ALLOWED_IMAGE_MIME.has(file.mimetype)) {
    throw httpError(
      400,
      "Unsupported file type. Only JPEG, PNG, WebP, GIF, and AVIF images are allowed."
    );
  }
  if (!verifyImageMagicBytes(file.buffer, file.mimetype)) {
    throw httpError(400, "Invalid or corrupted image file header.");
  }
  if (file.size > 5 * 1024 * 1024) {
    throw httpError(400, "Image exceeds the 5MB maximum file size.");
  }

  const extMap = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
    "image/avif": "avif",
  };

  const safeBase = sanitizePlainText(file.originalname || "asset")
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48) || "cms-image";

  const uniqueFilename = `${safeBase}-${Date.now()}-${crypto.randomBytes(4).toString("hex")}.${extMap[file.mimetype]}`;

  const uploadResult = await uploadToCloudinary(file, "fasttutors/cms");

  const asset = await MediaAsset.create({
    title: sanitizePlainText(body?.title || safeBase).slice(0, 120) || safeBase,
    filename: uniqueFilename,
    url: uploadResult.secure_url,
    publicId: uploadResult.public_id || "",
    mimeType: file.mimetype,
    sizeBytes: Number(file.size || uploadResult.bytes || 0),
    width: Number(uploadResult.width || 0),
    height: Number(uploadResult.height || 0),
    altText: sanitizePlainText(body?.altText || "").slice(0, 240),
    folder: "fasttutors/cms",
    uploadedBy: adminUser,
  });

  return asset.toObject();
}

export async function updateMediaAssetService(id, file, body, adminUser) {
  const asset = await MediaAsset.findById(id);
  if (!asset) {
    throw httpError(404, "Media asset not found.");
  }

  if (file) {
    if (!ALLOWED_IMAGE_MIME.has(file.mimetype) || !verifyImageMagicBytes(file.buffer, file.mimetype)) {
      throw httpError(400, "Invalid replacement image file.");
    }
    const oldPublicId = asset.publicId;
    const uploadResult = await uploadToCloudinary(file, "fasttutors/cms");
    asset.url = uploadResult.secure_url;
    asset.publicId = uploadResult.public_id || "";
    asset.mimeType = file.mimetype;
    asset.sizeBytes = Number(file.size || uploadResult.bytes || 0);
    asset.width = Number(uploadResult.width || 0);
    asset.height = Number(uploadResult.height || 0);

    if (oldPublicId) {
      cloudinary.uploader.destroy(oldPublicId).catch(() => {});
    }
  }

  if (body?.title !== undefined) {
    asset.title = sanitizePlainText(body.title).slice(0, 120) || asset.title;
  }
  if (body?.altText !== undefined) {
    asset.altText = sanitizePlainText(body.altText).slice(0, 240);
  }
  asset.uploadedBy = adminUser;

  await asset.save();
  return asset.toObject();
}

export async function deleteMediaAssetService(id, force = false) {
  const asset = await MediaAsset.findById(id);
  if (!asset) {
    throw httpError(404, "Media asset not found.");
  }

  if (!force && asset.url) {
    const escapedUrl = asset.url.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(escapedUrl);
    const inUsePage = await CMSPage.findOne({
      $or: [
        { "draftSnapshot.seo.ogImage": asset.url },
        { "draftSnapshot.sections.content.image": regex },
        { "draftSnapshot.sections.content.desktopImage": regex },
      ],
    })
      .select("title slug")
      .lean();

    if (inUsePage) {
      throw httpError(
        409,
        `Image is currently referenced on page "${inUsePage.title}". Confirm forced deletion if you still want to remove it.`
      );
    }
  }

  if (asset.publicId) {
    cloudinary.uploader.destroy(asset.publicId).catch(() => {});
  }
  await MediaAsset.deleteOne({ _id: asset._id });

  return { deletedId: id };
}

/* =========================================================
   NAVIGATION / FOOTER / SETTINGS SINGLETONS
   ========================================================= */

export async function getNavigationAdminService() {
  return NavigationConfig.findOne({ key: "primary" }).lean();
}

export async function saveNavigationDraftService(payload, adminUser) {
  const sanitized = sanitizeCmsValue(payload);
  const doc = await NavigationConfig.findOne({ key: "primary" });
  if (!doc) throw httpError(404, "Navigation config not found.");

  doc.draft = sanitized;
  doc.hasUnpublishedChanges = true;
  doc.updatedBy = adminUser;
  await doc.save();
  return doc.toObject();
}

export async function publishNavigationService(adminUser) {
  const doc = await NavigationConfig.findOne({ key: "primary" });
  if (!doc) throw httpError(404, "Navigation config not found.");

  doc.published = JSON.parse(JSON.stringify(doc.draft));
  doc.hasUnpublishedChanges = false;
  doc.publishedAt = new Date();
  doc.updatedBy = adminUser;
  await doc.save();
  return doc.toObject();
}

export async function getFooterAdminService() {
  return FooterConfig.findOne({ key: "primary" }).lean();
}

export async function saveFooterDraftService(payload, adminUser) {
  const sanitized = sanitizeCmsValue(payload);
  const doc = await FooterConfig.findOne({ key: "primary" });
  if (!doc) throw httpError(404, "Footer config not found.");

  doc.draft = sanitized;
  doc.hasUnpublishedChanges = true;
  doc.updatedBy = adminUser;
  await doc.save();
  return doc.toObject();
}

export async function publishFooterService(adminUser) {
  const doc = await FooterConfig.findOne({ key: "primary" });
  if (!doc) throw httpError(404, "Footer config not found.");

  doc.published = JSON.parse(JSON.stringify(doc.draft));
  doc.hasUnpublishedChanges = false;
  doc.publishedAt = new Date();
  doc.updatedBy = adminUser;
  await doc.save();
  return doc.toObject();
}

export async function getGlobalSettingsAdminService() {
  return GlobalSiteSettings.findOne({ key: "global" }).lean();
}

export async function saveGlobalSettingsDraftService(payload, adminUser) {
  const sanitized = sanitizeCmsValue(payload);
  const doc = await GlobalSiteSettings.findOne({ key: "global" });
  if (!doc) throw httpError(404, "Global settings not found.");

  doc.draft = sanitized;
  doc.hasUnpublishedChanges = true;
  doc.updatedBy = adminUser;
  await doc.save();
  return doc.toObject();
}

export async function publishGlobalSettingsService(adminUser) {
  const doc = await GlobalSiteSettings.findOne({ key: "global" });
  if (!doc) throw httpError(404, "Global settings not found.");

  doc.published = JSON.parse(JSON.stringify(doc.draft));
  doc.hasUnpublishedChanges = false;
  doc.publishedAt = new Date();
  doc.updatedBy = adminUser;
  await doc.save();
  return doc.toObject();
}

/* =========================================================
   FAQ MANAGER
   ========================================================= */

export async function listFaqsAdminService(pageSlug = "") {
  const filter = {};
  if (pageSlug && String(pageSlug).trim()) {
    filter.pageSlugs = String(pageSlug).trim().toLowerCase();
  }
  return FAQ.find(filter).sort({ order: 1, createdAt: 1 }).lean();
}

export async function createFaqService(payload, adminUser) {
  const question = sanitizePlainText(payload?.question || "");
  const answer = sanitizeRichText(payload?.answer || "");
  if (!question || !answer) {
    throw httpError(400, "Question and answer are required.");
  }

  const pageSlugs = Array.isArray(payload?.pageSlugs)
    ? payload.pageSlugs.map((s) => normalizeSlug(s)).filter(Boolean)
    : [];

  const maxOrderDoc = await FAQ.findOne().sort({ order: -1 }).select("order").lean();
  const nextOrder = (maxOrderDoc?.order ?? 0) + 1;

  const faq = await FAQ.create({
    question,
    answer,
    pageSlugs,
    order: Number.isFinite(Number(payload?.order)) ? Number(payload.order) : nextOrder,
    enabled: payload?.enabled !== false,
    updatedBy: adminUser,
  });

  return faq.toObject();
}

export async function updateFaqService(id, payload, adminUser) {
  const faq = await FAQ.findById(id);
  if (!faq) throw httpError(404, "FAQ not found.");

  if (payload?.question !== undefined) {
    const q = sanitizePlainText(payload.question);
    if (!q) throw httpError(400, "Question cannot be empty.");
    faq.question = q;
  }
  if (payload?.answer !== undefined) {
    const a = sanitizeRichText(payload.answer);
    if (!a) throw httpError(400, "Answer cannot be empty.");
    faq.answer = a;
  }
  if (Array.isArray(payload?.pageSlugs)) {
    faq.pageSlugs = payload.pageSlugs.map((s) => normalizeSlug(s)).filter(Boolean);
  }
  if (payload?.enabled !== undefined) {
    faq.enabled = Boolean(payload.enabled);
  }
  if (payload?.order !== undefined && Number.isFinite(Number(payload.order))) {
    faq.order = Number(payload.order);
  }

  faq.updatedBy = adminUser;
  await faq.save();
  return faq.toObject();
}

export async function reorderFaqsService(orderedIds = []) {
  if (!Array.isArray(orderedIds)) {
    throw httpError(400, "orderedIds array is required.");
  }
  await Promise.all(
    orderedIds.map((id, idx) =>
      FAQ.updateOne({ _id: id }, { $set: { order: idx + 1 } })
    )
  );
  return FAQ.find().sort({ order: 1, createdAt: 1 }).lean();
}

export async function deleteFaqService(id) {
  const res = await FAQ.deleteOne({ _id: id });
  if (!res.deletedCount) throw httpError(404, "FAQ not found.");
  return { deletedId: id };
}

/* =========================================================
   AUTHORITATIVE PRICING READ-ONLY MIRROR
   ========================================================= */

export async function getAuthoritativePricingOverviewService() {
  const [plans, pricingPage] = await Promise.all([
    SubscriptionPlan.find().sort({ displayOrder: 1 }).lean(),
    CMSPage.findOne({ slug: "pricing" }).lean(),
  ]);
  return {
    plans: plans.map((p) => ({
      _id: p._id,
      name: p.name,
      slug: p.slug,
      priceInRupees: Math.round((p.price || 0) / 100),
      currency: p.currency,
      durationDays: p.durationDays,
      contactLimit: p.contactLimit,
      badge: p.badge,
      isActive: p.isActive,
      features: p.features || [],
    })),
    pricingPage,
  };
}

/* =========================================================
   PUBLIC READ APIs (PUBLISHED ONLY — NEVER EXPOSE DRAFTS)
   ========================================================= */

export async function getPublicBootstrapService() {
  const [navDoc, footerDoc, settingsDoc] = await Promise.all([
    NavigationConfig.findOne({ key: "primary" }).select("published publishedAt").lean(),
    FooterConfig.findOne({ key: "primary" }).select("published publishedAt").lean(),
    GlobalSiteSettings.findOne({ key: "global" }).select("published publishedAt").lean(),
  ]);

  return {
    navigation: navDoc?.published || null,
    footer: footerDoc?.published || null,
    settings: settingsDoc?.published || null,
  };
}

export async function getPublicPageBySlugService(rawSlug) {
  const slug = normalizeSlug(rawSlug || "");
  if (!slug) {
    throw httpError(400, "Page slug is required.");
  }

  const page = await CMSPage.findOne({ slug, status: "published" })
    .select("title slug routePath pageType renderMode publishedSnapshot publishedAt")
    .lean();

  if (!page || !page.publishedSnapshot) {
    return null;
  }

  const faqs = await FAQ.find({ pageSlugs: slug, enabled: true })
    .sort({ order: 1, createdAt: 1 })
    .select("question answer order")
    .lean();

  const snapshot = page.publishedSnapshot;
  const activeSections = Array.isArray(snapshot.sections)
    ? snapshot.sections
        .filter((s) => s && s.enabled !== false)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    : [];

  return {
    title: snapshot.title || page.title,
    slug: page.slug,
    routePath: page.routePath,
    pageType: page.pageType,
    renderMode: page.renderMode,
    publishedAt: page.publishedAt,
    sections: activeSections,
    contentPayload: snapshot.contentPayload || {},
    seo: snapshot.seo || {},
    faqs,
  };
}

export async function getPublicFaqsBySlugService(slug = "") {
  const filter = { enabled: true };
  if (slug) {
    filter.pageSlugs = normalizeSlug(slug);
  }
  return FAQ.find(filter).sort({ order: 1, createdAt: 1 }).select("question answer pageSlugs order").lean();
}
