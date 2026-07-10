import { ChevronLeft, ChevronRight,} from "lucide-react";

export default function Pagination({pagination,onPageChange,}) {

  if (!pagination || pagination.totalPages <= 1) {
    return null;
  }

  const {page,totalPages,hasNextPage,hasPrevPage,} = pagination;
  const getPages = () => {

    const pages = [];
    if (totalPages <= 7) {

      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }

      return pages;
    }

    pages.push(1);

    if (page > 3) {
      pages.push("...");
    }

    const start = Math.max(2, page - 1);
    const end = Math.min(totalPages - 1, page + 1);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (page < totalPages - 2) {
      pages.push("...");
    }

    pages.push(totalPages);

    return pages;
  };

  return (

    <div className="mt-12 flex flex-wrap items-center justify-center gap-2">

      {/* Previous */}

      <button
        disabled={!hasPrevPage}
        onClick={() => onPageChange(page - 1)}
        className={`flex items-center gap-2 rounded-xl border px-4 py-2 font-medium transition

        ${
          hasPrevPage
            ? "border-slate-300 bg-white hover:bg-slate-100"
            : "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
        }`}
      >

        <ChevronLeft size={18} />

        Previous

      </button>

      {/* Numbers */}

      {getPages().map((item, index) => {

        if (item === "...") {

          return (
            <span
              key={index}
              className="px-2 text-slate-500"
            >
              ...
            </span>
          );
        }

        return (

          <button
            key={item}
            onClick={() => onPageChange(item)}
            className={`h-11 w-11 rounded-xl font-semibold transition

            ${
              item === page
                ? "bg-black text-white"
                : "border border-slate-300 bg-white hover:bg-slate-100"
            }`}
          >

            {item}

          </button>

        );

      })}

      {/* Next */}

      <button
        disabled={!hasNextPage}
        onClick={() => onPageChange(page + 1)}
        className={`flex items-center gap-2 rounded-xl border px-4 py-2 font-medium transition

        ${
          hasNextPage
            ? "border-slate-300 bg-white hover:bg-slate-100"
            : "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400"
        }`}
      >

        Next

        <ChevronRight size={18} />

      </button>

    </div>
  );
}