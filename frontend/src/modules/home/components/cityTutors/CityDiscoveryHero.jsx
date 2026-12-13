import { useMemo, useRef, useState } from "react";
import { ArrowRight, MapPin, Search, X } from "lucide-react";
import { CityMapIllustration } from "./City3DIcons";

export default function CityDiscoveryHero({
  heroCopy,
  cityStats = [],
  previewTutors = [],
  selectedCity,
  onSelectCity,
}) {
  const [query, setQuery] = useState(selectedCity || "");
  const [focused, setFocused] = useState(false);
  const containerRef = useRef(null);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return cityStats;
    return cityStats.filter(
      (item) =>
        item.city.toLowerCase().includes(q) ||
        (item.state && item.state.toLowerCase().includes(q))
    );
  }, [cityStats, query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const match = suggestions[0];
    if (match) {
      setQuery(match.city);
      setFocused(false);
      onSelectCity(match.city);
    } else if (query.trim()) {
      setFocused(false);
      onSelectCity(query.trim());
    }
  };

  const handlePickCity = (cityName) => {
    setQuery(cityName);
    setFocused(false);
    onSelectCity(cityName);
  };

  const handleClear = () => {
    setQuery("");
    setFocused(false);
    if (selectedCity) {
      onSelectCity("");
    }
  };

  return (
    <section
      aria-labelledby="city-hero-heading"
      className="relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC] pt-10 pb-14 md:pt-14 md:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: MESSAGING & LOCATION SEARCH */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wider text-indigo-700 uppercase shadow-2xs">
              <MapPin className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
              <span>{heroCopy?.eyebrow || "FIND TUTORS NEAR YOU"}</span>
            </span>

            <h1
              id="city-hero-heading"
              className="mt-5 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-5xl lg:leading-[1.12]"
            >
              {heroCopy?.title || "Find the Right Tutor in Your City."}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {heroCopy?.description ||
                "Explore experienced tutors across different cities and find the right learning support for your needs."}
            </p>

            {/* City Search Interface */}
            <div ref={containerRef} className="relative mt-7 max-w-xl">
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-2.5 rounded-2xl border border-slate-200 bg-white p-2 shadow-sm sm:flex-row sm:items-center"
              >
                <div className="relative flex flex-1 items-center">
                  <Search
                    className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={query}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setTimeout(() => setFocused(false), 160)}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setFocused(true);
                    }}
                    placeholder={heroCopy?.searchPlaceholder || "Search your city..."}
                    aria-label="Search your city"
                    className="h-11 w-full rounded-xl bg-transparent pr-9 pl-10 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={handleClear}
                      aria-label={heroCopy?.clearLabel || "Clear city search"}
                      className="absolute right-2 flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1E1B4B] px-5 text-sm font-semibold text-white transition-colors hover:bg-indigo-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Explore City</span>
                </button>
              </form>

              {/* Autocomplete dropdown from real available cities */}
              {focused && suggestions.length > 0 && (
                <div
                  role="listbox"
                  aria-label="Available cities"
                  className="absolute right-0 left-0 z-30 mt-2 max-h-64 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-1.5 shadow-lg"
                >
                  {suggestions.map((item) => (
                    <button
                      key={item.city}
                      type="button"
                      onMouseDown={() => handlePickCity(item.city)}
                      className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors hover:bg-slate-50"
                    >
                      <span className="flex items-center gap-2.5">
                        <MapPin className="h-4 w-4 text-indigo-600" aria-hidden="true" />
                        <span className="font-semibold text-slate-900">
                          {item.city}
                        </span>
                        {item.state && (
                          <span className="text-xs text-slate-500">
                            {item.state}
                          </span>
                        )}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700">
                        <span>
                          {item.count} {item.count === 1 ? "tutor" : "tutors"}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Available City Chips */}
            {cityStats.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-500">
                  Available cities:
                </span>
                {cityStats.slice(0, 6).map((item) => {
                  const isActive =
                    selectedCity?.toLowerCase() === item.city.toLowerCase();
                  return (
                    <button
                      key={item.city}
                      type="button"
                      onClick={() => handlePickCity(item.city)}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                        isActive
                          ? "border-[#1E1B4B] bg-[#1E1B4B] text-white"
                          : "border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-700"
                      }`}
                    >
                      {item.city}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT: SAAS MAP ILLUSTRATION + PREVIEW */}
          <div className="lg:col-span-6">
            <CityMapIllustration
              featuredCity={cityStats[0] || null}
              previewTutors={previewTutors}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
