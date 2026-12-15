import { useEffect, useState } from "react";
import { Image as ImageIcon, Loader2, Save, UploadCloud } from "lucide-react";
import toast from "react-hot-toast";
import CmsMediaPickerModal from "../components/CmsMediaPickerModal.jsx";
import {
  getCmsPageByIdApi,
  listCmsPagesApi,
  publishCmsPageApi,
  saveCmsPageDraftApi,
} from "../services/cmsAdminApi.js";

export default function CmsSeoManagerPage() {
  const [pages, setPages] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [pageDoc, setPageDoc] = useState(null);
  const [slugDraft, setSlugDraft] = useState("");
  const [seo, setSeo] = useState({
    title: "",
    description: "",
    canonicalUrl: "",
    ogTitle: "",
    ogDescription: "",
    ogImage: "",
    noIndex: false,
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);

  useEffect(() => {
    listCmsPagesApi({ limit: 100 })
      .then((res) => {
        const list = res?.pages || [];
        setPages(list);
        if (list.length > 0) {
          setSelectedId(list[0]._id);
        } else {
          setLoading(false);
        }
      })
      .catch((err) => {
        toast.error(err?.response?.data?.message || "Failed to load pages");
        setLoading(false);
      });
  }, []);

  const [prevSelectedId, setPrevSelectedId] = useState("");
  if (selectedId && selectedId !== prevSelectedId) {
    setPrevSelectedId(selectedId);
    setLoading(true);
  }

  useEffect(() => {
    if (!selectedId) return;
    let active = true;
    getCmsPageByIdApi(selectedId)
      .then((doc) => {
        if (!active) return;
        setPageDoc(doc);
        setSlugDraft(doc.slug || "");
        const s = doc.draftSnapshot?.seo || {};
        setSeo({
          title: s.title || "",
          description: s.description || "",
          canonicalUrl: s.canonicalUrl || "",
          ogTitle: s.ogTitle || "",
          ogDescription: s.ogDescription || "",
          ogImage: s.ogImage || "",
          noIndex: Boolean(s.noIndex),
        });
      })
      .catch((err) => {
        if (active) toast.error(err?.response?.data?.message || "Failed to load SEO");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedId]);

  const handleSave = async () => {
    if (!pageDoc) return;
    setSaving(true);
    try {
      const updated = await saveCmsPageDraftApi(pageDoc._id, {
        title: pageDoc.title,
        slug: pageDoc.isSystemPage ? undefined : slugDraft,
        seo,
      });
      setPageDoc(updated);
      toast.success("SEO draft saved");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to save SEO");
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!pageDoc) return;
    if (!window.confirm(`Publish updated SEO metadata for "${pageDoc.title}"?`)) return;
    setPublishing(true);
    try {
      await saveCmsPageDraftApi(pageDoc._id, {
        title: pageDoc.title,
        slug: pageDoc.isSystemPage ? undefined : slugDraft,
        seo,
      });
      const pub = await publishCmsPageApi(pageDoc._id, "Published SEO updates");
      setPageDoc(pub);
      toast.success("SEO metadata published live");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Publish failed");
    } finally {
      setPublishing(false);
    }
  };

  const titleLen = seo.title.length;
  const descLen = seo.description.length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E6E2DA] pb-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B9684D]">
            SEARCH VISIBILITY
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#192B3A]">
            SEO Manager
          </h1>
          <p className="mt-1 text-sm text-[#65717C]">
            Configure meta titles, descriptions, canonical URLs, Open Graph tags, and indexing rules per page.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            aria-label="Select page for SEO"
            className="h-10 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0] px-3 text-xs font-semibold text-[#192B3A]"
          >
            {pages.map((p) => (
              <option key={p._id} value={p._id}>
                {p.title} ({p.routePath})
              </option>
            ))}
          </select>

          <button
            type="button"
            disabled={saving || loading}
            onClick={handleSave}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#E6E2DA] bg-white px-4 text-xs font-semibold text-[#192B3A] cursor-pointer"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            <span>Save Draft</span>
          </button>

          <button
            type="button"
            disabled={publishing || loading}
            onClick={handlePublish}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#192B3A] px-4 text-xs font-semibold text-white hover:bg-[#B9684D] cursor-pointer"
          >
            {publishing ? <Loader2 size={14} className="animate-spin" /> : <UploadCloud size={14} />}
            <span>Publish SEO</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex h-48 items-center justify-center text-sm text-[#65717C]">
          <Loader2 size={18} className="mr-2 animate-spin" /> Loading page metadata...
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Form */}
          <div className="space-y-4 rounded-2xl border border-[#E6E2DA] bg-white p-5 lg:col-span-7">
            <div>
              <div className="mb-1 flex items-center justify-between">
                <label className="text-xs font-semibold text-[#192B3A]">SEO Title</label>
                <span
                  className={`text-[11px] font-medium ${
                    titleLen > 65 ? "text-[#B9684D]" : "text-[#65717C]"
                  }`}
                >
                  {titleLen} / 60 chars recommended
                </span>
              </div>
              <input
                type="text"
                value={seo.title}
                onChange={(e) => setSeo({ ...seo, title: e.target.value })}
                className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between">
                <label className="text-xs font-semibold text-[#192B3A]">Meta Description</label>
                <span
                  className={`text-[11px] font-medium ${
                    descLen > 165 ? "text-[#B9684D]" : "text-[#65717C]"
                  }`}
                >
                  {descLen} / 160 chars recommended
                </span>
              </div>
              <textarea
                rows={3}
                value={seo.description}
                onChange={(e) => setSeo({ ...seo, description: e.target.value })}
                className="w-full rounded-lg border border-[#E6E2DA] p-3 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#192B3A]">
                  URL Slug {pageDoc?.isSystemPage ? "(Locked)" : ""}
                </label>
                <input
                  type="text"
                  disabled={pageDoc?.isSystemPage}
                  value={slugDraft}
                  onChange={(e) => setSlugDraft(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm font-mono disabled:bg-[#F7F5F0]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#192B3A]">
                  Canonical URL
                </label>
                <input
                  type="text"
                  value={seo.canonicalUrl}
                  onChange={(e) => setSeo({ ...seo, canonicalUrl: e.target.value })}
                  className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm font-mono"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-[#E6E2DA] pt-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#192B3A]">OG Title</label>
                <input
                  type="text"
                  value={seo.ogTitle}
                  onChange={(e) => setSeo({ ...seo, ogTitle: e.target.value })}
                  placeholder="Defaults to SEO title"
                  className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#192B3A]">OG Image</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={seo.ogImage}
                    onChange={(e) => setSeo({ ...seo, ogImage: e.target.value })}
                    placeholder="https://..."
                    className="h-10 flex-1 rounded-lg border border-[#E6E2DA] px-3 text-xs font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setPickerOpen(true)}
                    className="inline-flex h-10 items-center gap-1 rounded-lg border border-[#E6E2DA] px-3 text-xs font-semibold cursor-pointer"
                  >
                    <ImageIcon size={13} /> Pick
                  </button>
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#192B3A]">
                  OG Description
                </label>
                <textarea
                  rows={2}
                  value={seo.ogDescription}
                  onChange={(e) => setSeo({ ...seo, ogDescription: e.target.value })}
                  placeholder="Defaults to Meta Description"
                  className="w-full rounded-lg border border-[#E6E2DA] p-2.5 text-sm"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 border-t border-[#E6E2DA] pt-4 text-xs font-medium text-[#192B3A]">
              <input
                type="checkbox"
                checked={seo.noIndex}
                onChange={(e) => setSeo({ ...seo, noIndex: e.target.checked })}
              />
              <span>Set robots to noindex, nofollow for this page</span>
            </label>
          </div>

          {/* Search Appearance Preview */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0]/65 p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#65717C]">
                SEARCH RESULT PREVIEW
              </p>
              <div className="mt-3 rounded-xl border border-[#E6E2DA] bg-white p-4">
                <p className="truncate text-xs text-[#65717C]">
                  {seo.canonicalUrl || `https://fasttutors.in${pageDoc?.routePath || "/"}`}
                </p>
                <p className="mt-1 line-clamp-1 text-base font-semibold text-[#1a0dab]">
                  {seo.title || pageDoc?.title || "Page Title | FastTutors"}
                </p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#4d5156]">
                  {seo.description ||
                    "Meta description appears here in search results."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <CmsMediaPickerModal
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={(url) => setSeo((prev) => ({ ...prev, ogImage: url }))}
      />
    </div>
  );
}
