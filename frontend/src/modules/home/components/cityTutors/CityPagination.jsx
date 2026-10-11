import { 
  ChevronLeft, ChevronRight, ChevronsLeft, 
  ChevronsRight, CornerDownLeft 
} from "lucide-react";
import { useState } from "react";

export default function CityPagination({
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  limit = 12,
  onPageChange,
  cityName = "",
}) {
  const [jumpInput, setJumpInput] = useState("");

  if (totalPages <= 1 && totalItems <= limit) {
    if (totalItems === 0) return null;
    return (
      <div className="mt-8 flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white px-5 py-3.5 shadow-xs text-xs sm:text-sm font-medium text-slate-500">
        <span>
          Showing all <strong className="font-bold text-slate-900">{totalItems}</strong> tutors{cityName ? ` in ${cityName}` : ""}
        </span>
        <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 border border-emerald-100">
          Page 1 of 1
        </span>
      </div>
    );
  }

  const startItem = totalItems === 0 ? 0 : (currentPage - 1) * limit + 1;
  const endItem = Math.min(currentPage * limit, totalItems);

  // Generate visible page numbers
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      let start = Math.max(1, currentPage - 2);
      let end = Math.min(totalPages, currentPage + 2);

      if (start === 1) end = Math.min(totalPages, 5);
      if (end === totalPages) start = Math.max(1, totalPages - 4);

      if (start > 1) {
        pages.push(1);
        if (start > 2) pages.push("ellipsis-1");
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (end < totalPages) {
        if (end < totalPages - 1) pages.push("ellipsis-2");
        pages.push(totalPages);
      }
    }
    return pages;
  };

  const handleJumpSubmit = (e) => {
    e.preventDefault();
    const target = parseInt(jumpInput, 10);
    if (!isNaN(target) && target >= 1 && target <= totalPages) {
      onPageChange(target);
      setJumpInput("");
    }
  };

  return (
    <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white p-4 sm:flex-row sm:items-center sm:justify-between shadow-xs">
      
      {/* Information text */}
      <div className="text-xs sm:text-sm font-medium text-slate-500">
        Showing <strong className="font-bold text-slate-900">{startItem}</strong> –{" "}
        <strong className="font-bold text-slate-900">{endItem}</strong> of{" "}
        <strong className="font-bold text-slate-900">{totalItems}</strong> tutors
        {cityName ? ` in ${cityName}` : ""}
      </div>

      {/* Center / Right: Numbered Navigation & Jump */}
      <div className="flex flex-wrap items-center gap-2">
        
        {/* First Page */}
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          title="First Page"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none"
        >
          <ChevronsLeft size={16} />
        </button>

        {/* Prev Page */}
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="flex h-9 items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none"
        >
          <ChevronLeft size={16} />
          <span className="hidden sm:inline">Prev</span>
        </button>

        {/* Page Buttons */}
        <div className="flex items-center gap-1">
          {getPageNumbers().map((item, idx) => {
            if (typeof item === "string") {
              return (
                <span key={item + idx} className="px-1 text-slate-400 font-bold">
                  …
                </span>
              );
            }
            const isActive = item === currentPage;
            return (
              <button
                key={item}
                type="button"
                onClick={() => onPageChange(item)}
                className={`flex h-9 min-w-[36px] items-center justify-center rounded-xl px-2.5 text-xs font-bold transition-all ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-sm ring-2 ring-indigo-600/30"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {/* Next Page */}
        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="flex h-9 items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 text-xs font-bold text-slate-700 transition hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight size={16} />
        </button>

        {/* Last Page */}
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          title="Last Page"
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none"
        >
          <ChevronsRight size={16} />
        </button>

        {/* Quick Jump Input Form */}
        {totalPages > 4 && (
          <form onSubmit={handleJumpSubmit} className="hidden md:flex items-center gap-1.5 pl-2 border-l border-slate-200">
            <span className="text-[11px] font-bold text-slate-400 uppercase">Go to</span>
            <input
              type="number"
              min={1}
              max={totalPages}
              value={jumpInput}
              onChange={(e) => setJumpInput(e.target.value)}
              placeholder="Pg"
              className="h-9 w-14 rounded-xl border border-slate-200 bg-slate-50 px-2 text-center text-xs font-bold text-slate-800 outline-none focus:border-indigo-500 focus:bg-white"
            />
            <button
              type="submit"
              disabled={!jumpInput}
              className="flex h-9 w-8 items-center justify-center rounded-xl bg-slate-900 text-white hover:bg-indigo-600 transition disabled:opacity-30 disabled:pointer-events-none"
            >
              <CornerDownLeft size={13} />
            </button>
          </form>
        )}

      </div>
    </div>
  );
}
