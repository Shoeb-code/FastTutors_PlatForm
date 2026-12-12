import { Search, X, MapPin, BookOpen, CalendarDays, Laptop } from "lucide-react";

export default function RecentTuitionsHero({
  content,
  searchValue,
  onSearchChange,
  onSubmitSearch,
}) {
  if (!content) return null;

  return (
    <header className="relative overflow-hidden bg-white border-b border-slate-200/80">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_85%_70%_at_50%_0%,#000_60%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8 pt-9 pb-10 sm:pt-12 sm:pb-12">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          {/* LEFT: MESSAGING & PROMINENT SEARCH */}
          <div className="lg:col-span-7">
            {content.eyebrow && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0606cc]">
                {content.eyebrow}
              </p>
            )}

            <h1 className="mt-2.5 text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.03em] text-slate-950 leading-[1.1]">
              {content.title}
            </h1>

            {content.description && (
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600 max-w-2xl">
                {content.description}
              </p>
            )}

            {/* Prominent Search Bar */}
            <form
              onSubmit={onSubmitSearch}
              role="search"
              aria-label="Search recent tuition opportunities"
              className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-xl border border-slate-200 bg-white p-1.5 shadow-[0_4px_18px_-4px_rgba(15,23,42,0.06)] focus-within:border-[#0606cc]/50 transition-colors max-w-2xl"
            >
              <div className="flex flex-1 items-center gap-2.5 px-3 py-2">
                <Search size={17} className="shrink-0 text-slate-400" aria-hidden="true" />
                <label htmlFor="recent-tuitions-search" className="sr-only">
                  Search tuition opportunities by subject, class, or location
                </label>
                <input
                  id="recent-tuitions-search"
                  type="text"
                  value={searchValue}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={content.searchPlaceholder}
                  className="w-full bg-transparent text-sm text-slate-950 placeholder:text-slate-400 focus:outline-none"
                />
                {searchValue && (
                  <button
                    type="button"
                    onClick={() => onSearchChange("")}
                    aria-label="Clear search"
                    className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <button
                type="submit"
                className="rounded-lg bg-[#0606cc] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#0505a8] transition-colors cursor-pointer shrink-0"
              >
                {content.searchButtonLabel || "Search"}
              </button>
            </form>
          </div>

          {/* RIGHT: LAYERED 3D TUITION REQUIREMENT PREVIEW COMPOSITION */}
          <div className="hidden lg:block lg:col-span-5 [perspective:1200px]">
            <div className="relative mx-auto max-w-[440px] rounded-2xl border border-slate-200/90 bg-slate-50/75 p-4 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.09)] transition-transform duration-300 hover:[transform:rotateY(-2deg)_rotateX(1deg)]">
              {/* Top floating subject badge */}
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200/80 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0606cc] shadow-2xs">
                  <BookOpen size={12} aria-hidden="true" />
                  <span>Subject Match</span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 shadow-2xs">
                  <Laptop size={12} aria-hidden="true" />
                  <span>Online / Home</span>
                </span>
              </div>

              {/* Layered Requirement Preview UI */}
              <div className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-xs">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Illustrative Enquiry Card
                    </p>
                    <p className="mt-1 text-sm font-bold text-slate-950">
                      Subject &amp; Class Requirement
                    </p>
                  </div>
                  <span className="rounded-md bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                    Active
                  </span>
                </div>

                <div className="mt-3.5 grid grid-cols-2 gap-2.5 text-xs text-slate-600 border-t border-slate-100 pt-3">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={12} className="text-rose-400" aria-hidden="true" />
                    City &amp; Area
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={12} className="text-indigo-500" aria-hidden="true" />
                    Weekly Schedule
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
