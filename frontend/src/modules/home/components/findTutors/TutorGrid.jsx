import { SearchX, AlertCircle, RotateCcw } from "lucide-react";
import TutorCard from "./TutorCard";

/**
 * Static 4-column card skeletons matching reference card height (zero pulsing/shimmer)
 */
export function TutorListSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col justify-between rounded-[20px] border border-slate-200/85 bg-white p-5 min-h-[260px]"
        >
          <div>
            <div className="flex items-start justify-between gap-2.5">
              <div className="flex items-center gap-3 flex-1">
                <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-[14px] bg-slate-200/70 shrink-0" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-28 rounded bg-slate-200/70" />
                  <div className="h-3 w-20 rounded bg-slate-100" />
                </div>
              </div>
              <div className="h-6 w-14 rounded-lg bg-slate-100 shrink-0" />
            </div>
            <div className="mt-5 h-3.5 w-3/4 rounded bg-slate-100" />
            <div className="mt-4 flex gap-2">
              <div className="h-6 w-20 rounded-lg bg-slate-100" />
              <div className="h-6 w-16 rounded-lg bg-slate-100" />
            </div>
          </div>
          <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-end justify-between">
            <div className="space-y-1.5">
              <div className="h-2.5 w-8 rounded bg-slate-100" />
              <div className="h-5 w-16 rounded bg-slate-200/70" />
            </div>
            <div className="h-9 w-28 rounded-xl bg-slate-200/70" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function TutorGrid({
  tutors = [],
  loading = false,
  error = null,
  statesConfig = {},
  returnSearch = "",
  onResetFilters,
  onRetry,
}) {
  if (loading) {
    return <TutorListSkeleton count={8} />;
  }

  if (error) {
    return (
      <div
        role="alert"
        className="flex min-h-[260px] flex-col items-center justify-center rounded-[20px] border border-rose-200 bg-white p-8 text-center"
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
          <AlertCircle size={20} aria-hidden="true" />
        </div>
        <h3 className="mt-3.5 text-base font-bold text-slate-950">
          {statesConfig.errorTitle || "Unable to load tutors"}
        </h3>
        <p className="mt-1 max-w-sm text-sm text-slate-600">
          {statesConfig.errorDescription ||
            "We ran into a temporary issue connecting to the directory. Please try again."}
        </p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#0f172a] px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-600 transition-colors cursor-pointer"
          >
            <RotateCcw size={13} aria-hidden="true" />
            <span>{statesConfig.errorCta || "Retry"}</span>
          </button>
        )}
      </div>
    );
  }

  if (!tutors.length) {
    return (
      <div className="flex min-h-[260px] flex-col items-center justify-center rounded-[20px] border border-slate-200/85 bg-white p-8 text-center">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
          <SearchX size={20} aria-hidden="true" />
        </div>
        <h3 className="mt-3.5 text-base font-bold text-slate-950">
          {statesConfig.emptyTitle || "No tutors found"}
        </h3>
        <p className="mt-1 max-w-sm text-sm text-slate-600">
          {statesConfig.emptyDescription ||
            "Try adjusting your search or removing a few filters."}
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#0f172a] px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-600 transition-colors cursor-pointer"
          >
            <span>{statesConfig.emptyCta || "Clear filters"}</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      id="tutors-section"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
    >
      {tutors.map((tutor, idx) => (
        <TutorCard
          key={tutor._id || tutor.id || `tutor-${idx}`}
          tutor={tutor}
          returnSearch={returnSearch}
        />
      ))}
    </div>
  );
}
