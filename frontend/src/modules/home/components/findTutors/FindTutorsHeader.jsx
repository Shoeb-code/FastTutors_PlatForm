import { Search, MapPin, X } from "lucide-react";

export default function FindTutorsHeader({
  content,
  searchInput,
  onSearchInputChange,
  cityInput,
  onCityInputChange,
  cities = [],
  onSubmitSearch,
}) {
  return (
    <header className="bg-white border-b border-slate-200/80">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pt-8 pb-7 sm:pt-11 sm:pb-8">
        <div className="max-w-xl">
          {content.eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0606cc]">
              {content.eyebrow}
            </p>
          )}
          <h1 className="mt-2 text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.03em] text-slate-950 leading-[1.12]">
            {content.title}
          </h1>
          {content.description && (
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              {content.description}
            </p>
          )}
        </div>

        {/* Single Refined Search Container */}
        <form
          onSubmit={onSubmitSearch}
          role="search"
          aria-label="Search tutors"
          className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center rounded-xl border border-slate-200 bg-white p-1 shadow-[0_2px_10px_rgba(15,23,42,0.04)] focus-within:border-slate-400 transition-colors"
        >
          <div className="flex flex-1 items-center gap-2.5 px-3 py-2">
            <Search size={16} className="shrink-0 text-slate-400" aria-hidden="true" />
            <label htmlFor="compact-tutor-search" className="sr-only">
              Search subject, topic, or city
            </label>
            <input
              id="compact-tutor-search"
              type="text"
              value={searchInput}
              onChange={(e) => onSearchInputChange(e.target.value)}
              placeholder={content.searchPlaceholder}
              className="w-full bg-transparent text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none"
            />
            {searchInput && (
              <button
                type="button"
                onClick={() => onSearchInputChange("")}
                aria-label="Clear search query"
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="hidden sm:block h-6 w-px bg-slate-200" aria-hidden="true" />

          <div className="flex items-center gap-2 px-3 py-2 sm:w-48 border-t sm:border-t-0 border-slate-100">
            <MapPin size={15} className="shrink-0 text-slate-400" aria-hidden="true" />
            <label htmlFor="compact-tutor-city" className="sr-only">
              Location
            </label>
            <select
              id="compact-tutor-city"
              value={cityInput}
              onChange={(e) => onCityInputChange(e.target.value)}
              className="w-full bg-transparent text-sm text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="">{content.cityPlaceholder || "All locations"}</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="mt-1 sm:mt-0 rounded-lg bg-[#0606cc] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#0505a8] transition-colors cursor-pointer shrink-0"
          >
            {content.searchButtonLabel || "Search"}
          </button>
        </form>
      </div>
    </header>
  );
}
