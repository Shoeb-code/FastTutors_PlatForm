import { X } from "lucide-react";

function FilterControls({
  config,
  cities,
  draftFilters,
  onChange,
}) {
  return (
    <div className="space-y-6">
      {/* Subject */}
      <div>
        <label
          htmlFor="filter-subject-select"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
        >
          Subject
        </label>
        <select
          id="filter-subject-select"
          value={draftFilters.subject}
          onChange={(e) => onChange({ ...draftFilters, subject: e.target.value })}
          className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#0606cc] focus:outline-none"
        >
          <option value="">All subjects</option>
          {(config.subjects || []).map((subj) => (
            <option key={subj} value={subj}>
              {subj}
            </option>
          ))}
        </select>
      </div>

      {/* Location / City */}
      <div>
        <label
          htmlFor="filter-city-select"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
        >
          Location
        </label>
        <select
          id="filter-city-select"
          value={draftFilters.city}
          onChange={(e) => onChange({ ...draftFilters, city: e.target.value })}
          className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#0606cc] focus:outline-none"
        >
          <option value="">All cities</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Teaching Mode */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Teaching Mode
        </p>
        <div className="mt-2.5 space-y-2">
          {(config.teachingModes || []).map((mode) => {
            const checked = draftFilters.teachingMode === mode.value;
            return (
              <label
                key={mode.value || "all"}
                className="flex items-center gap-2.5 text-sm text-slate-700 cursor-pointer select-none"
              >
                <input
                  type="radio"
                  name="teachingMode"
                  checked={checked}
                  onChange={() =>
                    onChange({ ...draftFilters, teachingMode: mode.value })
                  }
                  className="h-4 w-4 accent-[#0606cc] cursor-pointer"
                />
                <span className={checked ? "font-semibold text-slate-950" : ""}>
                  {mode.label}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Hourly Rate Range */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Hourly Rate (₹)
        </p>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          <div>
            <label htmlFor="filter-min-price" className="sr-only">
              Minimum hourly rate
            </label>
            <input
              id="filter-min-price"
              type="number"
              min="0"
              placeholder="Min ₹"
              value={draftFilters.minPrice}
              onChange={(e) =>
                onChange({ ...draftFilters, minPrice: e.target.value })
              }
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0606cc] focus:outline-none"
            />
          </div>
          <div>
            <label htmlFor="filter-max-price" className="sr-only">
              Maximum hourly rate
            </label>
            <input
              id="filter-max-price"
              type="number"
              min="0"
              placeholder="Max ₹"
              value={draftFilters.maxPrice}
              onChange={(e) =>
                onChange({ ...draftFilters, maxPrice: e.target.value })
              }
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#0606cc] focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FindTutorsSidebar({
  config,
  cities = [],
  filters,
  onApplyFilters,
  onClearFilters,
  mobileOpen,
  onCloseMobile,
  draftFilters,
  onDraftChange,
}) {
  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <aside
        aria-label="Tutor filters"
        className="hidden lg:block w-72 shrink-0"
      >
        <div className="sticky top-22 rounded-xl border border-slate-200/90 bg-white p-5">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h2 className="text-sm font-bold text-slate-950">
              {config.title || "Filters"}
            </h2>
            <button
              type="button"
              onClick={onClearFilters}
              className="text-xs font-semibold text-[#0606cc] hover:underline cursor-pointer"
            >
              {config.clearAllLabel || "Clear all"}
            </button>
          </div>

          <div className="mt-5">
            <FilterControls
              config={config}
              cities={cities}
              draftFilters={filters}
              onChange={onApplyFilters}
            />
          </div>
        </div>
      </aside>

      {/* MOBILE BOTTOM SHEET DRAWER */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-950/40"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filter tutors"
            className="fixed inset-x-0 bottom-0 z-10 flex max-h-[85vh] flex-col rounded-t-2xl border-t border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <h2 className="text-base font-bold text-slate-950">
                {config.title || "Filters"}
              </h2>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close filters"
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <FilterControls
                config={config}
                cities={cities}
                draftFilters={draftFilters}
                onChange={onDraftChange}
              />
            </div>

            <div className="flex items-center gap-3 border-t border-slate-200 bg-slate-50/70 px-5 py-4">
              <button
                type="button"
                onClick={() => {
                  onClearFilters();
                  onCloseMobile();
                }}
                className="flex-1 rounded-lg border border-slate-300 bg-white py-2.5 text-sm font-semibold text-slate-800 cursor-pointer"
              >
                {config.clearAllLabel || "Clear all"}
              </button>
              <button
                type="button"
                onClick={() => {
                  onApplyFilters(draftFilters);
                  onCloseMobile();
                }}
                className="flex-1 rounded-lg bg-[#0606cc] py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                {config.applyLabel || "Apply filters"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
