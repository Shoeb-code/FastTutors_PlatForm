// src/modules/home/components/findTutors/Pagination.jsx

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ pagination, onPageChange }) {
  if (!pagination || pagination.totalPages <= 1) {
    return null;
  }

  const { page, totalPages, hasNextPage, hasPrevPage } = pagination;

  const getPages = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
      return pages;
    }

    pages.push(1);
    if (page > 3) pages.push("...");

    const start = Math.max(2, page - 1);
    const end = Math.min(totalPages - 1, page + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (page < totalPages - 2) pages.push("...");
    pages.push(totalPages);

    return pages;
  };

  const handlePageSelect = (newPage) => {
    onPageChange(newPage);
    window.scrollTo({ top: 120, behavior: "smooth" });
  };

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
      {/* Previous Button */}
      <button
        type="button"
        disabled={!hasPrevPage && page <= 1}
        onClick={() => handlePageSelect(page - 1)}
        className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition ${
          page > 1
            ? "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 shadow-2xs"
            : "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300"
        }`}
      >
        <ChevronLeft size={16} />
        <span className="hidden sm:inline">Previous</span>
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-1">
        {getPages().map((item, index) => {
          if (item === "...") {
            return (
              <span key={`ellipsis-${index}`} className="px-2 text-xs text-slate-400 font-bold">
                …
              </span>
            );
          }

          const isActive = item === page;
          return (
            <button
              key={item}
              type="button"
              onClick={() => handlePageSelect(item)}
              className={`h-9 w-9 sm:h-10 sm:w-10 rounded-xl text-xs sm:text-sm font-bold transition ${
                isActive
                  ? "bg-[#0606cc] text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300"
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      <button
        type="button"
        disabled={!hasNextPage && page >= totalPages}
        onClick={() => handlePageSelect(page + 1)}
        className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition ${
          page < totalPages
            ? "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300 shadow-2xs"
            : "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300"
        }`}
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight size={16} />
      </button>
    </div>
  );
}