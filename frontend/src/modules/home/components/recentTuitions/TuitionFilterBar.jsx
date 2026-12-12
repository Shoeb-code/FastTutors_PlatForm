import { useEffect } from "react";
import { SlidersHorizontal, X } from "lucide-react";

export default function TuitionFilterBar({
  config,
  subjects = [],
  classes = [],
  cities = [],
  filters,
  onChangeFilter,
  onClearAll,
  activeChips = [],
  mobileOpen,
  onOpenMobile,
  onCloseMobile,
}) {
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="border-b border-slate-200/80 bg-slate-50/70">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-3.5">
          {/* DESKTOP HORIZONTAL FILTER TOOLBAR */}
          <div className="hidden lg:flex items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Subject */}
              <select
                aria-label="Filter by subject"
                value={filters.subject}
                onChange={(e) => onChangeFilter("subject", e.target.value)}
                className={`rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer focus:outline-none ${
                  filters.subject
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                }`}
              >
                <option value="" className="bg-white text-slate-900">
                  Subject: All
                </option>
                {subjects.map((subj) => (
                  <option key={subj} value={subj} className="bg-white text-slate-900">
                    {subj}
                  </option>
                ))}
              </select>

              {/* Class / Grade */}
              <select
                aria-label="Filter by class"
                value={filters.studentClass}
                onChange={(e) => onChangeFilter("studentClass", e.target.value)}
                className={`rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer focus:outline-none ${
                  filters.studentClass
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                }`}
              >
                <option value="" className="bg-white text-slate-900">
                  Class: All
                </option>
                {classes.map((cls) => (
                  <option key={cls} value={cls} className="bg-white text-slate-900">
                    Class {cls}
                  </option>
                ))}
              </select>

              {/* Location */}
              <select
                aria-label="Filter by city"
                value={filters.city}
                onChange={(e) => onChangeFilter("city", e.target.value)}
                className={`rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer focus:outline-none ${
                  filters.city
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                }`}
              >
                <option value="" className="bg-white text-slate-900">
                  Location: All
                </option>
                {cities.map((c) => (
                  <option key={c} value={c} className="bg-white text-slate-900">
                    {c}
                  </option>
                ))}
              </select>

              {/* Teaching Mode */}
              <select
                aria-label="Filter by teaching mode"
                value={filters.teachingMode}
                onChange={(e) => onChangeFilter("teachingMode", e.target.value)}
                className={`rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer focus:outline-none ${
                  filters.teachingMode
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                }`}
              >
                {(config.teachingModes || []).map((m) => (
                  <option
                    key={m.value || "all"}
                    value={m.value}
                    className="bg-white text-slate-900"
                  >
                    {m.value ? m.label : "Mode: Any"}
                  </option>
                ))}
              </select>

              {/* Budget Range */}
              <select
                aria-label="Filter by budget"
                value={filters.budgetRange}
                onChange={(e) => onChangeFilter("budgetRange", e.target.value)}
                className={`rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer focus:outline-none ${
                  filters.budgetRange
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                }`}
              >
                {(config.budgetRanges || []).map((b) => (
                  <option
                    key={b.value || "all"}
                    value={b.value}
                    className="bg-white text-slate-900"
                  >
                    {b.value ? b.label : "Budget: Any"}
                  </option>
                ))}
              </select>

              {activeChips.length > 0 && (
                <button
                  type="button"
                  onClick={onClearAll}
                  className="ml-1 text-xs font-semibold text-[#0606cc] hover:underline cursor-pointer"
                >
                  {config.clearAllLabel || "Clear filters"}
                </button>
              )}
            </div>

            {/* Sort Control */}
            <div className="flex items-center gap-2 shrink-0">
              <label
                htmlFor="tuitions-sort"
                className="text-xs font-medium text-slate-500"
              >
                Sort by
              </label>
              <select
                id="tuitions-sort"
                value={filters.sortBy}
                onChange={(e) => onChangeFilter("sortBy", e.target.value)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-800 focus:border-slate-900 focus:outline-none cursor-pointer"
              >
                {(config.sortOptions || []).map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* MOBILE HORIZONTAL FILTER CHIPS + DRAWER TRIGGER */}
          <div className="flex lg:hidden items-center gap-2 overflow-x-auto scrollbar-none">
            <button
              type="button"
              onClick={onOpenMobile}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 cursor-pointer"
            >
              <SlidersHorizontal size={13} aria-hidden="true" />
              <span>Filters</span>
              {activeChips.length > 0 && (
                <span className="rounded-full bg-[#0606cc] px-1.5 text-[10px] font-bold text-white">
                  {activeChips.length}
                </span>
              )}
            </button>

            {(config.teachingModes || []).map((m) => (
              <button
                key={m.value || "all"}
                type="button"
                onClick={() => onChangeFilter("teachingMode", m.value)}
                className={`shrink-0 rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer ${
                  filters.teachingMode === m.value
                    ? "border-slate-950 bg-slate-950 text-white"
                    : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* MOBILE BOTTOM SHEET DRAWER */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div onClick={onCloseMobile} className="fixed inset-0 bg-slate-950/40" />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filter tuition opportunities"
            className="fixed inset-x-0 bottom-0 z-10 flex max-h-[85vh] flex-col rounded-t-2xl border-t border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <h2 className="text-base font-bold text-slate-950">Filter Tuitions</h2>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close filters"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Subject
                </label>
                <select
                  value={filters.subject}
                  onChange={(e) => onChangeFilter("subject", e.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                >
                  <option value="">All subjects</option>
                  {subjects.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Class / Grade
                </label>
                <select
                  value={filters.studentClass}
                  onChange={(e) => onChangeFilter("studentClass", e.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                >
                  <option value="">All classes</option>
                  {classes.map((c) => (
                    <option key={c} value={c}>
                      Class {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Location
                </label>
                <select
                  value={filters.city}
                  onChange={(e) => onChangeFilter("city", e.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                >
                  <option value="">All locations</option>
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Budget
                </label>
                <select
                  value={filters.budgetRange}
                  onChange={(e) => onChangeFilter("budgetRange", e.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                >
                  {(config.budgetRanges || []).map((b) => (
                    <option key={b.value || "all"} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Sort by
                </label>
                <select
                  value={filters.sortBy}
                  onChange={(e) => onChangeFilter("sortBy", e.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                >
                  {(config.sortOptions || []).map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4">
              <button
                type="button"
                onClick={() => {
                  onClearAll();
                  onCloseMobile();
                }}
                className="flex-1 rounded-lg border border-slate-300 bg-white py-3 text-sm font-semibold text-slate-800 cursor-pointer"
              >
                {config.clearAllLabel || "Clear filters"}
              </button>
              <button
                type="button"
                onClick={onCloseMobile}
                className="flex-1 rounded-lg bg-[#0606cc] py-3 text-sm font-semibold text-white cursor-pointer"
              >
                {config.applyLabel || "Show opportunities"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
