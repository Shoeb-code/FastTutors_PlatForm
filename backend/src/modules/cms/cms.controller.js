import {
  createFaqService,
  createAdminPageService,
  deleteAdminPageService,
  deleteFaqService,
  deleteMediaAssetService,
  duplicateAdminPageService,
  getAdminPageByIdService,
  getAuthoritativePricingOverviewService,
  getCmsOverviewService,
  getFooterAdminService,
  getGlobalSettingsAdminService,
  getNavigationAdminService,
  getPageRevisionsService,
  getPublicBootstrapService,
  getPublicFaqsBySlugService,
  getPublicPageBySlugService,
  listAdminPagesService,
  listFaqsAdminService,
  listMediaAssetsService,
  previewAdminPageService,
  publishAdminPageService,
  publishFooterService,
  publishGlobalSettingsService,
  publishNavigationService,
  reorderFaqsService,
  restorePageRevisionService,
  saveAdminPageDraftService,
  saveFooterDraftService,
  saveGlobalSettingsDraftService,
  saveNavigationDraftService,
  unpublishAdminPageService,
  updateFaqService,
  updateMediaAssetService,
  uploadMediaAssetService,
} from "./cms.service.js";
import { ensureCmsSeeded } from "./cms.seed.js";

/* ================= ADMIN CONTROLLERS ================= */

export const getCmsOverview = async (req, res, next) => {
  try {
    await ensureCmsSeeded();
    const data = await getCmsOverviewService();
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return next(error);
  }
};

export const listAdminPages = async (req, res, next) => {
  try {
    await ensureCmsSeeded();
    const data = await listAdminPagesService(req.query);
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return next(error);
  }
};

export const createAdminPage = async (req, res, next) => {
  try {
    const data = await createAdminPageService(req.body, req.adminUser);
    return res.status(201).json({ success: true, message: "Page created in drafts.", data });
  } catch (error) {
    return next(error);
  }
};

export const getAdminPageById = async (req, res, next) => {
  try {
    const data = await getAdminPageByIdService(req.params.id);
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return next(error);
  }
};

export const saveAdminPageDraft = async (req, res, next) => {
  try {
    const data = await saveAdminPageDraftService(req.params.id, req.body, req.adminUser);
    return res.status(200).json({ success: true, message: "Draft saved.", data });
  } catch (error) {
    return next(error);
  }
};

export const publishAdminPage = async (req, res, next) => {
  try {
    const data = await publishAdminPageService(req.params.id, req.adminUser, req.body?.note);
    return res.status(200).json({ success: true, message: "Page published.", data });
  } catch (error) {
    return next(error);
  }
};

export const unpublishAdminPage = async (req, res, next) => {
  try {
    const data = await unpublishAdminPageService(req.params.id, req.adminUser);
    return res.status(200).json({ success: true, message: "Page unpublished.", data });
  } catch (error) {
    return next(error);
  }
};

export const duplicateAdminPage = async (req, res, next) => {
  try {
    const data = await duplicateAdminPageService(req.params.id, req.adminUser);
    return res.status(201).json({ success: true, message: "Page duplicated.", data });
  } catch (error) {
    return next(error);
  }
};

export const deleteAdminPage = async (req, res, next) => {
  try {
    const data = await deleteAdminPageService(req.params.id);
    return res.status(200).json({ success: true, message: "Page deleted.", data });
  } catch (error) {
    return next(error);
  }
};

export const previewAdminPage = async (req, res, next) => {
  try {
    const data = await previewAdminPageService(req.params.id);
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return next(error);
  }
};

export const getPageRevisions = async (req, res, next) => {
  try {
    const data = await getPageRevisionsService(req.params.id);
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return next(error);
  }
};

export const restorePageRevision = async (req, res, next) => {
  try {
    const data = await restorePageRevisionService(
      req.params.id,
      req.params.revisionId,
      req.adminUser
    );
    return res.status(200).json({ success: true, message: "Revision restored to draft.", data });
  } catch (error) {
    return next(error);
  }
};

/* ================= MEDIA LIBRARY CONTROLLERS ================= */

export const listMediaAssets = async (req, res, next) => {
  try {
    const data = await listMediaAssetsService(req.query);
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return next(error);
  }
};

export const uploadMediaAsset = async (req, res, next) => {
  try {
    const data = await uploadMediaAssetService(req.file, req.body, req.adminUser);
    return res.status(201).json({ success: true, message: "Media uploaded.", data });
  } catch (error) {
    return next(error);
  }
};

export const updateMediaAsset = async (req, res, next) => {
  try {
    const data = await updateMediaAssetService(req.params.id, req.file, req.body, req.adminUser);
    return res.status(200).json({ success: true, message: "Media updated.", data });
  } catch (error) {
    return next(error);
  }
};

