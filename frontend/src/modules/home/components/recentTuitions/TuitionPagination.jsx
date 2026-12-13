import { ChevronLeft, ChevronRight } from "lucide-react";

export default function TuitionPagination({
  page,
  totalPages,
  totalItems,
  onPageChange,
}) {
  if (!totalItems) return null;

  return (
    <nav
      aria-label="Tuition results pagination"
      className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0]/55 px-5 py-4 sm:flex-row"
    >
      <p className="text-xs font-medium text-[#65717C]">
        Showing{" "}
        <span className="font-bold text-[#192B3A] tabular-nums">{totalItems}</span>{" "}
        {totalItems === 1 ? "tuition opportunity" : "tuition opportunities"}
      </p>

      {totalPages > 1 && (
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-[#E6E2DA] bg-white px-3.5 py-2 text-xs font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
          >
            <ChevronLeft size={14} aria-hidden="true" />
            <span>Previous</span>
          </button>

          <span className="px-2.5 text-xs font-medium text-[#65717C]">
            Page{" "}
            <strong className="font-bold text-[#192B3A] tabular-nums">{page}</strong>{" "}
            of <span className="tabular-nums">{totalPages}</span>
          </span>

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            className="inline-flex min-h-[40px] items-center gap-1 rounded-xl border border-[#E6E2DA] bg-white px-3.5 py-2 text-xs font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight size={14} aria-hidden="true" />
          </button>
        </div>
      )}
    </nav>
  );
}
