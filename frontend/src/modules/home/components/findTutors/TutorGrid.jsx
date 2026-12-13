import { SearchX, AlertCircle, RotateCcw } from "lucide-react";
import TutorCard from "./TutorCard";

/**
 * Static 3-column card skeletons matching enlarged card layout (zero pulsing/shimmer)
 */
export function TutorListSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex min-h-[340px] flex-col justify-between rounded-[20px] border border-slate-200/85 bg-white p-6"
        >
          <div>
            <div className="flex items-center gap-4">
              <div className="h-[76px] w-[76px] shrink-0 rounded-[18px] bg-slate-200/75 md:h-20 md:w-20 xl:h-24 xl:w-24" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-32 rounded bg-slate-200/80" />
                <div className="h-3.5 w-24 rounded bg-slate-100" />
              </div>
            </div>
            <div className="mt-4 space-y-2">
              <div className="h-3.5 w-full rounded bg-slate-100" />
              <div className="h-3.5 w-3/4 rounded bg-slate-100" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <div className="h-6 w-20 rounded-lg bg-slate-100" />
              <div className="h-6 w-16 rounded-lg bg-slate-100" />
              <div className="h-6 w-20 rounded-lg bg-slate-100" />
            </div>
          </div>
          <div className="mt-5 flex items-end justify-between border-t border-slate-100 pt-4">
            <div className="space-y-1.5">
              <div className="h-2.5 w-8 rounded bg-slate-100" />
              <div className="h-5 w-20 rounded bg-slate-200/75" />
            </div>
            <div className="h-9 w-28 rounded-xl bg-slate-200/75" />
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
    return <TutorListSkeleton count={6} />;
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
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0f172a] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-600"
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
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#0f172a] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-600"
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
      className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
    >
      {tutors.map((tutor, idx) => (
        <TutorCard
          key={tutor._id || idx}
          tutor={tutor}
          returnSearch={returnSearch}
        />
      ))}
    </div>
  );
}