export const deleteMediaAsset = async (req, res, next) => {
  try {
    const force = req.query.force === "true";
    const data = await deleteMediaAssetService(req.params.id, force);
    return res.status(200).json({ success: true, message: "Media deleted.", data });
  } catch (error) {
    return next(error);
  }
};

/* ================= NAVIGATION, FOOTER & SETTINGS ================= */

export const getNavigationAdmin = async (req, res, next) => {
  try {
    await ensureCmsSeeded();
    const data = await getNavigationAdminService();
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return next(error);
  }
};

export const saveNavigationDraft = async (req, res, next) => {
  try {
    const data = await saveNavigationDraftService(req.body, req.adminUser);
    return res.status(200).json({ success: true, message: "Navigation draft saved.", data });
  } catch (error) {
    return next(error);
  }
};

export const publishNavigation = async (req, res, next) => {
  try {
    const data = await publishNavigationService(req.adminUser);
    return res.status(200).json({ success: true, message: "Navigation published.", data });
  } catch (error) {
    return next(error);
  }
};

export const getFooterAdmin = async (req, res, next) => {
  try {
    await ensureCmsSeeded();
    const data = await getFooterAdminService();
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return next(error);
  }
};

export const saveFooterDraft = async (req, res, next) => {
  try {
    const data = await saveFooterDraftService(req.body, req.adminUser);
    return res.status(200).json({ success: true, message: "Footer draft saved.", data });
  } catch (error) {
    return next(error);
  }
};

export const publishFooter = async (req, res, next) => {
  try {
    const data = await publishFooterService(req.adminUser);
    return res.status(200).json({ success: true, message: "Footer published.", data });
  } catch (error) {
    return next(error);
  }
};

export const getGlobalSettingsAdmin = async (req, res, next) => {
  try {
    await ensureCmsSeeded();
    const data = await getGlobalSettingsAdminService();
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return next(error);
  }
};

export const saveGlobalSettingsDraft = async (req, res, next) => {
  try {
    const data = await saveGlobalSettingsDraftService(req.body, req.adminUser);
    return res.status(200).json({ success: true, message: "Settings draft saved.", data });
  } catch (error) {
    return next(error);
  }
};

export const publishGlobalSettings = async (req, res, next) => {
  try {
    const data = await publishGlobalSettingsService(req.adminUser);
    return res.status(200).json({ success: true, message: "Global settings published.", data });
  } catch (error) {
    return next(error);
  }
};

/* ================= FAQ & PRICING CONTROLLERS ================= */

export const listFaqsAdmin = async (req, res, next) => {
  try {
    await ensureCmsSeeded();
    const data = await listFaqsAdminService(req.query.pageSlug);
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return next(error);
  }
};

export const createFaq = async (req, res, next) => {
  try {
    const data = await createFaqService(req.body, req.adminUser);
    return res.status(201).json({ success: true, message: "FAQ created.", data });
  } catch (error) {
    return next(error);
  }
};

export const updateFaq = async (req, res, next) => {
  try {
    const data = await updateFaqService(req.params.id, req.body, req.adminUser);
    return res.status(200).json({ success: true, message: "FAQ updated.", data });
  } catch (error) {
    return next(error);
  }
};

export const reorderFaqs = async (req, res, next) => {
  try {
    const data = await reorderFaqsService(req.body?.orderedIds);
    return res.status(200).json({ success: true, message: "FAQ order updated.", data });
  } catch (error) {
    return next(error);
  }
};

export const deleteFaq = async (req, res, next) => {
  try {
    const data = await deleteFaqService(req.params.id);
    return res.status(200).json({ success: true, message: "FAQ deleted.", data });
  } catch (error) {
    return next(error);
  }
};

export const getPricingCmsOverview = async (req, res, next) => {
  try {
    await ensureCmsSeeded();
    const data = await getAuthoritativePricingOverviewService();
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return next(error);
  }
};

/* ================= PUBLIC CONTROLLERS ================= */

export const getPublicBootstrap = async (req, res, next) => {
  try {
    await ensureCmsSeeded();
    const data = await getPublicBootstrapService();
    res.set("Cache-Control", "public, max-age=30, stale-while-revalidate=60");
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return next(error);
  }
};

export const getPublicPageBySlug = async (req, res, next) => {
  try {
    await ensureCmsSeeded();
    const data = await getPublicPageBySlugService(req.params.slug);
    if (!data) {
      return res.status(404).json({ success: false, message: "Published page not found." });
    }
    res.set("Cache-Control", "public, max-age=30, stale-while-revalidate=60");
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return next(error);
  }
};

export const getPublicFaqs = async (req, res, next) => {
  try {
    await ensureCmsSeeded();
    const data = await getPublicFaqsBySlugService(req.query.pageSlug);
    return res.status(200).json({ success: true, data });
  } catch (error) {
    return next(error);
  }
};
