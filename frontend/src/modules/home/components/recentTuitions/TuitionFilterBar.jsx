import { useEffect } from "react";
import { SlidersHorizontal, X, ChevronDown, RotateCcw, ArrowUpDown } from "lucide-react";

const DEFAULT_MODES = [
  { value: "", label: "All modes" },
  { value: "online", label: "Online" },
  { value: "offline", label: "Offline / Home" },
  { value: "both", label: "Online & Offline" },
];

const DEFAULT_BUDGETS = [
  { value: "", label: "Any budget" },
  { value: "0-3000", label: "Up to ₹3,000/mo" },
  { value: "3000-6000", label: "₹3,000 – ₹6,000/mo" },
  { value: "6000+", label: "₹6,000+/mo" },
];

const DEFAULT_SORTS = [
  { value: "newest", label: "Newest first" },
  { value: "budget_high", label: "Highest budget" },
  { value: "budget_low", label: "Lowest budget" },
];

function SelectField({ label, value, onChange, children, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`h-10 w-full appearance-none rounded-xl border bg-white pl-3.5 pr-8 text-xs font-medium transition-colors focus:border-[#192B3A] focus:outline-none cursor-pointer ${
          value
            ? "border-[#192B3A] bg-[#F7F5F0]/70 text-[#192B3A]"
            : "border-[#E6E2DA] text-[#192B3A] hover:border-[#65717C]/50"
        }`}
      >
        {children}
      </select>
      <ChevronDown
        size={14}
        aria-hidden="true"
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#65717C]"
      />
    </div>
  );
}

