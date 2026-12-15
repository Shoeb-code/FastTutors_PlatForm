import { useEffect, useState } from "react";
import { Image as ImageIcon, Loader2, Plus, Save, Trash2, UploadCloud } from "lucide-react";
import toast from "react-hot-toast";
import CmsMediaPickerModal from "../components/CmsMediaPickerModal.jsx";
import {
  getFooterAdminApi,
  publishFooterApi,
  saveFooterDraftApi,
} from "../services/cmsAdminApi.js";

export default function CmsFooterPage() {
  const [draft, setDraft] = useState(null);
  const [doc, setDoc] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);

  useEffect(() => {
    getFooterAdminApi()
      .then((data) => {
        setDoc(data);
        setDraft(data?.draft || null);
      })
      .catch((err) => toast.error(err?.response?.data?.message || "Failed to load footer config"))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await saveFooterDraftApi(draft);
      setDoc(updated);
      toast.success("Footer draft saved");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!window.confirm("Publish footer updates live across the website?")) return;
    setPublishing(true);
    try {
      await saveFooterDraftApi(draft);
      const published = await publishFooterApi();
      setDoc(published);
      toast.success("Footer published live");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Publish failed");
    } finally {
      setPublishing(false);
    }
  };

  if (loading || !draft) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-[#65717C]">
        <Loader2 size={18} className="mr-2 animate-spin" /> Loading footer manager...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E6E2DA] pb-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B9684D]">
            GLOBAL CHROME
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#192B3A]">
            Footer Manager
          </h1>
          <p className="mt-1 text-sm text-[#65717C]">
            Edit footer brand copy, contact details, link columns, social URLs, and copyright notice.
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
            <span>Publish Footer</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Brand & Contact */}
        <div className="space-y-4 rounded-2xl border border-[#E6E2DA] bg-white p-5">
          <h2 className="text-sm font-bold text-[#192B3A]">Brand &amp; Contact Information</h2>

          <div>
            <label className="mb-1 block text-xs font-semibold">Custom Footer Logo URL (optional)</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={draft.logoUrl || ""}
                onChange={(e) => setDraft({ ...draft, logoUrl: e.target.value })}
                placeholder="Leave blank to use default FastTutors SVG logo"
                className="h-10 flex-1 rounded-lg border border-[#E6E2DA] px-3 text-xs font-mono"
              />
              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E6E2DA] px-3 text-xs font-semibold cursor-pointer"
              >
                <ImageIcon size={14} /> Pick
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold">Brand Description</label>
            <textarea
              rows={3}
              value={draft.brandDescription || ""}
              onChange={(e) => setDraft({ ...draft, brandDescription: e.target.value })}
              className="w-full rounded-lg border border-[#E6E2DA] p-3 text-sm"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold">Contact Phone</label>
              <input
                type="text"
                value={draft.contactPhone || ""}
                onChange={(e) => setDraft({ ...draft, contactPhone: e.target.value })}
                className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Support Hours</label>
              <input
                type="text"
                value={draft.contactPhoneHours || ""}
                onChange={(e) => setDraft({ ...draft, contactPhoneHours: e.target.value })}
                className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Support Email</label>
              <input
                type="email"
                value={draft.contactEmail || ""}
                onChange={(e) => setDraft({ ...draft, contactEmail: e.target.value })}
                className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Location Coverage</label>
              <input
                type="text"
                value={draft.locationSubtitle || ""}
                onChange={(e) => setDraft({ ...draft, locationSubtitle: e.target.value })}
                className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold">Copyright Text</label>
            <input
              type="text"
              value={draft.copyrightText || ""}
              onChange={(e) => setDraft({ ...draft, copyrightText: e.target.value })}
              className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
            />
          </div>
        </div>

        {/* Social & Legal Links */}
        <div className="space-y-5 rounded-2xl border border-[#E6E2DA] bg-white p-5">
          <div>
            <h2 className="mb-3 text-sm font-bold text-[#192B3A]">Social Media Handles</h2>
            <div className="space-y-2.5">
              {(draft.socialLinks || []).map((soc, idx) => (
                <div key={soc.platform} className="flex items-center gap-3">
                  <span className="w-24 text-xs font-semibold capitalize text-[#65717C]">
                    {soc.platform}
                  </span>
                  <input
                    type="text"
                    value={soc.href || ""}
                    onChange={(e) => {
                      const next = draft.socialLinks.map((s, i) =>
                        i === idx ? { ...s, href: e.target.value } : s
                      );
                      setDraft({ ...draft, socialLinks: next });
                    }}
                    className="h-9 flex-1 rounded-lg border border-[#E6E2DA] px-3 text-xs font-mono"
                  />
                  <label className="inline-flex items-center gap-1 text-xs">
                    <input
                      type="checkbox"
                      checked={soc.enabled !== false}
                      onChange={(e) => {
                        const next = draft.socialLinks.map((s, i) =>
                          i === idx ? { ...s, enabled: e.target.checked } : s
                        );
                        setDraft({ ...draft, socialLinks: next });
                      }}
                    />
                    On
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[#E6E2DA] pt-4">
            <h2 className="mb-3 text-sm font-bold text-[#192B3A]">Bottom Policy Links</h2>
            <div className="space-y-2">
              {(draft.bottomLinks || []).map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => {
                      const next = draft.bottomLinks.map((b, i) =>
                        i === idx ? { ...b, name: e.target.value } : b
                      );
                      setDraft({ ...draft, bottomLinks: next });
                    }}
                    className="h-9 w-40 rounded-lg border border-[#E6E2DA] px-2.5 text-xs font-semibold"
                  />
                  <input
                    type="text"
                    value={item.path}
                    onChange={(e) => {
                      const next = draft.bottomLinks.map((b, i) =>
                        i === idx ? { ...b, path: e.target.value } : b
                      );
                      setDraft({ ...draft, bottomLinks: next });
                    }}
                    className="h-9 flex-1 rounded-lg border border-[#E6E2DA] px-2.5 text-xs font-mono"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer Link Groups */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {(draft.groups || []).map((group, gIdx) => (
          <div key={group.key} className="rounded-2xl border border-[#E6E2DA] bg-white p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-[#E6E2DA] pb-3">
              <input
                type="text"
                value={group.heading}
                onChange={(e) => {
                  const next = draft.groups.map((g, i) =>
                    i === gIdx ? { ...g, heading: e.target.value } : g
                  );
                  setDraft({ ...draft, groups: next });
                }}
                className="h-9 rounded-lg border border-[#E6E2DA] px-3 text-sm font-bold text-[#192B3A]"
              />
              <button
                type="button"
                onClick={() => {
                  const next = draft.groups.map((g, i) =>
                    i === gIdx
                      ? { ...g, links: [...g.links, { name: "New Link", path: "/", enabled: true }] }
                      : g
                  );
                  setDraft({ ...draft, groups: next });
                }}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E6E2DA] px-2.5 text-xs font-semibold cursor-pointer"
              >
                <Plus size={12} /> Add
              </button>
            </div>

            {(group.links || []).map((link, lIdx) => (
              <div key={lIdx} className="flex items-center gap-2">
                <input
                  type="text"
                  value={link.name}
                  onChange={(e) => {
                    const next = draft.groups.map((g, gi) =>
                      gi === gIdx
                        ? {
                            ...g,
                            links: g.links.map((lk, li) =>
                              li === lIdx ? { ...lk, name: e.target.value } : lk
                            ),
                          }
                        : g
                    );
                    setDraft({ ...draft, groups: next });
                  }}
                  className="h-8 w-36 rounded-lg border border-[#E6E2DA] px-2.5 text-xs font-medium"
                />
                <input
                  type="text"
                  value={link.path}
                  onChange={(e) => {
                    const next = draft.groups.map((g, gi) =>
                      gi === gIdx
                        ? {
                            ...g,
                            links: g.links.map((lk, li) =>
                              li === lIdx ? { ...lk, path: e.target.value } : lk
                            ),
                          }
                        : g
                    );
                    setDraft({ ...draft, groups: next });
                  }}
                  className="h-8 flex-1 rounded-lg border border-[#E6E2DA] px-2.5 text-xs font-mono"
                />
                <button
                  type="button"
                  onClick={() => {
                    const next = draft.groups.map((g, gi) =>
                      gi === gIdx
                        ? { ...g, links: g.links.filter((_, li) => li !== lIdx) }
                        : g
                    );
                    setDraft({ ...draft, groups: next });
                  }}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E2DA] text-[#9A4329] cursor-pointer"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>

      <CmsMediaPickerModal
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={(url) => setDraft({ ...draft, logoUrl: url })}
      />
    </div>
  );
}
