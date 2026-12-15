import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Copy,
  Eye,
  EyeOff,
  GripVertical,
  History,
  Image as ImageIcon,
  Loader2,
  Monitor,
  Plus,
  RotateCcw,
  Save,
  Smartphone,
  Tablet,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import SectionRenderer from "../../../components/sections/SectionRenderer.jsx";
import { homePageContent } from "../../../content/pages/homeContent.js";
import CmsMediaPickerModal from "../components/CmsMediaPickerModal.jsx";
import CmsRichTextEditor from "../components/CmsRichTextEditor.jsx";
import {
  getCmsPageByIdApi,
  getCmsPageRevisionsApi,
  listCmsPagesApi,
  publishCmsPageApi,
  restoreCmsPageRevisionApi,
  saveCmsPageDraftApi,
} from "../services/cmsAdminApi.js";

const SECTION_TEMPLATES = [
  {
    type: "hero",
    label: "Hero Section",
    defaultContent: {
      eyebrow: "FASTTUTORS",
      title: "Personalized guidance for every learner.",
      description: "Describe the core message and clear action for visitors.",
      primaryLabel: "Explore Tutors",
      primaryHref: "/find-tutors",
      secondaryLabel: "Become a Tutor",
      secondaryHref: "/become-tutor",
      desktopImage: "",
      imageAlt: "",
    },
  },
  {
    type: "image-text",
    label: "Image & Text",
    defaultContent: {
      eyebrow: "WHY FASTTUTORS",
      title: "Learning built around clarity and consistency.",
      description: "Pair editorial storytelling with a verified visual from your Media Library.",
      image: "",
      imageAlt: "",
      imagePosition: "right",
      ctaLabel: "Learn More",
      ctaHref: "/about",
    },
  },
  {
    type: "features",
    label: "Features Grid",
    defaultContent: {
      eyebrow: "KEY HIGHLIGHTS",
      title: "Everything structured for confidence.",
      description: "Highlight the strongest reasons families and educators choose FastTutors.",
      items: [
        { title: "Subject Specialists", description: "Explore educators across school, college, and skill subjects." },
        { title: "Flexible Formats", description: "Choose between in-person home tuition and online sessions." },
        { title: "Direct Connection", description: "Compare profiles and respond quickly to active enquiries." },
      ],
    },
  },
  {
    type: "cta",
    label: "Call To Action",
    defaultContent: {
      eyebrow: "NEXT STEP",
      title: "Ready to get started with FastTutors?",
      description: "Browse qualified tutors or post a tuition requirement in minutes.",
      primaryLabel: "Find Tutors",
      primaryHref: "/find-tutors",
      secondaryLabel: "Post Tuition",
      secondaryHref: "/post-tuition",
    },
  },
  {
    type: "faq",
    label: "FAQ Accordion",
    defaultContent: {
      eyebrow: "QUESTIONS",
      title: "Frequently asked questions.",
      items: [
        {
          question: "How do I connect with a tutor?",
          answer: "Browse tutors by subject and city, shortlist matches, and connect directly.",
        },
      ],
    },
  },
  {
    type: "rich-text",
    label: "Rich Text",
    defaultContent: {
      title: "Information Overview",
      richText: "<p>Write formatted headings, lists, and internal links cleanly here.</p>",
    },
  },
  {
    type: "image-gallery",
    label: "Image Gallery",
    defaultContent: {
      eyebrow: "GALLERY",
      title: "Learning in focus.",
      images: [],
    },
  },
];

let sectionCounter = 0;
function makeSectionId(type) {
  sectionCounter += 1;
  return `${type}-${sectionCounter}-${Math.random().toString(36).slice(2, 7)}`;
}

function hydratePreviewSections(pageSlug, sections = []) {
  if (pageSlug !== "home") return sections;
  const localSections = homePageContent.sections || [];
  return sections.map((sec) => {
    const localMatch = localSections.find(
      (ls) => ls.id === sec.sectionId || ls.type === sec.type
    );
    if (!localMatch) return sec;
    return {
      ...sec,
      id: sec.sectionId || localMatch.id,
      content: {
        ...localMatch.content,
        ...(sec.content || {}),
      },
    };
  });
}

