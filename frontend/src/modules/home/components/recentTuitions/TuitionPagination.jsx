import { ChevronLeft, ChevronRight } from "lucide-react";

export default function TuitionPagination({
  page,
  totalPages,
  totalItems,
  onPageChange,
}) {
  if (totalItems === 0) return null;

  const handleSelect = (newPage) => {
    if (newPage < 1 || newPage > totalPages || newPage === page) return;
    onPageChange(newPage);
    window.scrollTo({ top: 120, behavior: "smooth" });
  };

  return (
    <nav
      aria-label="Tuition opportunities summary and pagination"
      className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white px-5 py-3.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
    >
      <p className="text-xs sm:text-sm text-slate-600">
        Showing{" "}
        <span className="font-bold text-slate-950">{totalItems}</span>{" "}
        tuition {totalItems === 1 ? "opportunity" : "opportunities"}
      </p>

      <div className="flex items-center gap-2">
        {totalPages > 1 && (
          <div className="flex items-center gap-1.5 mr-1">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => handleSelect(page - 1)}
              aria-label="Previous page"
              className={`inline-flex items-center justify-center h-8 w-8 rounded-lg border transition-colors ${
                page > 1
                  ? "border-slate-200 bg-white text-slate-800 hover:bg-slate-50 cursor-pointer"
                  : "border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed"
              }`}
            >
              <ChevronLeft size={15} aria-hidden="true" />
            </button>

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => handleSelect(page + 1)}
              aria-label="Next page"
              className={`inline-flex items-center justify-center h-8 w-8 rounded-lg border transition-colors ${
                page < totalPages
                  ? "border-slate-200 bg-white text-slate-800 hover:bg-slate-50 cursor-pointer"
                  : "border-slate-100 bg-slate-50 text-slate-300 cursor-not-allowed"
              }`}
            >
              <ChevronRight size={15} aria-hidden="true" />
            </button>
          </div>
        )}

        <span className="inline-flex items-center rounded-lg border border-emerald-200/70 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 tabular-nums">
          Page {page} of {totalPages}
        </span>
      </div>
    </nav>
  );
}
