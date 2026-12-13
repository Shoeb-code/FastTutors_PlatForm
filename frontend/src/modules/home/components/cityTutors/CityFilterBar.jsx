import {
  ArrowUpDown,
  BookOpen,
  Globe,
  IndianRupee,
  MapPin,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import {
  LIMIT_OPTIONS,
  PRICE_RANGES,
  SORT_OPTIONS,
  SUBJECT_OPTIONS,
  TEACHING_MODES,
} from "./cityFilterConstants";

export default function CityFilterBar({
  availableCities = [],
  selectedCity,
  onSelectCity,
  searchTerm,
  setSearchTerm,
  selectedSubject,
  setSelectedSubject,
  selectedMode,
  setSelectedMode,
  selectedPriceRange,
  setSelectedPriceRange,
  sortBy,
  setSortBy,
  limit,
  setLimit,
  onResetFilters,
  hasActiveFilters,
}) {
  return (
    <div className="space-y-4">
      {/* Real Available City Filter Pills */}
      {availableCities.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectCity("")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
              !selectedCity
                ? "bg-[#1E1B4B] text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Cities</span>
          </button>

          {availableCities.map((cityItem) => {
            const isSelected =
              selectedCity?.toLowerCase() === cityItem.city.toLowerCase();
            return (
              <button
                key={cityItem.city}
                type="button"
                onClick={() => onSelectCity(cityItem.city)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isSelected
                    ? "bg-[#1E1B4B] text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:bg-slate-50"
                }`}
              >
                <MapPin
                  className={`h-3.5 w-3.5 ${
                    isSelected ? "text-indigo-200" : "text-rose-500"
                  }`}
                  aria-hidden="true"
                />
                <span>{cityItem.city}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Filter Control Bar */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-2xs sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <label htmlFor="city-tutor-search" className="sr-only">
              Search tutors or subjects
            </label>
            <div className="relative flex items-center">
              <Search
                size={16}
                className="pointer-events-none absolute left-3.5 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="city-tutor-search"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search tutor name or subject..."
                className="h-10 w-full rounded-xl border border-slate-200 bg-slate-50/60 pr-9 pl-10 text-xs font-medium text-slate-900 placeholder-slate-400 outline-none transition focus:border-indigo-500 focus:bg-white sm:text-sm"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 text-slate-600 hover:bg-slate-300"
                >
                  <X size={11} />
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="city-select" className="sr-only">
              Filter by city
            </label>
            <div className="relative">
              <MapPin
                size={15}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-rose-500"
                aria-hidden="true"
              />
              <select
                id="city-select"
                value={selectedCity || ""}
                onChange={(e) => onSelectCity(e.target.value)}
                className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/60 pr-8 pl-9 text-xs font-semibold text-slate-800 outline-none transition focus:border-indigo-500 focus:bg-white sm:text-sm"
              >
                <option value="">All Cities</option>
                {availableCities.map((c) => (
                  <option key={c.city} value={c.city}>
                    {c.city}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="subject-select" className="sr-only">
              Filter by subject
            </label>
            <div className="relative">
              <BookOpen
                size={15}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-indigo-600"
                aria-hidden="true"
              />
              <select
                id="subject-select"
                value={selectedSubject || ""}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/60 pr-8 pl-9 text-xs font-semibold text-slate-800 outline-none transition focus:border-indigo-500 focus:bg-white sm:text-sm"
              >
                {SUBJECT_OPTIONS.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="price-select" className="sr-only">
              Filter by fee range
            </label>
            <div className="relative">
              <IndianRupee
                size={15}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
              <select
                id="price-select"
                value={selectedPriceRange || ""}
                onChange={(e) => setSelectedPriceRange(e.target.value)}
                className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/60 pr-8 pl-9 text-xs font-semibold text-slate-800 outline-none transition focus:border-indigo-500 focus:bg-white sm:text-sm"
              >
                {PRICE_RANGES.map((pr) => (
                  <option key={pr.id} value={pr.id}>
                    {pr.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="sort-select" className="sr-only">
              Sort tutors
            </label>
            <div className="relative">
              <ArrowUpDown
                size={15}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-slate-500"
                aria-hidden="true"
              />
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-10 w-full appearance-none rounded-xl border border-slate-200 bg-slate-50/60 pr-8 pl-9 text-xs font-semibold text-slate-800 outline-none transition focus:border-indigo-500 focus:bg-white sm:text-sm"
              >
                {SORT_OPTIONS.map((sort) => (
                  <option key={sort.id} value={sort.id}>
                    {sort.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
              Mode:
            </span>
            <div className="flex flex-wrap rounded-xl border border-slate-200 bg-slate-50/80 p-0.5">
              {TEACHING_MODES.map((mode) => {
                const isSelected =
                  (!selectedMode && mode.id === "") || selectedMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setSelectedMode(mode.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                      isSelected
                        ? "bg-white text-indigo-700 shadow-2xs ring-1 ring-slate-200/70"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                Show:
              </span>
              <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-0.5">
                {LIMIT_OPTIONS.map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setLimit(num)}
                    className={`min-w-[28px] rounded-lg px-1.5 py-1 text-xs font-bold transition-colors ${
                      limit === num
                        ? "bg-[#1E1B4B] text-white"
                        : "text-slate-600 hover:bg-slate-200/60 hover:text-slate-900"
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                <RotateCcw size={12} aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
