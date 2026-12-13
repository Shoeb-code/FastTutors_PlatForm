import { Search, X, ArrowRight } from "lucide-react";
import RequirementPreviewCard from "./RequirementPreviewCard";

export default function RecentTuitionsHero({
  content,
  searchValue,
  onSearchChange,
  onSubmitSearch,
  featuredTuition = null,
  loadingTuition = false,
}) {
  const eyebrow = content?.eyebrow || "TEACHING OPPORTUNITIES";
  const title = content?.title || "Find your next teaching opportunity.";
  const description =
    content?.description ||
    "Explore tuition requirements from learners and parents looking for the right tutor. Find opportunities that match your expertise and availability.";
  const placeholder =
    content?.searchPlaceholder || "Search by subject, class, or location...";
  const buttonLabel = content?.searchButtonLabel || "Search";

  const handleFormSubmit = (e) => {
    e.preventDefault();
    onSubmitSearch?.(e);
  };

  return (
    <section className="border-b border-[#E6E2DA] bg-white pt-10 pb-9 sm:pt-12 sm:pb-11">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Column + Primary Search */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-5 bg-[#B9684D]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B9684D]">
                {eyebrow}
              </span>
            </div>

            <h1 className="mt-3.5 max-w-[19ch] text-3xl font-bold tracking-[-0.028em] text-[#192B3A] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
              {title}
            </h1>

            <p className="mt-3.5 max-w-[54ch] text-sm leading-relaxed text-[#65717C] sm:text-base">
              {description}
            </p>

            {/* Primary Search Bar */}
            <form
              onSubmit={handleFormSubmit}
              role="search"
              aria-label="Search tuition requirements"
              className="mt-6 max-w-xl"
            >
              <div className="flex flex-col gap-2 rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0]/60 p-1.5 shadow-[0_2px_12px_rgba(25,43,58,0.04)] transition-colors focus-within:border-[#192B3A] focus-within:bg-white sm:flex-row sm:items-center">
                <div className="relative flex flex-1 items-center">
                  <Search
                    size={18}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 text-[#65717C]"
                  />
                  <input
                    type="search"
                    value={searchValue}
                    onChange={(e) => onSearchChange?.(e.target.value)}
                    placeholder={placeholder}
                    aria-label={placeholder}
                    className="min-h-[44px] w-full rounded-xl bg-transparent py-2.5 pl-10 pr-10 text-sm text-[#192B3A] placeholder:text-[#65717C]/75 focus:outline-none"
                  />
                  {searchValue && (
                    <button
                      type="button"
                      onClick={() => onSearchChange?.("")}
                      aria-label="Clear search query"
                      className="absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-lg text-[#65717C] transition-colors hover:bg-[#E6E2DA]/50 hover:text-[#192B3A] cursor-pointer"
                    >
                      <X size={16} aria-hidden="true" />
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#192B3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B9684D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#192B3A] cursor-pointer"
                >
                  <span>{buttonLabel}</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>

          {/* Right Image-Led Requirement Preview Card */}
          <div className="lg:col-span-6 xl:col-span-6">
            <RequirementPreviewCard
              tuition={featuredTuition}
              loading={loadingTuition}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
