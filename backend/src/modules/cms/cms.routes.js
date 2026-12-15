import express from "express";
import authenticateUser from "../../app/middlewares/authenticateUser.js";
import requireAdmin from "../../app/middlewares/requireAdmin.js";
import upload from "../../app/middlewares/upload.middleware.js";
import {
  createAdminPage,
  createFaq,
  deleteAdminPage,
  deleteFaq,
  deleteMediaAsset,
  duplicateAdminPage,
  getAdminPageById,
  getCmsOverview,
  getFooterAdmin,
  getGlobalSettingsAdmin,
  getNavigationAdmin,
  getPageRevisions,
  getPricingCmsOverview,
  getPublicBootstrap,
  getPublicFaqs,
  getPublicPageBySlug,
  listAdminPages,
  listFaqsAdmin,
  listMediaAssets,
  previewAdminPage,
  publishAdminPage,
  publishFooter,
  publishGlobalSettings,
  publishNavigation,
  reorderFaqs,
  restorePageRevision,
  saveAdminPageDraft,
  saveFooterDraft,
  saveGlobalSettingsDraft,
  saveNavigationDraft,
  unpublishAdminPage,
  updateFaq,
  updateMediaAsset,
  uploadMediaAsset,
} from "./cms.controller.js";

/* ================= ADMIN CMS ROUTES (/api/admin/cms) ================= */

export const adminCmsRouter = express.Router();
adminCmsRouter.use(authenticateUser, requireAdmin);

adminCmsRouter.get("/overview", getCmsOverview);

// Pages & Page Builder
adminCmsRouter.get("/pages", listAdminPages);
adminCmsRouter.post("/pages", createAdminPage);
adminCmsRouter.get("/pages/:id", getAdminPageById);
adminCmsRouter.put("/pages/:id/draft", saveAdminPageDraft);
adminCmsRouter.post("/pages/:id/publish", publishAdminPage);
adminCmsRouter.post("/pages/:id/unpublish", unpublishAdminPage);
adminCmsRouter.post("/pages/:id/duplicate", duplicateAdminPage);
adminCmsRouter.get("/pages/:id/preview", previewAdminPage);
adminCmsRouter.get("/pages/:id/revisions", getPageRevisions);
adminCmsRouter.post("/pages/:id/revisions/:revisionId/restore", restorePageRevision);
adminCmsRouter.delete("/pages/:id", deleteAdminPage);

// Media Library
adminCmsRouter.get("/media", listMediaAssets);
adminCmsRouter.post("/media/upload", upload.single("file"), uploadMediaAsset);
adminCmsRouter.put("/media/:id", upload.single("file"), updateMediaAsset);
adminCmsRouter.delete("/media/:id", deleteMediaAsset);

// Navigation, Footer, Settings
adminCmsRouter.get("/navigation", getNavigationAdmin);
adminCmsRouter.put("/navigation", saveNavigationDraft);
adminCmsRouter.post("/navigation/publish", publishNavigation);

adminCmsRouter.get("/footer", getFooterAdmin);
adminCmsRouter.put("/footer", saveFooterDraft);
adminCmsRouter.post("/footer/publish", publishFooter);

adminCmsRouter.get("/settings", getGlobalSettingsAdmin);
adminCmsRouter.put("/settings", saveGlobalSettingsDraft);
adminCmsRouter.post("/settings/publish", publishGlobalSettings);

// FAQ Manager
adminCmsRouter.get("/faqs", listFaqsAdmin);
adminCmsRouter.post("/faqs", createFaq);
adminCmsRouter.patch("/faqs/reorder", reorderFaqs);
adminCmsRouter.put("/faqs/:id", updateFaq);
adminCmsRouter.delete("/faqs/:id", deleteFaq);

// Pricing overview (authoritative plan metrics + marketing page ref)
adminCmsRouter.get("/pricing-plans", getPricingCmsOverview);

/* ================= PUBLIC CMS ROUTES (/api/public/cms) ================= */

export const publicCmsRouter = express.Router();

publicCmsRouter.get("/bootstrap", getPublicBootstrap);
publicCmsRouter.get("/pages/:slug", getPublicPageBySlug);
publicCmsRouter.get("/faqs", getPublicFaqs);
