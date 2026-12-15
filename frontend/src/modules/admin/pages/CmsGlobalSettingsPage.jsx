import { useEffect, useState } from "react";
import { Image as ImageIcon, Loader2, Save, UploadCloud } from "lucide-react";
import toast from "react-hot-toast";
import CmsMediaPickerModal from "../components/CmsMediaPickerModal.jsx";
import {
  getGlobalSettingsAdminApi,
  publishGlobalSettingsApi,
  saveGlobalSettingsDraftApi,
} from "../services/cmsAdminApi.js";

export default function CmsGlobalSettingsPage() {
  const [doc, setDoc] = useState(null);
  const [draft, setDraft] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [mediaTarget, setMediaTarget] = useState(null);

  useEffect(() => {
    getGlobalSettingsAdminApi()
      .then((data) => {
        setDoc(data);
        setDraft(data?.draft || null);
      })
      .catch((err) =>
        toast.error(err?.response?.data?.message || "Failed to load global settings")
      )
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await saveGlobalSettingsDraftApi(draft);
      setDoc(updated);
      toast.success("Settings draft saved");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!window.confirm("Publish updated global website settings live?")) return;
    setPublishing(true);
    try {
      await saveGlobalSettingsDraftApi(draft);
      const published = await publishGlobalSettingsApi();
      setDoc(published);
      toast.success("Global settings published live");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Publish failed");
    } finally {
      setPublishing(false);
    }
  };

  if (loading || !draft) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-[#65717C]">
        <Loader2 size={18} className="mr-2 animate-spin" /> Loading global settings...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E6E2DA] pb-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B9684D]">
            SITE CONFIGURATION
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#192B3A]">
            Global Website Settings
          </h1>
          <p className="mt-1 text-sm text-[#65717C]">
            Configure brand identity, public contact defaults, SEO fallbacks, and announcement banner.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {doc?.hasUnpublishedChanges && (
            <span className="text-xs font-semibold text-[#B9684D]">Unpublished draft</span>
          )}
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#E6E2DA] bg-white px-4 text-xs font-semibold text-[#192B3A] cursor-pointer"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            <span>Save Draft</span>
          </button>
          <button
            type="button"
            disabled={publishing}
            onClick={handlePublish}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#192B3A] px-4 text-xs font-semibold text-white hover:bg-[#B9684D] cursor-pointer"
          >
            {publishing ? <Loader2 size={14} className="animate-spin" /> : <UploadCloud size={14} />}
            <span>Publish Settings</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Brand & Contact */}
        <div className="space-y-4 rounded-2xl border border-[#E6E2DA] bg-white p-5">
          <h2 className="text-sm font-bold text-[#192B3A]">Brand &amp; Contact Settings</h2>

          <div>
            <label className="mb-1 block text-xs font-semibold">Website Name</label>
            <input
              type="text"
              value={draft.siteName || ""}
              onChange={(e) => setDraft({ ...draft, siteName: e.target.value })}
              className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold">Custom Brand Logo URL (optional)</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={draft.logoUrl || ""}
                onChange={(e) => setDraft({ ...draft, logoUrl: e.target.value })}
                placeholder="Defaults to FastTutors brand logo"
                className="h-10 flex-1 rounded-lg border border-[#E6E2DA] px-3 text-xs font-mono"
              />
              <button
                type="button"
                onClick={() => setMediaTarget("logoUrl")}
                className="inline-flex h-10 items-center gap-1 rounded-lg border border-[#E6E2DA] px-3 text-xs font-semibold cursor-pointer"
              >
                <ImageIcon size={13} /> Pick
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold">Public Email</label>
              <input
                type="email"
                value={draft.publicEmail || ""}
                onChange={(e) => setDraft({ ...draft, publicEmail: e.target.value })}
                className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Public Phone</label>
              <input
                type="text"
                value={draft.publicPhone || ""}
                onChange={(e) => setDraft({ ...draft, publicPhone: e.target.value })}
                className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold">Brand Description</label>
            <textarea
              rows={2}
              value={draft.brandDescription || ""}
              onChange={(e) => setDraft({ ...draft, brandDescription: e.target.value })}
              className="w-full rounded-lg border border-[#E6E2DA] p-3 text-sm"
            />
          </div>
        </div>

        {/* Default SEO & Announcement Banner */}
        <div className="space-y-4 rounded-2xl border border-[#E6E2DA] bg-white p-5">
          <h2 className="text-sm font-bold text-[#192B3A]">SEO Defaults &amp; Announcement Banner</h2>

          <div>
            <label className="mb-1 block text-xs font-semibold">Default SEO Title</label>
            <input
              type="text"
              value={draft.defaultSeoTitle || ""}
              onChange={(e) => setDraft({ ...draft, defaultSeoTitle: e.target.value })}
              className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold">Default Meta Description</label>
            <textarea
              rows={2}
              value={draft.defaultMetaDescription || ""}
              onChange={(e) => setDraft({ ...draft, defaultMetaDescription: e.target.value })}
              className="w-full rounded-lg border border-[#E6E2DA] p-3 text-sm"
            />
          </div>

          <div className="rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/55 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#192B3A]">
                Website-wide Announcement Banner
              </span>
              <label className="inline-flex items-center gap-1.5 text-xs font-semibold">
                <input
                  type="checkbox"
                  checked={Boolean(draft.announcementBanner?.enabled)}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      announcementBanner: {
                        ...(draft.announcementBanner || {}),
                        enabled: e.target.checked,
                      },
                    })
                  }
                />
                Enabled
              </label>
            </div>
            <input
              type="text"
              value={draft.announcementBanner?.text || ""}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  announcementBanner: {
                    ...(draft.announcementBanner || {}),
                    text: e.target.value,
                  },
                })
              }
              placeholder="Announcement text..."
              className="h-9 w-full rounded-lg border border-[#E6E2DA] bg-white px-3 text-xs"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <input
                type="text"
                value={draft.announcementBanner?.ctaLabel || ""}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    announcementBanner: {
                      ...(draft.announcementBanner || {}),
                      ctaLabel: e.target.value,
                    },
                  })
                }
                placeholder="CTA label (optional)"
                className="h-9 rounded-lg border border-[#E6E2DA] bg-white px-3 text-xs"
              />
              <input
                type="text"
                value={draft.announcementBanner?.ctaHref || ""}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    announcementBanner: {
                      ...(draft.announcementBanner || {}),
                      ctaHref: e.target.value,
                    },
                  })
                }
                placeholder="CTA route (e.g. /pricing)"
                className="h-9 rounded-lg border border-[#E6E2DA] bg-white px-3 text-xs font-mono"
              />
            </div>
          </div>
        </div>
      </div>

      <CmsMediaPickerModal
        open={Boolean(mediaTarget)}
        onClose={() => setMediaTarget(null)}
        onSelect={(url) => setDraft((prev) => ({ ...prev, [mediaTarget]: url }))}
      />
    </div>
  );
}
