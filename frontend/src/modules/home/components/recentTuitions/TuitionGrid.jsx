import { AlertCircle, RotateCcw } from "lucide-react";
import TuitionCard from "./TuitionCard";

function EmptyTuitionsIllustration() {
  return (
    <svg viewBox="0 0 80 80" fill="none" className="h-16 w-16" aria-hidden="true">
      <rect x="10" y="14" width="60" height="52" rx="14" fill="#F1F5F9" />
      <rect x="20" y="26" width="40" height="8" rx="4" fill="#CBD5E1" />
      <rect x="20" y="40" width="28" height="6" rx="3" fill="#E2E8F0" />
      <circle cx="56" cy="52" r="10" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
      <path d="M63 59L68 64" stroke="#64748B" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Static loading skeletons matching TuitionCard height (zero pulsing/shimmer)
 */
export function TuitionListSkeleton({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col justify-between rounded-[18px] border border-slate-200/85 bg-white p-5 sm:p-6 min-h-[340px]"
        >
          <div>
            <div className="flex items-start gap-3">
              <div className="h-11 w-11 rounded-xl bg-slate-200/70 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-24 rounded bg-slate-100" />
                <div className="h-5 w-48 rounded bg-slate-200/70" />
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5">
              <div className="h-8 rounded bg-slate-200/60" />
              <div className="h-8 rounded bg-slate-200/60" />
              <div className="h-8 rounded bg-slate-200/60" />
              <div className="h-8 rounded bg-slate-200/60" />
            </div>
            <div className="mt-4 h-12 rounded-xl bg-slate-100" />
          </div>
          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
            <div className="h-3 w-20 rounded bg-slate-100" />
            <div className="h-9 w-28 rounded-xl bg-slate-200/70" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function TuitionGrid({
  tuitions = [],
  loading = false,
  error = null,
  statesConfig = {},
  onResetFilters,
  onRetry,
}) {
  if (loading) {
    return <TuitionListSkeleton count={6} />;
  }

  if (error) {
    return (
      <div
        role="alert"
        className="flex min-h-[300px] flex-col items-center justify-center rounded-[18px] border border-rose-200 bg-white p-8 text-center"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-50 text-rose-600">
          <AlertCircle size={22} aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-lg font-bold text-slate-950">
          {statesConfig.errorTitle || "Unable to load tuition opportunities"}
        </h3>
        <p className="mt-1.5 max-w-sm text-sm text-slate-600">
          {statesConfig.errorDescription ||
            "We ran into a temporary issue fetching recent tuition requests. Please try again."}
        </p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[#0f172a] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#0606cc] transition-colors cursor-pointer"
          >
            <RotateCcw size={14} aria-hidden="true" />
            <span>{statesConfig.errorCta || "Retry"}</span>
          </button>
        )}
      </div>
    );
  }

  if (!tuitions.length) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center rounded-[18px] border border-slate-200/85 bg-white p-8 text-center">
        <EmptyTuitionsIllustration />
        <h3 className="mt-4 text-lg font-bold text-slate-950">
          {statesConfig.emptyTitle || "No tuition opportunities found"}
        </h3>
        <p className="mt-1.5 max-w-sm text-sm text-slate-600">
          {statesConfig.emptyDescription ||
            "Try adjusting your search keywords or clearing a few active filters."}
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[#0606cc] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#0505a8] transition-colors cursor-pointer"
          >
            <span>{statesConfig.emptyCta || "Clear filters"}</span>
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {tuitions.map((tuition) => (
        <TuitionCard key={tuition._id} tuition={tuition} />
      ))}
    </div>
  );
}
