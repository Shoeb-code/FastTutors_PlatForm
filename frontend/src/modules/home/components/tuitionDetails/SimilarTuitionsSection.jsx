import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen, GraduationCap, MapPin } from "lucide-react";

function formatCompactBudget(tuition) {
  const feeAmount = Number(tuition?.fee || 0);
  if (feeAmount > 0) {
    const unit = tuition?.feeUnit || tuition?.feeType;
    return `₹${feeAmount.toLocaleString("en-IN")} / ${unit || "mo"}`;
  }
  return tuition?.isNegotiable ? "Negotiable" : "Not specified";
}

export default function SimilarTuitionsSection({ tuitions = [] }) {
  if (!Array.isArray(tuitions) || tuitions.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="similar-tuitions-heading"
      className="mt-12 border-t border-slate-200/80 pt-10"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2
          id="similar-tuitions-heading"
          className="text-[19px] font-semibold tracking-tight text-slate-950 sm:text-[21px]"
        >
          Similar Tuition Opportunities
        </h2>
        <Link
          to="/recent-tuitions"
          className="inline-flex items-center gap-1 text-sm font-medium text-indigo-700 transition-colors hover:text-indigo-900"
        >
          <span>View all</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {tuitions.slice(0, 3).map((item) => {
          const itemSubjects = Array.isArray(item.subject)
            ? item.subject.filter(Boolean)
            : item.subject
            ? [String(item.subject)]
            : [];
          const primarySubject = itemSubjects[0] || "Subject";
          const clsLabel = item.studentClass
            ? /^class\b/i.test(String(item.studentClass).trim())
              ? String(item.studentClass).trim()
              : `Class ${item.studentClass}`
            : null;
          const itemTitle = clsLabel
            ? `${clsLabel} ${primarySubject} Tuition`
            : `${primarySubject} Tuition`;
          const itemLocation = [item.address?.area, item.address?.city]
            .filter(Boolean)
            .join(", ");

          return (
            <article
              key={item._id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
            >
              <div>
                <h3 className="text-[15px] font-semibold text-slate-950">
                  {itemTitle}
                </h3>

                <div className="mt-3 space-y-1.5 text-[13px] text-slate-600">
                  {itemSubjects.length > 0 && (
                    <p className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                      <span className="truncate">{itemSubjects.join(", ")}</span>
                    </p>
                  )}
                  {clsLabel && (
                    <p className="flex items-center gap-2">
                      <GraduationCap className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                      <span>{clsLabel}</span>
                    </p>
                  )}
                  {itemLocation && (
                    <p className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 shrink-0 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
                      <span className="truncate">{itemLocation}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
                <span className="text-sm font-semibold text-slate-900 tabular-nums">
                  {formatCompactBudget(item)}
                </span>
                <Link
                  to={`/tuition/${item._id}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700 hover:text-indigo-900"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
