import { useState, useRef, useEffect } from "react";
import { SlidersHorizontal, ChevronDown, X } from "lucide-react";

export default function HorizontalFilterBar({
  config,
  activeQuery,
  cities = [],
  activeChips = [],
  onUpdateParams,
  onClearAll,
  mobileOpen,
  onOpenMobile,
  onCloseMobile,
  draftFilters,
  onDraftChange,
}) {
  const [priceOpen, setPriceOpen] = useState(false);
  const priceRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (priceRef.current && !priceRef.current.contains(e.target)) {
        setPriceOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setPriceOpen(false);
        onCloseMobile();
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, [onCloseMobile]);

  const hasPriceFilter = Boolean(activeQuery.minPrice || activeQuery.maxPrice);
  const priceLabel = hasPriceFilter
    ? `₹${activeQuery.minPrice || 0}–${activeQuery.maxPrice ? `₹${activeQuery.maxPrice}` : "Any"}`
    : "Hourly rate";

  return (
    <>
      <div className="border-b border-slate-200/80 bg-slate-50/60">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 py-3">
          {/* DESKTOP HORIZONTAL FILTER BAR */}
          <div className="hidden lg:flex items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {/* Subject Select Pill */}
              <div className="relative">
                <label htmlFor="hbar-subject" className="sr-only">
                  Subject
                </label>
                <select
                  id="hbar-subject"
                  value={activeQuery.subject}
                  onChange={(e) =>
                    onUpdateParams({ subject: e.target.value, page: 1 })
                  }
                  className={`appearance-none rounded-lg border px-3.5 py-2 pr-8 text-xs font-medium transition-colors cursor-pointer focus:outline-none focus:border-slate-900 ${
                    activeQuery.subject
                      ? "border-slate-950 bg-slate-950 text-white"
                      : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                  }`}
                >
                  <option value="" className="text-slate-900 bg-white">
                    Subject: All
                  </option>
                  {(config.subjects || []).map((subj) => (
                    <option key={subj} value={subj} className="text-slate-900 bg-white">
                      {subj}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={13}
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 ${
                    activeQuery.subject ? "text-white" : "text-slate-400"
                  }`}
                />
              </div>

              {/* Teaching Mode Select Pill */}
              <div className="relative">
                <label htmlFor="hbar-mode" className="sr-only">
                  Teaching Mode
                </label>
                <select
                  id="hbar-mode"
                  value={activeQuery.teachingMode}
                  onChange={(e) =>
                    onUpdateParams({ teachingMode: e.target.value, page: 1 })
                  }
                  className={`appearance-none rounded-lg border px-3.5 py-2 pr-8 text-xs font-medium transition-colors cursor-pointer focus:outline-none focus:border-slate-900 ${
                    activeQuery.teachingMode
                      ? "border-slate-950 bg-slate-950 text-white"
                      : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                  }`}
                >
                  {(config.teachingModes || []).map((mode) => (
                    <option
                      key={mode.value || "all"}
                      value={mode.value}
                      className="text-slate-900 bg-white"
                    >
                      {mode.value ? mode.label : "Mode: Any"}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={13}
                  aria-hidden="true"
                  className={`pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 ${
                    activeQuery.teachingMode ? "text-white" : "text-slate-400"
                  }`}
                />
              </div>

              {/* Price Popover */}
              <div className="relative" ref={priceRef}>
                <button
                  type="button"
                  aria-expanded={priceOpen}
                  onClick={() => setPriceOpen(!priceOpen)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    hasPriceFilter
                      ? "border-slate-950 bg-slate-950 text-white"
                      : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                  }`}
                >
                  <span>{priceLabel}</span>
                  <ChevronDown size={13} aria-hidden="true" />
                </button>

                {priceOpen && (
                  <div className="absolute left-0 top-full mt-2 w-64 rounded-xl border border-slate-200 bg-white p-4 shadow-xl z-30">
                    <p className="text-xs font-semibold text-slate-900">
                      Hourly rate range (₹)
                    </p>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        min="0"
                        placeholder="Min ₹"
                        aria-label="Minimum hourly rate"
                        value={draftFilters.minPrice}
                        onChange={(e) =>
                          onDraftChange({ ...draftFilters, minPrice: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#0606cc] focus:outline-none"
                      />
                      <input
                        type="number"
                        min="0"
                        placeholder="Max ₹"
                        aria-label="Maximum hourly rate"
                        value={draftFilters.maxPrice}
                        onChange={(e) =>
                          onDraftChange({ ...draftFilters, maxPrice: e.target.value })
                        }
                        className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#0606cc] focus:outline-none"
                      />
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onDraftChange({ ...draftFilters, minPrice: "", maxPrice: "" });
                          onUpdateParams({ minPrice: "", maxPrice: "", page: 1 });
                          setPriceOpen(false);
                        }}
                        className="text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
                      >
                        Reset
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onUpdateParams({
                            minPrice: draftFilters.minPrice,
                            maxPrice: draftFilters.maxPrice,
                            page: 1,
                          });
                          setPriceOpen(false);
                        }}
                        className="rounded-lg bg-slate-950 px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0606cc] cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                )}
              </div>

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
                htmlFor="hbar-sort"
                className="text-xs font-medium text-slate-500"
              >
                Sort by
              </label>
              <select
                id="hbar-sort"
                value={activeQuery.sortBy}
                onChange={(e) =>
                  onUpdateParams({ sortBy: e.target.value, page: 1 })
                }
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

          {/* MOBILE: HORIZONTAL SCROLLABLE FILTER CHIPS + DRAWER TRIGGER */}
          <div className="flex lg:hidden items-center gap-2 overflow-x-auto scrollbar-none">
            <button
              type="button"
              onClick={onOpenMobile}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 cursor-pointer"
            >
              <SlidersHorizontal size={13} aria-hidden="true" />
              <span>Filters</span>
              {activeChips.length > 0 && (
                <span className="rounded-full bg-[#0606cc] px-1.5 py-0.2 text-[10px] font-bold text-white">
                  {activeChips.length}
                </span>
              )}
            </button>

            {(config.teachingModes || []).map((mode) => {
              const selected = activeQuery.teachingMode === mode.value;
              return (
                <button
                  key={mode.value || "all"}
                  type="button"
                  onClick={() =>
                    onUpdateParams({ teachingMode: mode.value, page: 1 })
                  }
                  className={`shrink-0 rounded-lg border px-3 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    selected
                      ? "border-slate-950 bg-slate-950 text-white"
                      : "border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  {mode.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* MOBILE BOTTOM SHEET FILTER DRAWER */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div onClick={onCloseMobile} className="fixed inset-0 bg-slate-950/40" />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filter tutors"
            className="fixed inset-x-0 bottom-0 z-10 flex max-h-[85vh] flex-col rounded-t-2xl border-t border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <h2 className="text-base font-bold text-slate-950">Filters</h2>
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
                <label
                  htmlFor="mob-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
                >
                  Subject
                </label>
                <select
                  id="mob-subject"
                  value={draftFilters.subject}
                  onChange={(e) =>
                    onDraftChange({ ...draftFilters, subject: e.target.value })
                  }
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                >
                  <option value="">All subjects</option>
                  {(config.subjects || []).map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="mob-city"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
                >
                  Location
                </label>
                <select
                  id="mob-city"
                  value={draftFilters.city}
                  onChange={(e) =>
                    onDraftChange({ ...draftFilters, city: e.target.value })
                  }
                  className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900"
                >
                  <option value="">Anywhere</option>
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Teaching Mode
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  {(config.teachingModes || []).map((m) => (
                    <button
                      key={m.value || "all"}
                      type="button"
                      onClick={() =>
                        onDraftChange({ ...draftFilters, teachingMode: m.value })
                      }
                      className={`rounded-lg border px-3 py-2 text-xs font-medium cursor-pointer ${
                        draftFilters.teachingMode === m.value
                          ? "border-slate-950 bg-slate-950 text-white"
                          : "border-slate-200 bg-white text-slate-700"
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Hourly rate (₹)
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2.5">
                  <input
                    type="number"
                    min="0"
                    placeholder="Min ₹"
                    value={draftFilters.minPrice}
                    onChange={(e) =>
                      onDraftChange({ ...draftFilters, minPrice: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900"
                  />
                  <input
                    type="number"
                    min="0"
                    placeholder="Max ₹"
                    value={draftFilters.maxPrice}
                    onChange={(e) =>
                      onDraftChange({ ...draftFilters, maxPrice: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="mob-sort"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
                >
                  Sort by
                </label>
                <select
                  id="mob-sort"
                  value={draftFilters.sortBy}
                  onChange={(e) =>
                    onDraftChange({ ...draftFilters, sortBy: e.target.value })
                  }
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
                onClick={() => {
                  onUpdateParams({
                    subject: draftFilters.subject,
                    city: draftFilters.city,
                    teachingMode: draftFilters.teachingMode,
                    minPrice: draftFilters.minPrice,
                    maxPrice: draftFilters.maxPrice,
                    sortBy: draftFilters.sortBy,
                    page: 1,
                  });
                  onCloseMobile();
                }}
                className="flex-1 rounded-lg bg-[#0606cc] py-3 text-sm font-semibold text-white cursor-pointer"
              >
                {config.applyLabel || "Show tutors"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
