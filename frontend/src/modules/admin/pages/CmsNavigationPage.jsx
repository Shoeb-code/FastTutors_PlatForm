import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Loader2,
  Plus,
  Save,
  Trash2,
  UploadCloud,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  getNavigationAdminApi,
  publishNavigationApi,
  saveNavigationDraftApi,
} from "../services/cmsAdminApi.js";

const PROTECTED_AUTH_PATHS = new Set(["/login", "/tutor-register", "/parent-login"]);

export default function CmsNavigationPage() {
  const [doc, setDoc] = useState(null);
  const [draft, setDraft] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    getNavigationAdminApi()
      .then((data) => {
        setDoc(data);
        setDraft(data?.draft || { megaMenus: [], directLinks: [] });
      })
      .catch((err) => toast.error(err?.response?.data?.message || "Failed to load navigation"))
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const updated = await saveNavigationDraftApi(draft);
      setDoc(updated);
      toast.success("Navigation draft saved");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!window.confirm("Publish updated navigation to the live header?")) return;
    setPublishing(true);
    try {
      await saveNavigationDraftApi(draft);
      const published = await publishNavigationApi();
      setDoc(published);
      toast.success("Navigation published live");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Publish failed");
    } finally {
      setPublishing(false);
    }
  };

  const moveDirectLink = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= draft.directLinks.length) return;
    const next = [...draft.directLinks];
    const [moved] = next.splice(idx, 1);
    next.splice(target, 0, moved);
    setDraft({
      ...draft,
      directLinks: next.map((l, i) => ({ ...l, order: i + 1 })),
    });
  };

  const removeSubItem = (menuIdx, itemIdx) => {
    const item = draft.megaMenus[menuIdx].items[itemIdx];
    if (
      PROTECTED_AUTH_PATHS.has(item.to) &&
      !window.confirm(
        `Warning: "${item.title}" points to a core authentication route (${item.to}). Remove it anyway?`
      )
    ) {
      return;
    }
    const nextMenus = draft.megaMenus.map((m, i) =>
      i === menuIdx
        ? { ...m, items: m.items.filter((_, j) => j !== itemIdx) }
        : m
    );
    setDraft({ ...draft, megaMenus: nextMenus });
  };

  if (loading || !draft) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-[#65717C]">
        <Loader2 size={18} className="mr-2 animate-spin" /> Loading navigation manager...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E6E2DA] pb-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B9684D]">
            HEADER STRUCTURE
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#192B3A]">
            Navigation Manager
          </h1>
          <p className="mt-1 text-sm text-[#65717C]">
            Configure navbar dropdown menus, direct links, visibility rules, and primary header CTA.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          {doc?.hasUnpublishedChanges && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B9684D]">
              <AlertTriangle size={13} /> Unpublished draft
            </span>
          )}
          <button
            type="button"
            disabled={saving}
            onClick={handleSave}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#E6E2DA] bg-white px-4 text-xs font-semibold text-[#192B3A] hover:border-[#192B3A] cursor-pointer"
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
            {publishing ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <UploadCloud size={14} />
            )}
            <span>Publish Navigation</span>
          </button>
        </div>
      </div>

      {/* Dropdown Groups */}
      <div className="space-y-5">
        {(draft.megaMenus || []).map((menu, mIdx) => (
          <div key={menu.id || mIdx} className="rounded-2xl border border-[#E6E2DA] bg-white p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E2DA] pb-3.5">
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={menu.label}
                  onChange={(e) => {
                    const next = draft.megaMenus.map((m, i) =>
                      i === mIdx ? { ...m, label: e.target.value } : m
                    );
                    setDraft({ ...draft, megaMenus: next });
                  }}
                  className="h-9 rounded-lg border border-[#E6E2DA] px-3 text-sm font-bold text-[#192B3A]"
                />
                <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#65717C]">
                  <input
                    type="checkbox"
                    checked={menu.enabled !== false}
                    onChange={(e) => {
                      const next = draft.megaMenus.map((m, i) =>
                        i === mIdx ? { ...m, enabled: e.target.checked } : m
                      );
                      setDraft({ ...draft, megaMenus: next });
                    }}
                    className="accent-[#192B3A]"
                  />
                  Visible
                </label>
              </div>

              <button
                type="button"
                onClick={() => {
                  const next = draft.megaMenus.map((m, i) =>
                    i === mIdx
                      ? {
                          ...m,
                          items: [
                            ...(m.items || []),
                            {
                              id: `item-${Date.now()}`,
                              title: "New Item",
                              description: "Short description",
                              to: "/find-tutors",
                              iconName: "Search",
                              enabled: true,
                              order: (m.items?.length || 0) + 1,
                            },
                          ],
                        }
                      : m
                  );
                  setDraft({ ...draft, megaMenus: next });
                }}
                className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E6E2DA] px-3 text-xs font-semibold text-[#192B3A] hover:border-[#192B3A] cursor-pointer"
              >
                <Plus size={13} /> Add Dropdown Link
              </button>
            </div>

            <div className="space-y-3">
              {(menu.items || []).map((item, iIdx) => (
                <div
                  key={item.id || iIdx}
                  className="grid grid-cols-1 gap-3 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/50 p-3.5 sm:grid-cols-12 sm:items-center"
                >
                  <div className="sm:col-span-3">
                    <label className="mb-1 block text-[10.5px] font-semibold uppercase text-[#65717C]">
                      Label
                    </label>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => {
                        const next = draft.megaMenus.map((m, mi) =>
                          mi === mIdx
                            ? {
                                ...m,
                                items: m.items.map((it, ii) =>
                                  ii === iIdx ? { ...it, title: e.target.value } : it
                                ),
                              }
                            : m
                        );
                        setDraft({ ...draft, megaMenus: next });
                      }}
                      className="h-9 w-full rounded-lg border border-[#E6E2DA] bg-white px-2.5 text-xs font-semibold"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="mb-1 block text-[10.5px] font-semibold uppercase text-[#65717C]">
                      Destination URL
                    </label>
                    <input
                      type="text"
                      value={item.to}
                      onChange={(e) => {
                        const next = draft.megaMenus.map((m, mi) =>
                          mi === mIdx
                            ? {
                                ...m,
                                items: m.items.map((it, ii) =>
                                  ii === iIdx ? { ...it, to: e.target.value } : it
                                ),
                              }
                            : m
                        );
                        setDraft({ ...draft, megaMenus: next });
                      }}
                      className="h-9 w-full rounded-lg border border-[#E6E2DA] bg-white px-2.5 text-xs font-mono"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="mb-1 block text-[10.5px] font-semibold uppercase text-[#65717C]">
                      Description
                    </label>
                    <input
                      type="text"
                      value={item.description || ""}
                      onChange={(e) => {
                        const next = draft.megaMenus.map((m, mi) =>
                          mi === mIdx
                            ? {
                                ...m,
                                items: m.items.map((it, ii) =>
                                  ii === iIdx ? { ...it, description: e.target.value } : it
                                ),
                              }
                            : m
                        );
                        setDraft({ ...draft, megaMenus: next });
                      }}
                      className="h-9 w-full rounded-lg border border-[#E6E2DA] bg-white px-2.5 text-xs"
                    />
                  </div>
                  <div className="flex items-center justify-end gap-2 sm:col-span-2 sm:pt-4">
                    <label className="inline-flex items-center gap-1 text-xs">
                      <input
                        type="checkbox"
                        checked={item.enabled !== false}
                        onChange={(e) => {
                          const next = draft.megaMenus.map((m, mi) =>
                            mi === mIdx
                              ? {
                                  ...m,
                                  items: m.items.map((it, ii) =>
                                    ii === iIdx ? { ...it, enabled: e.target.checked } : it
                                  ),
                                }
                              : m
                          );
                          setDraft({ ...draft, megaMenus: next });
                        }}
                      />
                      On
                    </label>
                    <button
                      type="button"
                      onClick={() => removeSubItem(mIdx, iIdx)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E2DA] bg-white text-[#9A4329] cursor-pointer"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Direct Top-Level Links */}
      <div className="rounded-2xl border border-[#E6E2DA] bg-white p-5">
        <div className="mb-4 flex items-center justify-between border-b border-[#E6E2DA] pb-3.5">
          <h2 className="text-sm font-bold text-[#192B3A]">Direct Top-Level Links</h2>
          <button
            type="button"
            onClick={() =>
              setDraft({
                ...draft,
                directLinks: [
                  ...(draft.directLinks || []),
                  {
                    id: `link-${Date.now()}`,
                    name: "New Link",
                    path: "/find-tutors",
                    enabled: true,
                    order: (draft.directLinks?.length || 0) + 1,
                    visibility: "all",
                  },
                ],
              })
            }
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E6E2DA] px-3 text-xs font-semibold text-[#192B3A] cursor-pointer"
          >
            <Plus size={13} /> Add Direct Link
          </button>
        </div>

        <div className="space-y-3">
          {(draft.directLinks || []).map((link, idx) => (
            <div
              key={link.id || idx}
              className="grid grid-cols-1 gap-3 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/50 p-3 sm:grid-cols-12 sm:items-center"
            >
              <input
                type="text"
                value={link.name}
                onChange={(e) => {
                  const next = draft.directLinks.map((l, i) =>
                    i === idx ? { ...l, name: e.target.value } : l
                  );
                  setDraft({ ...draft, directLinks: next });
                }}
                className="h-9 rounded-lg border border-[#E6E2DA] bg-white px-3 text-xs font-semibold sm:col-span-3"
              />
              <input
                type="text"
                value={link.path}
                onChange={(e) => {
                  const next = draft.directLinks.map((l, i) =>
                    i === idx ? { ...l, path: e.target.value } : l
                  );
                  setDraft({ ...draft, directLinks: next });
                }}
                className="h-9 rounded-lg border border-[#E6E2DA] bg-white px-3 text-xs font-mono sm:col-span-4"
              />
              <select
                value={link.visibility || "all"}
                onChange={(e) => {
                  const next = draft.directLinks.map((l, i) =>
                    i === idx ? { ...l, visibility: e.target.value } : l
                  );
                  setDraft({ ...draft, directLinks: next });
                }}
                className="h-9 rounded-lg border border-[#E6E2DA] bg-white px-2.5 text-xs sm:col-span-2"
              >
                <option value="all">All Visitors</option>
                <option value="guest">Guests Only</option>
              </select>

              <div className="flex items-center justify-end gap-1.5 sm:col-span-3">
                <button
                  type="button"
                  onClick={() => moveDirectLink(idx, -1)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E2DA] bg-white cursor-pointer"
                >
                  <ArrowUp size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => moveDirectLink(idx, 1)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E2DA] bg-white cursor-pointer"
                >
                  <ArrowDown size={13} />
                </button>
                <label className="inline-flex items-center gap-1 text-xs">
                  <input
                    type="checkbox"
                    checked={link.enabled !== false}
                    onChange={(e) => {
                      const next = draft.directLinks.map((l, i) =>
                        i === idx ? { ...l, enabled: e.target.checked } : l
                      );
                      setDraft({ ...draft, directLinks: next });
                    }}
                  />
                  On
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      directLinks: draft.directLinks.filter((_, i) => i !== idx),
                    })
                  }
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E2DA] bg-white text-[#9A4329] cursor-pointer"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Auth CTA Controls */}
        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E6E2DA] pt-5 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#192B3A]">
              Login Label
            </label>
            <input
              type="text"
              value={draft.loginLabel || "Log in"}
              onChange={(e) => setDraft({ ...draft, loginLabel: e.target.value })}
              className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#192B3A]">
              Primary CTA Label
            </label>
            <input
              type="text"
              value={draft.primaryCtaLabel || "Get Started"}
              onChange={(e) => setDraft({ ...draft, primaryCtaLabel: e.target.value })}
              className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#192B3A]">
              Primary CTA Route
            </label>
            <input
              type="text"
              value={draft.primaryCtaHref || "/tutor-register"}
              onChange={(e) => setDraft({ ...draft, primaryCtaHref: e.target.value })}
              className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm font-mono"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
