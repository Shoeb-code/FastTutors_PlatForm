import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, Edit2, Eye, EyeOff, Loader2, Plus, Trash2, X } from "lucide-react";
import toast from "react-hot-toast";
import CmsRichTextEditor from "../components/CmsRichTextEditor.jsx";
import {
  createFaqApi,
  deleteFaqApi,
  listFaqsAdminApi,
  reorderFaqsApi,
  updateFaqApi,
} from "../services/cmsAdminApi.js";

const TARGET_PAGES = [
  { slug: "pricing", label: "Pricing" },
  { slug: "become-tutor", label: "Become a Tutor" },
  { slug: "tutors-by-city", label: "Tutors by City" },
  { slug: "home", label: "Homepage" },
  { slug: "about", label: "About Page" },
];

export default function CmsFaqManagerPage() {
  const [faqs, setFaqs] = useState([]);
  const [filterSlug, setFilterSlug] = useState("");
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [pageSlugs, setPageSlugs] = useState(["pricing"]);
  const [saving, setSaving] = useState(false);

  const loadFaqs = async (slug = filterSlug) => {
    setLoading(true);
    try {
      const data = await listFaqsAdminApi(slug);
      setFaqs(data);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to load FAQs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    listFaqsAdminApi(filterSlug)
      .then((data) => {
        if (active) setFaqs(data);
      })
      .catch((err) => {
        if (active) toast.error(err?.response?.data?.message || "Failed to load FAQs");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [filterSlug]);

  const openModal = (faq = null) => {
    setEditingFaq(faq);
    setQuestion(faq?.question || "");
    setAnswer(faq?.answer || "");
    setPageSlugs(faq?.pageSlugs || ["pricing"]);
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!question.trim() || !answer.trim()) {
      toast.error("Question and answer are required.");
      return;
    }

    setSaving(true);
    try {
      if (editingFaq) {
        await updateFaqApi(editingFaq._id, { question, answer, pageSlugs });
        toast.success("FAQ updated");
      } else {
        await createFaqApi({ question, answer, pageSlugs });
        toast.success("FAQ created");
      }
      setModalOpen(false);
      await loadFaqs();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (faq) => {
    try {
      const updated = await updateFaqApi(faq._id, { enabled: !faq.enabled });
      setFaqs((prev) => prev.map((f) => (f._id === faq._id ? updated : f)));
      toast.success(updated.enabled ? "FAQ enabled" : "FAQ disabled");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Toggle failed");
    }
  };

  const handleMove = async (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= faqs.length) return;
    const copy = [...faqs];
    const [moved] = copy.splice(idx, 1);
    copy.splice(target, 0, moved);
    setFaqs(copy);
    try {
      await reorderFaqsApi(copy.map((f) => f._id));
    } catch {
      toast.error("Reorder failed");
      loadFaqs();
    }
  };

  const handleDelete = async (faq) => {
    if (!window.confirm(`Delete FAQ "${faq.question}"?`)) return;
    try {
      await deleteFaqApi(faq._id);
      toast.success("FAQ deleted");
      setFaqs((prev) => prev.filter((f) => f._id !== faq._id));
    } catch (err) {
      toast.error(err?.response?.data?.message || "Delete failed");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E6E2DA] pb-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B9684D]">
            REUSABLE CONTENT
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#192B3A]">
            FAQ Manager
          </h1>
          <p className="mt-1 text-sm text-[#65717C]">
            Create, reorder, enable/disable, and assign verified FAQs to FastTutors pages.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openModal(null)}
          className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#192B3A] px-4 text-xs font-semibold text-white hover:bg-[#22394D] cursor-pointer"
        >
          <Plus size={15} />
          <span>Add FAQ</span>
        </button>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setFilterSlug("")}
          className={`h-8 rounded-full px-3.5 text-xs font-semibold cursor-pointer ${
            filterSlug === ""
              ? "bg-[#192B3A] text-white"
              : "border border-[#E6E2DA] bg-white text-[#65717C]"
          }`}
        >
          All Pages
        </button>
        {TARGET_PAGES.map((p) => (
          <button
            key={p.slug}
            type="button"
            onClick={() => setFilterSlug(p.slug)}
            className={`h-8 rounded-full px-3.5 text-xs font-semibold cursor-pointer ${
              filterSlug === p.slug
                ? "bg-[#192B3A] text-white"
                : "border border-[#E6E2DA] bg-white text-[#65717C]"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex h-40 items-center justify-center text-sm text-[#65717C]">
          <Loader2 size={18} className="mr-2 animate-spin" /> Loading FAQs...
        </div>
      ) : faqs.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#E6E2DA] bg-[#F7F5F0]/50 p-8 text-center text-sm text-[#65717C]">
          No FAQs found for this filter.
        </div>
      ) : (
        <div className="divide-y divide-[#E6E2DA] rounded-2xl border border-[#E6E2DA] bg-white">
          {faqs.map((faq, idx) => (
            <div
              key={faq._id}
              className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3
                    className={`text-sm font-bold ${
                      faq.enabled ? "text-[#192B3A]" : "text-[#65717C] line-through"
                    }`}
                  >
                    {faq.question}
                  </h3>
                  {(faq.pageSlugs || []).map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-[#F7F5F0] px-2 py-0.5 text-[10.5px] font-semibold text-[#B9684D]"
                    >
                      /{s}
                    </span>
                  ))}
                </div>
                <p
                  className="mt-1.5 text-xs leading-relaxed text-[#65717C]"
                  dangerouslySetInnerHTML={{
                    __html: String(faq.answer || "").replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, ""),
                  }}
                />
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleMove(idx, -1)}
                  disabled={idx === 0 || Boolean(filterSlug)}
                  title="Move up"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E2DA] text-[#65717C] disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => handleMove(idx, 1)}
                  disabled={idx === faqs.length - 1 || Boolean(filterSlug)}
                  title="Move down"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E2DA] text-[#65717C] disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => handleToggle(faq)}
                  title={faq.enabled ? "Disable" : "Enable"}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E2DA] text-[#65717C] cursor-pointer"
                >
                  {faq.enabled ? <Eye size={13} /> : <EyeOff size={13} />}
                </button>
                <button
                  type="button"
                  onClick={() => openModal(faq)}
                  title="Edit"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E2DA] text-[#192B3A] cursor-pointer"
                >
                  <Edit2 size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(faq)}
                  title="Delete"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E2DA] text-[#9A4329] cursor-pointer"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* FAQ Editor Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#192B3A]/45 p-4">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E6E2DA] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E6E2DA] pb-3.5">
              <h2 className="text-base font-bold text-[#192B3A]">
                {editingFaq ? "Edit FAQ" : "Add FAQ"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#65717C] hover:bg-[#F7F5F0] cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#192B3A]">
                  Question
                </label>
                <input
                  type="text"
                  required
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="h-10 w-full rounded-lg border border-[#E6E2DA] px-3 text-sm"
                />
              </div>

              <CmsRichTextEditor
                label="Answer (Safe formatted text)"
                value={answer}
                onChange={setAnswer}
                rows={4}
              />

              <div>
                <p className="mb-2 text-xs font-semibold text-[#192B3A]">Assign to Pages</p>
                <div className="flex flex-wrap gap-2">
                  {TARGET_PAGES.map((p) => {
                    const checked = pageSlugs.includes(p.slug);
                    return (
                      <label
                        key={p.slug}
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                          checked
                            ? "border-[#192B3A] bg-[#F7F5F0] text-[#192B3A]"
                            : "border-[#E6E2DA] bg-white text-[#65717C]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) =>
                            setPageSlugs((prev) =>
                              e.target.checked
                                ? [...prev, p.slug]
                                : prev.filter((s) => s !== p.slug)
                            )
                          }
                        />
                        <span>{p.label}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end gap-2 border-t border-[#E6E2DA] pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-9 rounded-lg border border-[#E6E2DA] px-4 text-xs font-semibold text-[#65717C] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="h-9 rounded-lg bg-[#192B3A] px-4 text-xs font-semibold text-white cursor-pointer"
                >
                  {saving ? "Saving..." : "Save FAQ"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
