import { BookOpen, MapPin, Monitor, RotateCcw, X } from "lucide-react";

export default function SubjectFilterBar({
  cityFilter,
  modeFilter,
  classFilter,
  cities = [],
  classes = [],
  onCityChange,
  onModeChange,
  onClassChange,
  onReset,
  resetLabel = "Reset filters",
  filteredCount = 0,
}) {
  const hasActiveFilters = Boolean(cityFilter || modeFilter || classFilter);

  const activeChips = [
    cityFilter
      ? {
          key: "city",
          label: `City: ${cityFilter}`,
          clear: () => onCityChange(""),
        }
      : null,
    modeFilter
      ? {
          key: "mode",
          label: `Mode: ${modeFilter.charAt(0).toUpperCase() + modeFilter.slice(1)}`,
          clear: () => onModeChange(""),
        }
      : null,
    classFilter
      ? {
          key: "class",
          label: `Class: ${classFilter}`,
          clear: () => onClassChange(""),
        }
      : null,
  ].filter(Boolean);

  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:flex lg:flex-wrap lg:items-center">
          <div className="relative">
            <label htmlFor="subject-filter-city" className="sr-only">
              Filter by city
            </label>
            <MapPin className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <select
              id="subject-filter-city"
              value={cityFilter}
              onChange={(e) => onCityChange(e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-8 pl-9 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 focus:border-indigo-500 focus:bg-white focus:outline-none sm:min-w-[165px]"
            >
              <option value="">All Cities</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div className="relative">
            <label htmlFor="subject-filter-mode" className="sr-only">
              Filter by teaching mode
            </label>
            <Monitor className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <select
              id="subject-filter-mode"
              value={modeFilter}
              onChange={(e) => onModeChange(e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-8 pl-9 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 focus:border-indigo-500 focus:bg-white focus:outline-none sm:min-w-[165px]"
            >
              <option value="">All Modes</option>
              <option value="online">Online</option>
              <option value="offline">Offline</option>
              <option value="both">Online &amp; Offline</option>
            </select>
          </div>

          <div className="relative">
            <label htmlFor="subject-filter-class" className="sr-only">
              Filter by class
            </label>
            <BookOpen className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <select
              id="subject-filter-class"
              value={classFilter}
              onChange={(e) => onClassChange(e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pr-8 pl-9 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 focus:border-indigo-500 focus:bg-white focus:outline-none sm:min-w-[165px]"
            >
              <option value="">All Classes</option>
              {classes.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3 lg:border-t-0 lg:pt-0">
          <span className="text-sm font-medium text-slate-500">
            <strong className="font-semibold text-slate-900">
              {filteredCount}
            </strong>{" "}
            {filteredCount === 1 ? "opportunity" : "opportunities"} on this page
          </span>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{resetLabel}</span>
            </button>
          )}
        </div>
      </div>

      {activeChips.length > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={chip.clear}
              className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50/70 px-3 py-1 text-xs font-medium text-indigo-800 transition-colors hover:bg-indigo-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
            >
              <span>{chip.label}</span>
              <X className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