export default function TuitionFilterBar({
  config = {},
  subjects = [],
  classes = [],
  cities = [],
  filters = {},
  onChangeFilter,
  onClearAll,
  activeChips = [],
  mobileOpen = false,
  onOpenMobile,
  onCloseMobile,
}) {
  const modeOptions =
    Array.isArray(config.teachingModes) && config.teachingModes.length > 0
      ? config.teachingModes
      : DEFAULT_MODES;
  const budgetOptions =
    Array.isArray(config.budgetRanges) && config.budgetRanges.length > 0
      ? config.budgetRanges
      : DEFAULT_BUDGETS;
  const sortOptions =
    Array.isArray(config.sortOptions) && config.sortOptions.length > 0
      ? config.sortOptions
      : DEFAULT_SORTS;

  const activeFilterCount = activeChips.filter((c) => c.key !== "search").length;

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onCloseMobile?.();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen, onCloseMobile]);

  return (
    <>
      <div className="border-b border-[#E6E2DA] bg-[#F7F5F0]/55">
        <div className="mx-auto max-w-[1380px] px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Desktop Horizontal Filter Toolbar */}
          <div className="hidden lg:flex lg:items-center lg:justify-between lg:gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-1.5 pr-1 text-xs font-semibold uppercase tracking-wider text-[#65717C]">
                <SlidersHorizontal size={14} aria-hidden="true" className="text-[#B9684D]" />
                <span>Filter</span>
              </div>

              <SelectField
                label="Filter by subject"
                value={filters.subject || ""}
                onChange={(val) => onChangeFilter("subject", val)}
                className="min-w-[150px]"
              >
                <option value="">All subjects</option>
                {subjects.map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
              </SelectField>

              <SelectField
                label="Filter by class or grade"
                value={filters.studentClass || ""}
                onChange={(val) => onChangeFilter("studentClass", val)}
                className="min-w-[140px]"
              >
                <option value="">All classes</option>
                {classes.map((c) => (
                  <option key={c} value={c}>
                    Class {c}
                  </option>
                ))}
              </SelectField>

              <SelectField
                label="Filter by city or location"
                value={filters.city || ""}
                onChange={(val) => onChangeFilter("city", val)}
                className="min-w-[150px]"
              >
                <option value="">All locations</option>
                {cities.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </SelectField>

              <SelectField
                label="Filter by teaching mode"
                value={filters.teachingMode || ""}
                onChange={(val) => onChangeFilter("teachingMode", val)}
                className="min-w-[140px]"
              >
                {modeOptions.map((m) => (
                  <option key={m.value || "all"} value={m.value}>
                    {m.label}
                  </option>
                ))}
              </SelectField>

              <SelectField
                label="Filter by monthly budget"
                value={filters.budgetRange || ""}
                onChange={(val) => onChangeFilter("budgetRange", val)}
                className="min-w-[165px]"
              >
                {budgetOptions.map((b) => (
                  <option key={b.value || "all"} value={b.value}>
                    {b.label}
                  </option>
                ))}
              </SelectField>

              {activeChips.length > 0 && (
                <button
                  type="button"
                  onClick={onClearAll}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold text-[#B9684D] transition-colors hover:bg-white hover:text-[#192B3A] cursor-pointer"
                >
                  <RotateCcw size={13} aria-hidden="true" />
                  <span>{config.clearAllLabel || "Clear all"}</span>
                </button>
              )}
            </div>

            {/* Sort Control */}
            <div className="flex shrink-0 items-center gap-2">
              <span className="flex items-center gap-1 text-xs font-medium text-[#65717C]">
                <ArrowUpDown size={13} aria-hidden="true" />
                Sort:
              </span>
              <SelectField
                label="Sort tuition requirements"
                value={filters.sortBy || "newest"}
                onChange={(val) => onChangeFilter("sortBy", val)}
                className="min-w-[155px]"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </SelectField>
            </div>
          </div>

          {/* Mobile & Tablet Filter Action Row */}
          <div className="flex items-center justify-between gap-2.5 lg:hidden">
            <button
              type="button"
              onClick={onOpenMobile}
              aria-label="Open tuition filters"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#E6E2DA] bg-white px-4 py-2 text-xs font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A] cursor-pointer"
            >
              <SlidersHorizontal size={15} aria-hidden="true" className="text-[#B9684D]" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#B9684D] px-1.5 text-[11px] font-bold text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <div className="flex items-center gap-2 min-w-0">
              <div className="relative min-w-[148px]">
                <select
                  aria-label="Sort tuition requirements"
                  value={filters.sortBy || "newest"}
                  onChange={(e) => onChangeFilter("sortBy", e.target.value)}
                  className="min-h-[44px] w-full appearance-none rounded-xl border border-[#E6E2DA] bg-white pl-3.5 pr-8 text-xs font-medium text-[#192B3A] focus:border-[#192B3A] focus:outline-none"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={14}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#65717C]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer / Bottom Sheet */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#192B3A]/45 backdrop-blur-[2px] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter tuition opportunities"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseMobile?.();
          }}
        >
          <div className="flex max-h-[86vh] w-full flex-col overflow-hidden rounded-t-2xl border-t border-[#E6E2DA] bg-white shadow-2xl">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[#E6E2DA] px-5 py-4">
              <div className="flex items-center gap-2">
                <SlidersHorizontal size={16} aria-hidden="true" className="text-[#B9684D]" />
                <h2 className="text-base font-bold text-[#192B3A]">Filter Opportunities</h2>
              </div>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close filters"
                className="flex h-11 w-11 items-center justify-center rounded-xl text-[#65717C] transition-colors hover:bg-[#F7F5F0] hover:text-[#192B3A] cursor-pointer"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* Drawer Controls */}
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-[#65717C]">
                  Teaching Mode
                </span>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {modeOptions.map((m) => {
                    const selected = (filters.teachingMode || "") === m.value;
                    return (
                      <button
                        key={m.value || "all"}
                        type="button"
                        onClick={() => onChangeFilter("teachingMode", m.value)}
                        className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          selected
                            ? "border-[#192B3A] bg-[#192B3A] text-white"
                            : "border-[#E6E2DA] bg-white text-[#192B3A] hover:bg-[#F7F5F0]"
                        }`}
                      >
                        {m.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="mobile-filter-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#65717C]"
                >
                  Subject
                </label>
                <select
                  id="mobile-filter-subject"
                  value={filters.subject || ""}
                  onChange={(e) => onChangeFilter("subject", e.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-xl border border-[#E6E2DA] bg-white px-3.5 py-2.5 text-sm text-[#192B3A] focus:border-[#192B3A] focus:outline-none"
                >
                  <option value="">All subjects</option>
                  {subjects.map((subj) => (
                    <option key={subj} value={subj}>
                      {subj}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="mobile-filter-class"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#65717C]"
                >
                  Class / Grade
                </label>
                <select
                  id="mobile-filter-class"
                  value={filters.studentClass || ""}
                  onChange={(e) => onChangeFilter("studentClass", e.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-xl border border-[#E6E2DA] bg-white px-3.5 py-2.5 text-sm text-[#192B3A] focus:border-[#192B3A] focus:outline-none"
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
                <label
                  htmlFor="mobile-filter-city"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#65717C]"
                >
                  City / Location
                </label>
                <select
                  id="mobile-filter-city"
                  value={filters.city || ""}
                  onChange={(e) => onChangeFilter("city", e.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-xl border border-[#E6E2DA] bg-white px-3.5 py-2.5 text-sm text-[#192B3A] focus:border-[#192B3A] focus:outline-none"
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
                <label
                  htmlFor="mobile-filter-budget"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#65717C]"
                >
                  Budget Range
                </label>
                <select
                  id="mobile-filter-budget"
                  value={filters.budgetRange || ""}
                  onChange={(e) => onChangeFilter("budgetRange", e.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-xl border border-[#E6E2DA] bg-white px-3.5 py-2.5 text-sm text-[#192B3A] focus:border-[#192B3A] focus:outline-none"
                >
                  {budgetOptions.map((b) => (
                    <option key={b.value || "all"} value={b.value}>
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="mobile-filter-sort"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#65717C]"
                >
                  Sort by
                </label>
                <select
                  id="mobile-filter-sort"
                  value={filters.sortBy || "newest"}
                  onChange={(e) => onChangeFilter("sortBy", e.target.value)}
                  className="mt-2 min-h-[44px] w-full rounded-xl border border-[#E6E2DA] bg-white px-3.5 py-2.5 text-sm text-[#192B3A] focus:border-[#192B3A] focus:outline-none"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="flex items-center gap-3 border-t border-[#E6E2DA] bg-[#F7F5F0] px-5 py-4">
              <button
                type="button"
                onClick={() => {
                  onClearAll?.();
                  onCloseMobile?.();
                }}
                className="min-h-[44px] flex-1 rounded-xl border border-[#E6E2DA] bg-white py-2.5 text-sm font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A] cursor-pointer"
              >
                {config.clearAllLabel || "Clear filters"}
              </button>
              <button
                type="button"
                onClick={onCloseMobile}
                className="min-h-[44px] flex-1 rounded-xl bg-[#192B3A] py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B9684D] cursor-pointer"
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
