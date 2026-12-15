import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Compass,
  FilePlus2,
  FileText,
  Home,
  Image as ImageIcon,
  Layers,
  Loader2,
  Upload,
} from "lucide-react";
import toast from "react-hot-toast";
import {
  getCmsOverviewApi,
  listCmsPagesApi,
} from "../services/cmsAdminApi.js";

function formatDate(iso) {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function CmsOverviewPage() {
  const navigate = useNavigate();
  const [overview, setOverview] = useState(null);
  const [homePageId, setHomePageId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      getCmsOverviewApi(),
      listCmsPagesApi({ search: "home", limit: 10 }),
    ])
      .then(([ov, pagesRes]) => {
        if (!active) return;
        setOverview(ov);
        const home = (pagesRes?.pages || []).find((p) => p.slug === "home");
        if (home) setHomePageId(home._id);
      })
      .catch((err) => {
        if (!active) return;
        toast.error(err?.response?.data?.message || "Failed to load CMS overview");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const metrics = overview?.metrics || {};
  const recentPages = overview?.recentlyUpdatedPages || [];
  const activity = overview?.recentActivity || [];

  const statCards = [
    { label: "Total Pages", value: metrics.totalPages ?? 0, icon: FileText },
    { label: "Published Pages", value: metrics.publishedPages ?? 0, icon: Layers },
    { label: "Draft Pages", value: metrics.draftPages ?? 0, icon: FilePlus2 },
    { label: "Total Sections", value: metrics.totalSections ?? 0, icon: Layers },
    { label: "Media Assets", value: metrics.totalMedia ?? 0, icon: ImageIcon },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-[#E6E2DA] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B9684D]">
            WEBSITE CONTENT MANAGEMENT
          </p>
          <h1 className="mt-1.5 text-2xl font-bold tracking-tight text-[#192B3A] sm:text-3xl">
            CMS Overview
          </h1>
          <p className="mt-1 text-sm text-[#65717C]">
            Manage pages, page sections, navigation, footer, media assets, and SEO from one place.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {homePageId && (
            <button
              type="button"
              onClick={() => navigate(`/admin/cms/builder/${homePageId}`)}
              className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-[#E6E2DA] bg-white px-4 text-xs font-semibold text-[#192B3A] hover:border-[#192B3A] cursor-pointer"
            >
              <Home size={15} className="text-[#B9684D]" />
              <span>Edit Homepage</span>
            </button>
          )}
          <Link
            to="/admin/cms/pages?new=1"
            className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-[#192B3A] px-4 text-xs font-semibold text-white hover:bg-[#22394D]"
          >
            <FilePlus2 size={15} />
            <span>Create New Page</span>
          </Link>
        </div>
      </div>

      {/* Real Database Metrics */}
      {loading ? (
        <div className="flex h-32 items-center justify-center text-sm text-[#65717C]">
          <Loader2 size={18} className="mr-2 animate-spin" /> Loading live database counts...
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/55 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-[#65717C]">{card.label}</span>
                  <Icon size={15} className="text-[#B9684D]" aria-hidden="true" />
                </div>
                <p className="mt-2.5 text-2xl font-bold tabular-nums text-[#192B3A]">
                  {card.value}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Link
          to="/admin/cms/pages?new=1"
          className="group flex items-center justify-between rounded-xl border border-[#E6E2DA] bg-white p-4 transition-colors hover:border-[#192B3A]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7F5F0] text-[#192B3A]">
              <FilePlus2 size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#192B3A]">Create New Page</p>
              <p className="text-xs text-[#65717C]">Build a custom route</p>
            </div>
          </div>
          <ArrowRight size={15} className="text-[#65717C] group-hover:text-[#192B3A]" />
        </Link>

        <button
          type="button"
          onClick={() =>
            navigate(homePageId ? `/admin/cms/builder/${homePageId}` : "/admin/cms/pages")
          }
          className="group flex items-center justify-between rounded-xl border border-[#E6E2DA] bg-white p-4 text-left transition-colors hover:border-[#192B3A] cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7F5F0] text-[#B9684D]">
              <Home size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#192B3A]">Edit Homepage</p>
              <p className="text-xs text-[#65717C]">Sections &amp; hero copy</p>
            </div>
          </div>
          <ArrowRight size={15} className="text-[#65717C] group-hover:text-[#192B3A]" />
        </button>

        <Link
          to="/admin/cms/media"
          className="group flex items-center justify-between rounded-xl border border-[#E6E2DA] bg-white p-4 transition-colors hover:border-[#192B3A]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7F5F0] text-[#192B3A]">
              <Upload size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#192B3A]">Upload Media</p>
              <p className="text-xs text-[#65717C]">Images &amp; OG assets</p>
            </div>
          </div>
          <ArrowRight size={15} className="text-[#65717C] group-hover:text-[#192B3A]" />
        </Link>

        <Link
          to="/admin/cms/navigation"
          className="group flex items-center justify-between rounded-xl border border-[#E6E2DA] bg-white p-4 transition-colors hover:border-[#192B3A]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F7F5F0] text-[#192B3A]">
              <Compass size={18} />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#192B3A]">Manage Navigation</p>
              <p className="text-xs text-[#65717C]">Navbar menus &amp; links</p>
            </div>
          </div>
          <ArrowRight size={15} className="text-[#65717C] group-hover:text-[#192B3A]" />
        </Link>
      </div>

      {/* Recently Updated & Activity Split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="rounded-xl border border-[#E6E2DA] bg-white lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#E6E2DA] px-5 py-4">
            <h2 className="text-sm font-bold text-[#192B3A]">Recently Updated Pages</h2>
            <Link
              to="/admin/cms/pages"
              className="text-xs font-semibold text-[#B9684D] hover:underline"
            >
              View all pages
            </Link>
          </div>

          <div className="divide-y divide-[#E6E2DA]">
            {recentPages.length === 0 ? (
              <p className="p-6 text-sm text-[#65717C]">No CMS pages found.</p>
            ) : (
              recentPages.map((page) => (
                <div
                  key={page._id}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-semibold text-[#192B3A]">
                        {page.title}
                      </p>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold uppercase ${
                          page.status === "published"
                            ? "bg-[#DDE5DC] text-[#192B3A]"
                            : "bg-[#F7F5F0] text-[#65717C]"
                        }`}
                      >
                        {page.status}
                      </span>
                      {page.hasUnpublishedChanges && (
                        <span className="rounded-full border border-[#B9684D]/35 px-2 py-0.5 text-[10px] font-semibold text-[#B9684D]">
                          Unpublished draft
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-[#65717C]">
                      {page.routePath} · Updated {formatDate(page.updatedAt)}
                    </p>
                  </div>

                  <Link
                    to={`/admin/cms/builder/${page._id}`}
                    className="rounded-lg border border-[#E6E2DA] px-3 py-1.5 text-xs font-semibold text-[#192B3A] hover:border-[#192B3A]"
                  >
                    Open Builder
                  </Link>
                </div>
              ))
            )}
          </div>
        </section>

        <section className="rounded-xl border border-[#E6E2DA] bg-white lg:col-span-5">
          <div className="border-b border-[#E6E2DA] px-5 py-4">
            <h2 className="text-sm font-bold text-[#192B3A]">Recent Publishing Activity</h2>
          </div>

          <div className="divide-y divide-[#E6E2DA]">
            {activity.length === 0 ? (
              <p className="p-6 text-sm text-[#65717C]">
                No revisions recorded yet. Edit a page to create version history.
              </p>
            ) : (
              activity.map((item) => (
                <div key={item._id} className="px-5 py-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-xs font-semibold text-[#192B3A]">
                      {item.pageTitle}
                    </p>
                    <span className="rounded bg-[#F7F5F0] px-2 py-0.5 text-[10px] font-semibold uppercase text-[#65717C]">
                      {item.action} · v{item.version}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#65717C]">
                    {item.note || "Updated content"} · {item.createdBy?.name || "Admin"}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#65717C]/80">
                    {formatDate(item.createdAt)}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