export default function CmsPageBuilderPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const [allPages, setAllPages] = useState([]);
  const [pageDoc, setPageDoc] = useState(null);
  const [loading, setLoading] = useState(true);

  const [draftTitle, setDraftTitle] = useState("");
  const [draftSections, setDraftSections] = useState([]);
  const [draftPayload, setDraftPayload] = useState({});
  const [selectedSectionIdx, setSelectedSectionIdx] = useState(0);

  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);

  const [previewOpen, setPreviewOpen] = useState(searchParams.get("preview") === "1");
  const [previewDevice, setPreviewDevice] = useState("desktop");
  const [dragIndex, setDragIndex] = useState(null);

  const [mediaTarget, setMediaTarget] = useState(null);
  const [revisionsOpen, setRevisionsOpen] = useState(false);
  const [revisions, setRevisions] = useState([]);
  const [loadingRevisions, setLoadingRevisions] = useState(false);

  // Warn before browser unload when unsaved changes exist
  useEffect(() => {
    const handler = (e) => {
      if (!dirty) return;
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  const [prevParamId, setPrevParamId] = useState(id);
  if (id !== prevParamId) {
    setPrevParamId(id);
    setLoading(true);
  }

  // Load page switcher list + target page
  useEffect(() => {
    let active = true;

    listCmsPagesApi({ limit: 100 })
      .then(async (res) => {
        if (!active) return;
        const pagesList = res?.pages || [];
        setAllPages(pagesList);

        let targetId = id;
        if (!targetId && pagesList.length > 0) {
          const home = pagesList.find((p) => p.slug === "home") || pagesList[0];
          targetId = home._id;
          navigate(`/admin/cms/builder/${targetId}`, { replace: true });
          return;
        }
        if (!targetId) {
          setLoading(false);
          return;
        }

        const doc = await getCmsPageByIdApi(targetId);
        if (!active) return;
        setPageDoc(doc);
        const snap = doc.draftSnapshot || {};
        setDraftTitle(snap.title || doc.title || "");
        setDraftSections(Array.isArray(snap.sections) ? snap.sections : []);
        setDraftPayload(snap.contentPayload || {});
        setSelectedSectionIdx(0);
        setDirty(false);
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        toast.error(err?.response?.data?.message || "Failed to load page builder");
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, navigate]);

  const activeSection = draftSections[selectedSectionIdx] || null;

  const updateSelectedSection = (patch) => {
    setDraftSections((prev) =>
      prev.map((sec, idx) => (idx === selectedSectionIdx ? { ...sec, ...patch } : sec))
    );
    setDirty(true);
  };

  const updateSelectedContent = (contentPatch) => {
    if (!activeSection) return;
    updateSelectedSection({
      content: { ...(activeSection.content || {}), ...contentPatch },
    });
  };

  const handleAddSection = (templateType) => {
    const tpl = SECTION_TEMPLATES.find((t) => t.type === templateType);
    if (!tpl) return;
    const nextSec = {
      sectionId: makeSectionId(tpl.type),
      type: tpl.type,
      title: tpl.label,
      enabled: true,
      order: draftSections.length + 1,
      theme: "white",
      content: JSON.parse(JSON.stringify(tpl.defaultContent)),
    };
    const nextList = [...draftSections, nextSec];
    setDraftSections(nextList);
    setSelectedSectionIdx(nextList.length - 1);
    setDirty(true);
  };

  const handleMoveSection = (fromIdx, toIdx) => {
    if (toIdx < 0 || toIdx >= draftSections.length || fromIdx === toIdx) return;
    const copy = [...draftSections];
    const [moved] = copy.splice(fromIdx, 1);
    copy.splice(toIdx, 0, moved);
    const reordered = copy.map((s, idx) => ({ ...s, order: idx + 1 }));
    setDraftSections(reordered);
    setSelectedSectionIdx(toIdx);
    setDirty(true);
  };

  const handleToggleSection = (idx) => {
    setDraftSections((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, enabled: s.enabled === false } : s))
    );
    setDirty(true);
  };

  const handleDuplicateSection = (idx) => {
    const source = draftSections[idx];
    if (!source) return;
    const clone = JSON.parse(JSON.stringify(source));
    clone.sectionId = makeSectionId(clone.type);
    clone.title = `${clone.title || clone.type} (Copy)`;
    const copy = [...draftSections];
    copy.splice(idx + 1, 0, clone);
    setDraftSections(copy.map((s, i) => ({ ...s, order: i + 1 })));
    setSelectedSectionIdx(idx + 1);
    setDirty(true);
  };

  const handleDeleteSection = (idx) => {
    const target = draftSections[idx];
    if (!window.confirm(`Remove section "${target?.title || target?.type}"?`)) return;
    const next = draftSections.filter((_, i) => i !== idx).map((s, i) => ({ ...s, order: i + 1 }));
    setDraftSections(next);
    setSelectedSectionIdx(Math.max(0, Math.min(idx, next.length - 1)));
    setDirty(true);
  };

  const handleSaveDraft = async () => {
    if (!pageDoc) return null;
    setSaving(true);
    try {
      const updated = await saveCmsPageDraftApi(pageDoc._id, {
        title: draftTitle,
        sections: draftSections,
        contentPayload: draftPayload,
      });
      setPageDoc(updated);
      setDirty(false);
      toast.success("Draft saved");
      return updated;
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to save draft");
      return null;
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!pageDoc) return;
    if (!window.confirm(`Publish changes to "${draftTitle}" on the live website?`)) {
      return;
    }
    setPublishing(true);
    try {
      if (dirty) {
        const saved = await handleSaveDraft();
        if (!saved) {
          setPublishing(false);
          return;
        }
      }
      const published = await publishCmsPageApi(pageDoc._id, "Published from Page Builder");
      setPageDoc(published);
      setDirty(false);
      toast.success("Published live successfully!");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Publish failed");
    } finally {
      setPublishing(false);
    }
  };

  const openRevisionsDrawer = async () => {
    if (!pageDoc) return;
    setRevisionsOpen(true);
    setLoadingRevisions(true);
    try {
      const res = await getCmsPageRevisionsApi(pageDoc._id);
      setRevisions(res?.revisions || []);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to load revisions");
    } finally {
      setLoadingRevisions(false);
    }
  };

  const handleRestoreRevision = async (rev) => {
    if (!window.confirm(`Restore revision v${rev.version} into draft editor?`)) return;
    try {
      const restored = await restoreCmsPageRevisionApi(pageDoc._id, rev._id);
      setPageDoc(restored);
      setDraftTitle(restored.draftSnapshot?.title || restored.title);
      setDraftSections(restored.draftSnapshot?.sections || []);
      setDraftPayload(restored.draftSnapshot?.contentPayload || {});
      setDirty(false);
      setRevisionsOpen(false);
      toast.success(`Restored v${rev.version} to draft`);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Restore failed");
    }
  };

  const hydratedPreviewSections = useMemo(
    () => hydratePreviewSections(pageDoc?.slug, draftSections),
    [pageDoc?.slug, draftSections]
  );

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center text-sm text-[#65717C]">
        <Loader2 size={20} className="mr-2 animate-spin" /> Loading Visual Page Builder...
      </div>
    );
  }

  if (!pageDoc) {
    return (
      <div className="rounded-xl border border-[#E6E2DA] bg-white p-8 text-center text-sm text-[#65717C]">
        No CMS page selected. Go to Pages Management to create or open a page.
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6E2DA] bg-white p-4">
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={pageDoc._id}
            onChange={(e) => {
              if (dirty && !window.confirm("You have unsaved changes. Leave this page?")) return;
              navigate(`/admin/cms/builder/${e.target.value}`);
            }}
            aria-label="Switch page"
            className="h-9 rounded-lg border border-[#E6E2DA] bg-[#F7F5F0] px-3 text-xs font-semibold text-[#192B3A] outline-none"
          >
            {allPages.map((p) => (
              <option key={p._id} value={p._id}>
                {p.title} ({p.routePath})
              </option>
            ))}
          </select>

          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase ${
              pageDoc.status === "published"
                ? "bg-[#DDE5DC] text-[#192B3A]"
                : "bg-[#F7F5F0] text-[#65717C]"
            }`}
          >
            {pageDoc.status}
          </span>

          {(dirty || pageDoc.hasUnpublishedChanges) && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B9684D]">
              <AlertTriangle size={13} />
              {dirty ? "Unsaved changes" : "Draft differs from published"}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={openRevisionsDrawer}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E6E2DA] bg-white px-3 text-xs font-semibold text-[#192B3A] hover:border-[#192B3A] cursor-pointer"
          >
            <History size={14} />
            <span>Revisions</span>
          </button>

          <button
            type="button"
            onClick={() => setPreviewOpen((p) => !p)}
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold cursor-pointer ${
              previewOpen
                ? "border-[#192B3A] bg-[#F7F5F0] text-[#192B3A]"
                : "border-[#E6E2DA] bg-white text-[#192B3A]"
            }`}
          >
            <Eye size={14} />
            <span>{previewOpen ? "Hide Preview" : "Preview Draft"}</span>
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={handleSaveDraft}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E6E2DA] bg-white px-3.5 text-xs font-semibold text-[#192B3A] hover:border-[#192B3A] disabled:opacity-60 cursor-pointer"
          >
            {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
            <span>Save Draft</span>
          </button>

          <button
            type="button"
            disabled={publishing}
            onClick={handlePublish}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#192B3A] px-4 text-xs font-semibold text-white hover:bg-[#B9684D] disabled:opacity-60 cursor-pointer"
          >
            {publishing ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <UploadCloud size={14} />
            )}
            <span>Publish</span>
          </button>
        </div>
      </div>

      {/* Main Builder Split */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* LEFT PANEL: Page Title + Sections List */}
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-[#E6E2DA] bg-white p-4">
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-[#65717C]">
              Page Name
            </label>
            <input
              type="text"
              value={draftTitle}
              onChange={(e) => {
                setDraftTitle(e.target.value);
                setDirty(true);
              }}
              className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm font-semibold text-[#192B3A] outline-none focus:border-[#192B3A]"
            />
            <p className="mt-1.5 text-[11px] font-mono text-[#65717C]">
              Route: {pageDoc.routePath}
            </p>
          </div>

          <div className="rounded-2xl border border-[#E6E2DA] bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#192B3A]">
                Page Sections ({draftSections.length})
              </h2>
            </div>

            {draftSections.length === 0 ? (
              <p className="rounded-xl border border-dashed border-[#E6E2DA] bg-[#F7F5F0]/50 p-4 text-xs text-[#65717C]">
                {pageDoc.renderMode === "structured"
                  ? "This system page uses structured content fields in the editor panel, or you can add custom sections below."
                  : "No sections yet. Add a section below."}
              </p>
            ) : (
              <div className="space-y-2">
                {draftSections.map((section, idx) => {
                  const selected = idx === selectedSectionIdx;
                  return (
                    <div
                      key={section.sectionId || idx}
                      draggable
                      onDragStart={() => setDragIndex(idx)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (dragIndex !== null) handleMoveSection(dragIndex, idx);
                        setDragIndex(null);
                      }}
                      onClick={() => setSelectedSectionIdx(idx)}
                      className={`group flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 transition-colors cursor-pointer ${
                        selected
                          ? "border-[#192B3A] bg-[#F7F5F0]"
                          : "border-[#E6E2DA] bg-white hover:border-[#192B3A]/50"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <GripVertical
                          size={14}
                          className="shrink-0 text-[#65717C]"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p
                            className={`truncate text-xs font-semibold ${
                              section.enabled === false
                                ? "text-[#65717C] line-through"
                                : "text-[#192B3A]"
                            }`}
                          >
                            {section.title || section.type}
                          </p>
                          <p className="text-[10.5px] font-mono text-[#65717C]">
                            {section.type}
                          </p>
                        </div>
                      </div>

                      <div
                        className="flex shrink-0 items-center gap-0.5"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => handleMoveSection(idx, idx - 1)}
                          disabled={idx === 0}
                          title="Move up"
                          className="flex h-6 w-6 items-center justify-center rounded text-[#65717C] hover:bg-white disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveSection(idx, idx + 1)}
                          disabled={idx === draftSections.length - 1}
                          title="Move down"
                          className="flex h-6 w-6 items-center justify-center rounded text-[#65717C] hover:bg-white disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleSection(idx)}
                          title={section.enabled === false ? "Enable" : "Disable"}
                          className="flex h-6 w-6 items-center justify-center rounded text-[#65717C] hover:bg-white cursor-pointer"
                        >
                          {section.enabled === false ? <EyeOff size={12} /> : <Eye size={12} />}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDuplicateSection(idx)}
                          title="Duplicate"
                          className="flex h-6 w-6 items-center justify-center rounded text-[#65717C] hover:bg-white cursor-pointer"
                        >
                          <Copy size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteSection(idx)}
                          title="Delete"
                          className="flex h-6 w-6 items-center justify-center rounded text-[#65717C] hover:bg-white hover:text-[#9A4329] cursor-pointer"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Add Section Picker */}
            <div className="mt-4 border-t border-[#E6E2DA] pt-3.5">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#65717C]">
                Add Section
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {SECTION_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.type}
                    type="button"
                    onClick={() => handleAddSection(tpl.type)}
                    className="flex items-center gap-1.5 rounded-lg border border-[#E6E2DA] bg-[#F7F5F0]/60 px-2.5 py-2 text-left text-[11.5px] font-medium text-[#192B3A] hover:border-[#192B3A] cursor-pointer"
                  >
                    <Plus size={12} className="text-[#B9684D]" />
                    <span className="truncate">{tpl.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* CENTER PANEL: Structured Field Editor */}
        <div className="space-y-5 lg:col-span-8">
          {/* Structured System Page Payload Editor when present */}
          {Object.keys(draftPayload || {}).length > 0 && (
            <div className="rounded-2xl border border-[#E6E2DA] bg-white p-5 space-y-4">
              <div className="border-b border-[#E6E2DA] pb-3">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B9684D]">
                  SYSTEM PAGE CONTENT FIELDS
                </p>
                <h2 className="text-base font-bold text-[#192B3A]">
                  Edit {pageDoc.title} Copy &amp; Calls to Action
                </h2>
              </div>

              <div className="space-y-5">
                {Object.entries(draftPayload).map(([groupKey, groupVal]) => {
                  if (!groupVal || typeof groupVal !== "object" || Array.isArray(groupVal)) {
                    return (
                      <div key={groupKey}>
                        <label className="mb-1 block text-xs font-semibold capitalize text-[#192B3A]">
                          {groupKey}
                        </label>
                        <input
                          type="text"
                          value={String(groupVal || "")}
                          onChange={(e) => {
                            setDraftPayload((p) => ({ ...p, [groupKey]: e.target.value }));
                            setDirty(true);
                          }}
                          className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm text-[#192B3A] outline-none focus:border-[#192B3A]"
                        />
                      </div>
                    );
                  }

                  return (
                    <div
                      key={groupKey}
                      className="rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/45 p-4 space-y-3"
                    >
                      <h3 className="text-xs font-bold uppercase tracking-wider text-[#192B3A]">
                        {groupKey}
                      </h3>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {Object.entries(groupVal).map(([fieldKey, fieldVal]) => {
                          if (fieldVal && typeof fieldVal === "object") {
                            return (
                              <div key={fieldKey} className="sm:col-span-2 grid grid-cols-2 gap-2.5 rounded-lg border border-[#E6E2DA] bg-white p-3">
                                <p className="col-span-2 text-[11px] font-semibold uppercase text-[#65717C]">
                                  {fieldKey}
                                </p>
                                {Object.entries(fieldVal).map(([subK, subV]) => (
                                  <div key={subK}>
                                    <label className="mb-1 block text-[11px] font-medium text-[#65717C]">
                                      {subK}
                                    </label>
                                    <input
                                      type="text"
                                      value={String(subV || "")}
                                      onChange={(e) => {
                                        setDraftPayload((prev) => ({
                                          ...prev,
                                          [groupKey]: {
                                            ...prev[groupKey],
                                            [fieldKey]: {
                                              ...prev[groupKey][fieldKey],
                                              [subK]: e.target.value,
                                            },
                                          },
                                        }));
                                        setDirty(true);
                                      }}
                                      className="h-9 w-full rounded-lg border border-[#E6E2DA] px-2.5 text-xs outline-none focus:border-[#192B3A]"
                                    />
                                  </div>
                                ))}
                              </div>
                            );
                          }

                          const isLong = String(fieldVal || "").length > 75 || fieldKey === "description" || fieldKey === "subtitle";
                          return (
                            <div key={fieldKey} className={isLong ? "sm:col-span-2" : ""}>
                              <label className="mb-1 block text-xs font-semibold capitalize text-[#192B3A]">
                                {fieldKey.replace(/([A-Z])/g, " $1")}
                              </label>
                              {isLong ? (
                                <textarea
                                  rows={2}
                                  value={String(fieldVal || "")}
                                  onChange={(e) => {
                                    setDraftPayload((prev) => ({
                                      ...prev,
                                      [groupKey]: {
                                        ...prev[groupKey],
                                        [fieldKey]: e.target.value,
                                      },
                                    }));
                                    setDirty(true);
                                  }}
                                  className="w-full rounded-lg border border-[#E6E2DA] bg-white p-2.5 text-xs text-[#192B3A] outline-none focus:border-[#192B3A]"
                                />
                              ) : (
                                <input
                                  type="text"
                                  value={String(fieldVal || "")}
                                  onChange={(e) => {
                                    setDraftPayload((prev) => ({
                                      ...prev,
                                      [groupKey]: {
                                        ...prev[groupKey],
                                        [fieldKey]: e.target.value,
                                      },
                                    }));
                                    setDirty(true);
                                  }}
                                  className="h-9 w-full rounded-lg border border-[#E6E2DA] bg-white px-3 text-xs text-[#192B3A] outline-none focus:border-[#192B3A]"
                                />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Selected Section Editor */}
          {activeSection && (
            <div className="rounded-2xl border border-[#E6E2DA] bg-white p-5 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E2DA] pb-3.5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B9684D]">
                    SELECTED SECTION: {activeSection.type}
                  </p>
                  <h2 className="text-base font-bold text-[#192B3A]">
                    {activeSection.title || activeSection.type}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={activeSection.theme || "white"}
                    onChange={(e) => updateSelectedSection({ theme: e.target.value })}
                    aria-label="Section theme"
                    className="h-8 rounded-lg border border-[#E6E2DA] bg-[#F7F5F0] px-2.5 text-xs font-medium text-[#192B3A]"
                  >
                    <option value="white">Background: White</option>
                    <option value="ivory">Background: Warm Ivory</option>
                    <option value="light">Background: Light</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-semibold text-[#192B3A]">
                    Internal Section Label
                  </label>
                  <input
                    type="text"
                    value={activeSection.title || ""}
                    onChange={(e) => updateSelectedSection({ title: e.target.value })}
                    className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm text-[#192B3A] outline-none focus:border-[#192B3A]"
                  />
                </div>

                {activeSection.content?.eyebrow !== undefined && (
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#192B3A]">
                      Eyebrow Label
                    </label>
                    <input
                      type="text"
                      value={activeSection.content.eyebrow || ""}
                      onChange={(e) => updateSelectedContent({ eyebrow: e.target.value })}
                      className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm text-[#192B3A] outline-none focus:border-[#192B3A]"
                    />
                  </div>
                )}

                {activeSection.content?.title !== undefined && (
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#192B3A]">
                      Heading
                    </label>
                    <input
                      type="text"
                      value={activeSection.content.title || ""}
                      onChange={(e) => updateSelectedContent({ title: e.target.value })}
                      className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm text-[#192B3A] outline-none focus:border-[#192B3A]"
                    />
                  </div>
                )}

                {activeSection.content?.titleHighlight !== undefined && (
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-[#192B3A]">
                      Highlighted Heading Phrase
                    </label>
                    <input
                      type="text"
                      value={activeSection.content.titleHighlight || ""}
                      onChange={(e) => updateSelectedContent({ titleHighlight: e.target.value })}
                      className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm text-[#192B3A] outline-none focus:border-[#192B3A]"
                    />
                  </div>
                )}

                {activeSection.content?.description !== undefined && (
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold text-[#192B3A]">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={activeSection.content.description || ""}
                      onChange={(e) => updateSelectedContent({ description: e.target.value })}
                      className="w-full rounded-lg border border-[#E6E2DA] p-3 text-sm text-[#192B3A] outline-none focus:border-[#192B3A]"
                    />
                  </div>
                )}

                {/* Rich Text Type */}
                {activeSection.type === "rich-text" && (
                  <div className="sm:col-span-2">
                    <CmsRichTextEditor
                      label="Formatted Rich Text Content"
                      value={activeSection.content?.richText || ""}
                      onChange={(val) => updateSelectedContent({ richText: val })}
                    />
                  </div>
                )}

                {/* CTAs for object-style primaryCta / flat-style primaryLabel */}
                {activeSection.content?.primaryCta && (
                  <>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#192B3A]">
                        Primary CTA Label
                      </label>
                      <input
                        type="text"
                        value={activeSection.content.primaryCta.label || ""}
                        onChange={(e) =>
                          updateSelectedContent({
                            primaryCta: {
                              ...activeSection.content.primaryCta,
                              label: e.target.value,
                            },
                          })
                        }
                        className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#192B3A]">
                        Primary CTA URL
                      </label>
                      <input
                        type="text"
                        value={activeSection.content.primaryCta.href || ""}
                        onChange={(e) =>
                          updateSelectedContent({
                            primaryCta: {
                              ...activeSection.content.primaryCta,
                              href: e.target.value,
                            },
                          })
                        }
                        className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm font-mono"
                      />
                    </div>
                  </>
                )}

                {activeSection.content?.primaryLabel !== undefined && (
                  <>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#192B3A]">
                        Primary CTA Label
                      </label>
                      <input
                        type="text"
                        value={activeSection.content.primaryLabel || ""}
                        onChange={(e) => updateSelectedContent({ primaryLabel: e.target.value })}
                        className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#192B3A]">
                        Primary CTA URL
                      </label>
                      <input
                        type="text"
                        value={activeSection.content.primaryHref || ""}
                        onChange={(e) => updateSelectedContent({ primaryHref: e.target.value })}
                        className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm font-mono"
                      />
                    </div>
                  </>
                )}

                {activeSection.content?.secondaryLabel !== undefined && (
                  <>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#192B3A]">
                        Secondary CTA Label
                      </label>
                      <input
                        type="text"
                        value={activeSection.content.secondaryLabel || ""}
                        onChange={(e) => updateSelectedContent({ secondaryLabel: e.target.value })}
                        className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#192B3A]">
                        Secondary CTA URL
                      </label>
                      <input
                        type="text"
                        value={activeSection.content.secondaryHref || ""}
                        onChange={(e) => updateSelectedContent({ secondaryHref: e.target.value })}
                        className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm font-mono"
                      />
                    </div>
                  </>
                )}

                {/* Image Picker for Hero / Image-Text */}
                {(activeSection.type === "hero" || activeSection.type === "image-text") && (
                  <div className="sm:col-span-2 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/55 p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold text-[#192B3A]">Section Image</p>
                        <p className="text-[11px] text-[#65717C]">
                          Pick from uploaded Media Library assets or enter URL.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setMediaTarget(
                            activeSection.type === "hero" ? "desktopImage" : "image"
                          )
                        }
                        className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#192B3A] px-3 text-xs font-semibold text-white cursor-pointer"
                      >
                        <ImageIcon size={13} />
                        <span>Choose Image</span>
                      </button>
                    </div>
                    <input
                      type="text"
                      value={
                        activeSection.content.desktopImage ||
                        activeSection.content.image ||
                        ""
                      }
                      onChange={(e) =>
                        updateSelectedContent(
                          activeSection.type === "hero"
                            ? { desktopImage: e.target.value }
                            : { image: e.target.value }
                        )
                      }
                      placeholder="https://..."
                      className="mt-2.5 h-9 w-full rounded-lg border border-[#E6E2DA] bg-white px-3 text-xs font-mono"
                    />
                    {activeSection.type === "image-text" && (
                      <div className="mt-2.5">
                        <label className="mb-1 block text-[11px] font-semibold text-[#65717C]">
                          Image Alignment
                        </label>
                        <select
                          value={activeSection.content.imagePosition || "right"}
                          onChange={(e) =>
                            updateSelectedContent({ imagePosition: e.target.value })
                          }
                          className="h-9 rounded-lg border border-[#E6E2DA] bg-white px-3 text-xs"
                        >
                          <option value="right">Right</option>
                          <option value="left">Left</option>
                        </select>
                      </div>
                    )}
                  </div>
                )}

                {/* Repeater for Features / FAQ / Steps / Gallery */}
                {Array.isArray(activeSection.content?.items) && (
                  <div className="sm:col-span-2 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-[#192B3A]">
                        Items ({activeSection.content.items.length})
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          const emptyItem =
                            activeSection.type === "faq"
                              ? { question: "New Question?", answer: "Answer details." }
                              : { title: "New Highlight", description: "Description details." };
                          updateSelectedContent({
                            items: [...activeSection.content.items, emptyItem],
                          });
                        }}
                        className="text-xs font-semibold text-[#B9684D] hover:underline cursor-pointer"
                      >
                        + Add Item
                      </button>
                    </div>
                    {activeSection.content.items.map((item, itemIdx) => (
                      <div
                        key={itemIdx}
                        className="rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/45 p-3 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-[#65717C]">
                            Item #{itemIdx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateSelectedContent({
                                items: activeSection.content.items.filter((_, i) => i !== itemIdx),
                              })
                            }
                            className="text-xs text-[#9A4329] hover:underline cursor-pointer"
                          >
                            Remove
                          </button>
                        </div>
                        <input
                          type="text"
                          value={item.title ?? item.question ?? ""}
                          onChange={(e) => {
                            const key = item.question !== undefined ? "question" : "title";
                            const next = activeSection.content.items.map((it, i) =>
                              i === itemIdx ? { ...it, [key]: e.target.value } : it
                            );
                            updateSelectedContent({ items: next });
                          }}
                          className="h-9 w-full rounded-lg border border-[#E6E2DA] bg-white px-3 text-xs font-semibold"
                        />
                        <textarea
                          rows={2}
                          value={item.description ?? item.answer ?? ""}
                          onChange={(e) => {
                            const key = item.answer !== undefined ? "answer" : "description";
                            const next = activeSection.content.items.map((it, i) =>
                              i === itemIdx ? { ...it, [key]: e.target.value } : it
                            );
                            updateSelectedContent({ items: next });
                          }}
                          className="w-full rounded-lg border border-[#E6E2DA] bg-white p-2.5 text-xs"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {activeSection.type === "image-gallery" && (
                  <div className="sm:col-span-2 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-[#192B3A]">Gallery Images</p>
                      <button
                        type="button"
                        onClick={() => setMediaTarget("gallery-add")}
                        className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#192B3A] px-3 text-xs font-semibold text-white cursor-pointer"
                      >
                        <Plus size={12} /> Add Image
                      </button>
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {(activeSection.content?.images || []).map((img, gIdx) => (
                        <div
                          key={gIdx}
                          className="rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/45 p-2.5"
                        >
                          <img
                            src={img.url}
                            alt={img.caption || "Gallery"}
                            className="aspect-[16/10] w-full rounded-lg object-cover"
                          />
                          <div className="mt-2 flex gap-1.5">
                            <input
                              type="text"
                              value={img.caption || ""}
                              onChange={(e) => {
                                const next = activeSection.content.images.map((im, i) =>
                                  i === gIdx ? { ...im, caption: e.target.value } : im
                                );
                                updateSelectedContent({ images: next });
                              }}
                              placeholder="Caption"
                              className="h-8 flex-1 rounded-lg border border-[#E6E2DA] bg-white px-2 text-xs"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateSelectedContent({
                                  images: activeSection.content.images.filter((_, i) => i !== gIdx),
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
                  </div>
                )}
              </div>
            </div>
          )}

          {/* LIVE RESPONSIVE PREVIEW PANE */}
          {previewOpen && (
            <div className="rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#192B3A]">
                    Live Draft Preview
                  </span>
                  <span className="ml-2 text-xs text-[#65717C]">
                    Renders actual FastTutors frontend components (draft only — not yet published)
                  </span>
                </div>

                <div className="inline-flex rounded-lg border border-[#E6E2DA] bg-white p-0.5">
                  {[
                    { id: "desktop", label: "Desktop", icon: Monitor },
                    { id: "tablet", label: "Tablet", icon: Tablet },
                    { id: "mobile", label: "Mobile", icon: Smartphone },
                  ].map((dev) => {
                    const Icon = dev.icon;
                    return (
                      <button
                        key={dev.id}
                        type="button"
                        onClick={() => setPreviewDevice(dev.id)}
                        className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold cursor-pointer ${
                          previewDevice === dev.id
                            ? "bg-[#192B3A] text-white"
                            : "text-[#65717C]"
                        }`}
                      >
                        <Icon size={13} />
                        <span>{dev.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-[#E6E2DA] bg-white">
                <div
                  style={{
                    width:
                      previewDevice === "mobile"
                        ? "375px"
                        : previewDevice === "tablet"
                        ? "768px"
                        : "100%",
                  }}
                  className="mx-auto min-h-[260px] bg-white transition-all"
                >
                  {hydratedPreviewSections.length > 0 ? (
                    <SectionRenderer sections={hydratedPreviewSections} />
                  ) : (
                    <div className="p-8 text-center">
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-[#B9684D]">
                        {draftPayload?.hero?.eyebrow || draftTitle}
                      </p>
                      <h3 className="mt-2 text-2xl font-bold text-[#192B3A]">
                        {draftPayload?.hero?.title || draftTitle}{" "}
                        <span className="text-[#B9684D]">
                          {draftPayload?.hero?.titleHighlight || ""}
                        </span>
                      </h3>
                      <p className="mx-auto mt-3 max-w-xl text-sm text-[#65717C]">
                        {draftPayload?.hero?.description ||
                          "Structured page copy preview reflects changes saved above."}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Media Picker Modal */}
      <CmsMediaPickerModal
        open={Boolean(mediaTarget)}
        onClose={() => setMediaTarget(null)}
        onSelect={(url) => {
          if (mediaTarget === "gallery-add") {
            const imgs = activeSection?.content?.images || [];
            updateSelectedContent({ images: [...imgs, { url, caption: "" }] });
          } else if (mediaTarget) {
            updateSelectedContent({ [mediaTarget]: url });
          }
        }}
      />

      {/* Revisions Drawer */}
      {revisionsOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#192B3A]/40">
          <div className="flex h-full w-full max-w-md flex-col border-l border-[#E6E2DA] bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E6E2DA] px-5 py-4">
              <div>
                <h2 className="text-sm font-bold text-[#192B3A]">Revision History</h2>
                <p className="text-xs text-[#65717C]">
                  Restore any saved snapshot back into your draft editor.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRevisionsOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#65717C] hover:bg-[#F7F5F0] cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 divide-y divide-[#E6E2DA] overflow-y-auto p-4">
              {loadingRevisions ? (
                <p className="py-8 text-center text-xs text-[#65717C]">Loading revisions...</p>
              ) : revisions.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#65717C]">
                  No revisions saved yet.
                </p>
              ) : (
                revisions.map((rev) => (
                  <div key={rev._id} className="flex items-center justify-between gap-3 py-3.5">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#192B3A]">v{rev.version}</span>
                        <span className="rounded bg-[#F7F5F0] px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[#65717C]">
                          {rev.action}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#65717C]">{rev.note}</p>
                      <p className="mt-0.5 text-[11px] text-[#65717C]/80">
                        {new Date(rev.createdAt).toLocaleString("en-IN")} ·{" "}
                        {rev.createdBy?.name || "Admin"}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleRestoreRevision(rev)}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E6E2DA] px-2.5 text-xs font-semibold text-[#192B3A] hover:border-[#192B3A] cursor-pointer"
                    >
                      <RotateCcw size={12} />
                      <span>Restore</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
