import api from "../../../services/api.js";

/* ================= OVERVIEW ================= */
export const getCmsOverviewApi = async () => {
  const res = await api.get("/admin/cms/overview");
  return res.data?.data;
};

/* ================= PAGES & PAGE BUILDER ================= */
export const listCmsPagesApi = async (params = {}) => {
  const res = await api.get("/admin/cms/pages", { params });
  return res.data?.data;
};

export const createCmsPageApi = async (payload) => {
  const res = await api.post("/admin/cms/pages", payload);
  return res.data?.data;
};

export const getCmsPageByIdApi = async (id) => {
  const res = await api.get(`/admin/cms/pages/${id}`);
  return res.data?.data;
};

export const saveCmsPageDraftApi = async (id, payload) => {
  const res = await api.put(`/admin/cms/pages/${id}/draft`, payload);
  return res.data?.data;
};

export const publishCmsPageApi = async (id, note = "") => {
  const res = await api.post(`/admin/cms/pages/${id}/publish`, { note });
  return res.data?.data;
};

export const unpublishCmsPageApi = async (id) => {
  const res = await api.post(`/admin/cms/pages/${id}/unpublish`);
  return res.data?.data;
};

export const duplicateCmsPageApi = async (id) => {
  const res = await api.post(`/admin/cms/pages/${id}/duplicate`);
  return res.data?.data;
};

export const previewCmsPageApi = async (id) => {
  const res = await api.get(`/admin/cms/pages/${id}/preview`);
  return res.data?.data;
};

export const getCmsPageRevisionsApi = async (id) => {
  const res = await api.get(`/admin/cms/pages/${id}/revisions`);
  return res.data?.data;
};

export const restoreCmsPageRevisionApi = async (id, revisionId) => {
  const res = await api.post(`/admin/cms/pages/${id}/revisions/${revisionId}/restore`);
  return res.data?.data;
};

export const deleteCmsPageApi = async (id) => {
  const res = await api.delete(`/admin/cms/pages/${id}`);
  return res.data?.data;
};

/* ================= MEDIA LIBRARY ================= */
export const listMediaAssetsApi = async (params = {}) => {
  const res = await api.get("/admin/cms/media", { params });
  return res.data?.data;
};

export const uploadMediaAssetApi = async (file, meta = {}) => {
  const formData = new FormData();
  formData.append("file", file);
  if (meta.title) formData.append("title", meta.title);
  if (meta.altText) formData.append("altText", meta.altText);

  const res = await api.post("/admin/cms/media/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data?.data;
};

export const updateMediaAssetApi = async (id, { file, title, altText }) => {
  const formData = new FormData();
  if (file) formData.append("file", file);
  if (title !== undefined) formData.append("title", title);
  if (altText !== undefined) formData.append("altText", altText);

  const res = await api.put(`/admin/cms/media/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data?.data;
};

export const deleteMediaAssetApi = async (id, force = false) => {
  const res = await api.delete(`/admin/cms/media/${id}`, {
    params: force ? { force: "true" } : {},
  });
  return res.data?.data;
};

/* ================= NAVIGATION, FOOTER, SETTINGS ================= */
export const getNavigationAdminApi = async () => {
  const res = await api.get("/admin/cms/navigation");
  return res.data?.data;
};

export const saveNavigationDraftApi = async (payload) => {
  const res = await api.put("/admin/cms/navigation", payload);
  return res.data?.data;
};

export const publishNavigationApi = async () => {
  const res = await api.post("/admin/cms/navigation/publish");
  return res.data?.data;
};

export const getFooterAdminApi = async () => {
  const res = await api.get("/admin/cms/footer");
  return res.data?.data;
};

export const saveFooterDraftApi = async (payload) => {
  const res = await api.put("/admin/cms/footer", payload);
  return res.data?.data;
};

export const publishFooterApi = async () => {
  const res = await api.post("/admin/cms/footer/publish");
  return res.data?.data;
};

export const getGlobalSettingsAdminApi = async () => {
  const res = await api.get("/admin/cms/settings");
  return res.data?.data;
};

export const saveGlobalSettingsDraftApi = async (payload) => {
  const res = await api.put("/admin/cms/settings", payload);
  return res.data?.data;
};

export const publishGlobalSettingsApi = async () => {
  const res = await api.post("/admin/cms/settings/publish");
  return res.data?.data;
};

/* ================= FAQS & PRICING OVERVIEW ================= */
export const listFaqsAdminApi = async (pageSlug = "") => {
  const res = await api.get("/admin/cms/faqs", {
    params: pageSlug ? { pageSlug } : {},
  });
  return res.data?.data || [];
};

export const createFaqApi = async (payload) => {
  const res = await api.post("/admin/cms/faqs", payload);
  return res.data?.data;
};

export const updateFaqApi = async (id, payload) => {
  const res = await api.put(`/admin/cms/faqs/${id}`, payload);
  return res.data?.data;
};

export const reorderFaqsApi = async (orderedIds) => {
  const res = await api.patch("/admin/cms/faqs/reorder", { orderedIds });
  return res.data?.data || [];
};

export const deleteFaqApi = async (id) => {
  const res = await api.delete(`/admin/cms/faqs/${id}`);
  return res.data?.data;
};

export const getPricingCmsOverviewApi = async () => {
  const res = await api.get("/admin/cms/pricing-plans");
  return res.data?.data;
};
