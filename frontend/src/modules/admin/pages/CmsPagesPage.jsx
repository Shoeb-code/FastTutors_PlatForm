import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  Copy,
  ExternalLink,
  Eye,
  FilePlus2,
  Layers,
  Loader2,
  Lock,
  Search,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  createCmsPageApi,
  deleteCmsPageApi,
  duplicateCmsPageApi,
  listCmsPagesApi,
  publishCmsPageApi,
  unpublishCmsPageApi,
} from "../services/cmsAdminApi.js";

function formatDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function toSlug(val = "") {
  return String(val)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]+/g, "")
    .replace(/\s+/g, "-")
    .replace(/-{2,}/g, "-");
}

export default function CmsPagesPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [sortBy, setSortBy] = useState("updatedAt");

  const [createOpen, setCreateOpen] = useState(searchParams.get("new") === "1");
  const [newTitle, setNewTitle] = useState("");
  const [newSlug, setNewSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [creating, setCreating] = useState(false);

  const [busyId, setBusyId] = useState(null);

  const [prevParamNew, setPrevParamNew] = useState(searchParams.get("new"));
  const currentParamNew = searchParams.get("new");
  if (currentParamNew !== prevParamNew) {
    setPrevParamNew(currentParamNew);
    if (currentParamNew === "1") {
      setCreateOpen(true);
    }
  }

  const loadPages = async () => {
    setLoading(true);
    try {
      const res = await listCmsPagesApi({
        search,
        status: statusFilter,
        sortBy,
        limit: 100,
      });
      setPages(res?.pages || []);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to load CMS pages");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    listCmsPagesApi({
      search: "",
      status: statusFilter,
      sortBy,
      limit: 100,
    })
      .then((res) => {
        if (active) setPages(res?.pages || []);
      })
      .catch((err) => {
        if (active) toast.error(err?.response?.data?.message || "Failed to load CMS pages");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [statusFilter, sortBy]);

  const closeCreateModal = () => {
    setCreateOpen(false);
    if (searchParams.has("new")) {
      searchParams.delete("new");
      setSearchParams(searchParams, { replace: true });
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSlug.trim()) {
      toast.error("Title and URL slug are required.");
      return;
    }

    setCreating(true);
    try {
      const created = await createCmsPageApi({
        title: newTitle.trim(),
        slug: newSlug.trim(),
      });
      toast.success("Page created as draft");
      closeCreateModal();
      setNewTitle("");
      setNewSlug("");
      setSlugTouched(false);
      navigate(`/admin/cms/builder/${created._id}`);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Could not create page");
    } finally {
      setCreating(false);
    }
  };

  const handlePublishToggle = async (page) => {
    setBusyId(page._id);
    try {
      if (page.status === "published" && !page.hasUnpublishedChanges) {
        if (!window.confirm(`Unpublish "${page.title}" from the live website?`)) {
          return;
        }
        await unpublishCmsPageApi(page._id);
        toast.success("Page moved to draft");
      } else {
        if (!window.confirm(`Publish latest draft changes for "${page.title}" live?`)) {
          return;
        }
        await publishCmsPageApi(page._id);
        toast.success("Page published");
      }
      await loadPages();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Action failed");
    } finally {
      setBusyId(null);
    }
  };

  const handleDuplicate = async (page) => {
    setBusyId(page._id);
    try {
      const copy = await duplicateCmsPageApi(page._id);
      toast.success(`Duplicated as "${copy.title}"`);
      await loadPages();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Duplicate failed");
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (page) => {
    if (page.isSystemPage) {
      toast.error("System-critical routes cannot be deleted.");
      return;
    }
    if (!window.confirm(`Permanently delete "${page.title}" (${page.routePath})?`)) {
      return;
    }
    setBusyId(page._id);
    try {
      await deleteCmsPageApi(page._id);
      toast.success("Page deleted");
      await loadPages();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Delete failed");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-[#E6E2DA] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B9684D]">
            PAGE DIRECTORY
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#192B3A]">
            Pages Management
          </h1>
          <p className="mt-1 text-sm text-[#65717C]">
            Create static landing pages, manage system routes, and publish updates safely.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-[#192B3A] px-4 text-xs font-semibold text-white hover:bg-[#22394D] cursor-pointer"
        >
          <FilePlus2 size={15} />
          <span>Create New Page</span>
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/55 p-3.5">
        <div className="relative min-w-[220px] flex-1">
          <Search
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#65717C]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && loadPages()}
            placeholder="Search page title or URL slug..."
            className="h-9 w-full rounded-lg border border-[#E6E2DA] bg-white pl-9 pr-3 text-xs text-[#192B3A] outline-none focus:border-[#192B3A]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
          className="h-9 rounded-lg border border-[#E6E2DA] bg-white px-3 text-xs font-medium text-[#192B3A] outline-none focus:border-[#192B3A]"
        >
          <option value="">All Statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort pages"
          className="h-9 rounded-lg border border-[#E6E2DA] bg-white px-3 text-xs font-medium text-[#192B3A] outline-none focus:border-[#192B3A]"
        >
          <option value="updatedAt">Sort: Last Updated</option>
          <option value="publishedAt">Sort: Last Published</option>
          <option value="title">Sort: Title (A–Z)</option>
        </select>

        <button
          type="button"
          onClick={loadPages}
          className="h-9 rounded-lg border border-[#E6E2DA] bg-white px-3.5 text-xs font-semibold text-[#192B3A] hover:border-[#192B3A] cursor-pointer"
        >
          Apply
        </button>
      </div>

      {/* Pages Table */}
      <div className="overflow-hidden rounded-xl border border-[#E6E2DA] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-[#E6E2DA] bg-[#F7F5F0]/75 text-[11px] font-semibold uppercase tracking-wider text-[#65717C]">
              <tr>
                <th className="px-4 py-3">Page Name</th>
                <th className="px-4 py-3">URL / Slug</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Last Updated</th>
                <th className="px-4 py-3">Updated By</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E2DA]">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-xs text-[#65717C]">
                    <Loader2 size={18} className="mx-auto mb-2 animate-spin" />
                    Loading website pages...
                  </td>
                </tr>
              ) : pages.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-xs text-[#65717C]">
                    No pages match the selected filter.
                  </td>
                </tr>
              ) : (
                pages.map((page) => {
                  const isBusy = busyId === page._id;
                  return (
                    <tr key={page._id} className="hover:bg-[#F7F5F0]/35">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-[#192B3A]">{page.title}</span>
                          {page.isSystemPage && (
                            <span
                              title="System route protected from deletion"
                              className="inline-flex items-center gap-1 rounded bg-[#F7F5F0] px-1.5 py-0.5 text-[10px] font-semibold text-[#65717C]"
                            >
                              <Lock size={10} /> System
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-xs font-mono text-[#65717C]">
                        {page.routePath}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                              page.status === "published"
                                ? "bg-[#DDE5DC] text-[#192B3A]"
                                : "bg-[#F7F5F0] text-[#65717C]"
                            }`}
                          >
                            {page.status}
                          </span>
                          {page.hasUnpublishedChanges && (
                            <span className="text-[11px] font-medium text-[#B9684D]">
                              · Draft pending
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#65717C]">
                        {formatDate(page.updatedAt)}
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#65717C]">
                        {page.updatedBy?.name || "System"}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => navigate(`/admin/cms/builder/${page._id}`)}
                            title="Edit in Page Builder"
                            className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E6E2DA] bg-white px-2.5 text-xs font-semibold text-[#192B3A] hover:border-[#192B3A] cursor-pointer"
                          >
                            <Layers size={13} />
                            <span>Edit</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => navigate(`/admin/cms/builder/${page._id}?preview=1`)}
                            title="Preview Draft"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E2DA] bg-white text-[#65717C] hover:text-[#192B3A] cursor-pointer"
                          >
                            <Eye size={14} />
                          </button>

                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handlePublishToggle(page)}
                            title={
                              page.status === "published" && !page.hasUnpublishedChanges
                                ? "Unpublish"
                                : "Publish"
                            }
                            className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E6E2DA] bg-white px-2.5 text-xs font-semibold text-[#B9684D] hover:border-[#B9684D] disabled:opacity-50 cursor-pointer"
                          >
                            <UploadCloud size={13} />
                            <span>
                              {page.status === "published" && !page.hasUnpublishedChanges
                                ? "Unpublish"
                                : "Publish"}
                            </span>
                          </button>

                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleDuplicate(page)}
                            title="Duplicate as Draft"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E2DA] bg-white text-[#65717C] hover:text-[#192B3A] cursor-pointer"
                          >
                            <Copy size={14} />
                          </button>

                          {!page.routePath.includes(":") && page.status === "published" && (
                            <a
                              href={page.routePath}
                              target="_blank"
                              rel="noreferrer"
                              title="View live route"
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E2DA] bg-white text-[#65717C] hover:text-[#192B3A]"
                            >
                              <ExternalLink size={14} />
                            </a>
                          )}

                          <button
                            type="button"
                            disabled={isBusy || page.isSystemPage}
                            onClick={() => handleDelete(page)}
                            title={
                              page.isSystemPage
                                ? "System route protected"
                                : "Delete page"
                            }
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E6E2DA] bg-white text-[#65717C] hover:text-[#9A4329] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Create Page Modal */}
      {createOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#192B3A]/45 p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#E6E2DA] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#192B3A]">Create New CMS Page</h2>
              <button
                type="button"
                onClick={closeCreateModal}
                aria-label="Close"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#65717C] hover:bg-[#F7F5F0] cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleCreate} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#192B3A]">
                  Page Title
                </label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => {
                    setNewTitle(e.target.value);
                    if (!slugTouched) setNewSlug(toSlug(e.target.value));
                  }}
                  placeholder="e.g. Scholarship Programs"
                  className="h-11 w-full rounded-xl border border-[#E6E2DA] px-3.5 text-sm text-[#192B3A] outline-none focus:border-[#192B3A]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#192B3A]">
                  URL Slug
                </label>
                <div className="flex h-11 items-center overflow-hidden rounded-xl border border-[#E6E2DA] focus-within:border-[#192B3A]">
                  <span className="border-r border-[#E6E2DA] bg-[#F7F5F0] px-3 py-3 text-xs font-mono text-[#65717C]">
                    /pages/
                  </span>
                  <input
                    type="text"
                    required
                    value={newSlug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setNewSlug(toSlug(e.target.value));
                    }}
                    placeholder="scholarship-programs"
                    className="h-full w-full px-3 text-sm font-mono text-[#192B3A] outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={closeCreateModal}
                  className="h-10 rounded-xl border border-[#E6E2DA] px-4 text-xs font-semibold text-[#65717C] hover:text-[#192B3A] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#192B3A] px-4 text-xs font-semibold text-white hover:bg-[#22394D] disabled:opacity-60 cursor-pointer"
                >
                  {creating ? <Loader2 size={14} className="animate-spin" /> : null}
                  <span>Create &amp; Open Builder</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
