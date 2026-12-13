import { AlertCircle, RotateCcw, SearchX } from "lucide-react";
import TuitionCard from "./TuitionCard";

function TuitionCardSkeleton() {
  return (
    <div
      className="flex flex-col justify-between rounded-2xl border border-[#E6E2DA] bg-white p-5 sm:p-6"
      aria-hidden="true"
    >
      <div>
        <div className="flex items-start gap-3.5">
          <div className="h-11 w-11 shrink-0 rounded-xl bg-[#F7F5F0]" />
          <div className="flex-1 space-y-2 pt-0.5">
            <div className="h-3 w-24 rounded bg-[#F7F5F0]" />
            <div className="h-5 w-4/5 rounded bg-[#F7F5F0]" />
            <div className="h-3 w-28 rounded bg-[#F7F5F0]" />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-[#E6E2DA]/70 bg-[#F7F5F0]/55 p-3.5">
          <div className="space-y-1.5">
            <div className="h-2.5 w-14 rounded bg-[#E6E2DA]/60" />
            <div className="h-3.5 w-20 rounded bg-[#E6E2DA]/80" />
          </div>
          <div className="space-y-1.5">
            <div className="h-2.5 w-14 rounded bg-[#E6E2DA]/60" />
            <div className="h-3.5 w-24 rounded bg-[#E6E2DA]/80" />
          </div>
          <div className="space-y-1.5">
            <div className="h-2.5 w-14 rounded bg-[#E6E2DA]/60" />
            <div className="h-3.5 w-24 rounded bg-[#E6E2DA]/80" />
          </div>
          <div className="space-y-1.5">
            <div className="h-2.5 w-12 rounded bg-[#E6E2DA]/60" />
            <div className="h-3.5 w-16 rounded bg-[#E6E2DA]/80" />
          </div>
        </div>

        <div className="mt-3.5 flex items-center justify-between rounded-xl border border-[#E6E2DA] px-3.5 py-2.5">
          <div className="space-y-1.5">
            <div className="h-2.5 w-20 rounded bg-[#F7F5F0]" />
            <div className="h-5 w-28 rounded bg-[#F7F5F0]" />
          </div>
          <div className="h-6 w-16 rounded-lg bg-[#F7F5F0]" />
        </div>

        <div className="mt-3.5 space-y-1.5">
          <div className="h-3 w-full rounded bg-[#F7F5F0]" />
          <div className="h-3 w-3/4 rounded bg-[#F7F5F0]" />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#E6E2DA]/70 pt-4">
        <div className="h-3 w-16 rounded bg-[#F7F5F0]" />
        <div className="h-10 w-28 rounded-xl bg-[#F7F5F0]" />
      </div>
    </div>
  );
}

export default function TuitionGrid({
  tuitions,
  loading,
  error,
  statesConfig = {},
  onResetFilters,
  onRetry,
}) {
  if (loading) {
    return (
      <div
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        aria-label="Loading tuition opportunities"
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <TuitionCardSkeleton key={idx} />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="mx-auto max-w-lg rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0]/70 p-8 text-center"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#E6E2DA] bg-white text-[#B9684D]">
          <AlertCircle size={22} aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-lg font-bold text-[#192B3A]">
          {statesConfig.errorTitle || "Unable to load tuition opportunities"}
        </h2>
        <p className="mt-1.5 text-sm text-[#65717C]">
          {statesConfig.errorDescription ||
            "We ran into a temporary issue fetching recent tuition requests. Please try again."}
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#192B3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B9684D] cursor-pointer"
        >
          <RotateCcw size={15} aria-hidden="true" />
          <span>{statesConfig.errorCta || "Retry"}</span>
        </button>
      </div>
    );
  }

  if (!tuitions || tuitions.length === 0) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0]/60 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#E6E2DA] bg-white text-[#192B3A]">
          <SearchX size={22} aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-lg font-bold text-[#192B3A]">
          {statesConfig.emptyTitle || "No matching tuition requirements found."}
        </h2>
        <p className="mt-1.5 text-sm text-[#65717C]">
          {statesConfig.emptyDescription ||
            "Try adjusting your filters or searching for another subject or location."}
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#192B3A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B9684D] cursor-pointer"
        >
          {statesConfig.emptyCta || "Clear filters"}
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {tuitions.map((tuition) => (
        <TuitionCard key={tuition._id} tuition={tuition} />
      ))}
    </div>
  );
}
