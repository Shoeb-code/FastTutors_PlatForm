import { Link } from "react-router-dom";
import { ArrowUpRight, GraduationCap, MapPin } from "lucide-react";
import { getTuitionSubjectVisual } from "../../utils/tuitionSubjectVisual";

function formatCompactBudget(tuition) {
  const feeAmount = Number(tuition?.fee || 0);
  if (feeAmount > 0) {
    const unit = tuition?.feeUnit || tuition?.feeType;
    return `₹${feeAmount.toLocaleString("en-IN")} / ${unit || "mo"}`;
  }
  return tuition?.isNegotiable ? "Negotiable" : "Flexible";
}

export default function SimilarTuitionsSection({ tuitions = [] }) {
  if (!Array.isArray(tuitions) || tuitions.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="similar-tuitions-heading"
      className="mt-12 border-t border-[#E6E2DA] pt-10"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2
          id="similar-tuitions-heading"
          className="text-xl font-bold tracking-tight text-[#192B3A]"
        >
          Similar Tuition Opportunities
        </h2>
        <Link
          to="/recent-tuitions"
          className="inline-flex items-center gap-1 text-sm font-semibold text-[#B9684D] transition-colors hover:text-[#192B3A]"
        >
          <span>View all</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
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
          const visual = getTuitionSubjectVisual(itemSubjects);

          return (
            <article
              key={item._id}
              className="group flex flex-col justify-between rounded-2xl border border-[#E6E2DA] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#192B3A]/35 hover:shadow-[0_12px_28px_-14px_rgba(25,43,58,0.12)]"
            >
              <div>
                <div className="flex items-start gap-3">
                  <img
                    src={visual.image}
                    alt={visual.alt}
                    width={96}
                    height={96}
                    loading="lazy"
                    decoding="async"
                    className="h-12 w-12 shrink-0 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0] object-cover"
                  />
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold text-[#192B3A] leading-snug group-hover:text-[#B9684D] transition-colors">
                      {itemTitle}
                    </h3>
                    {itemSubjects.length > 0 && (
                      <p className="mt-0.5 truncate text-xs text-[#65717C]">
                        {itemSubjects.join(", ")}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-3.5 space-y-1.5 text-xs text-[#65717C]">
                  {clsLabel && (
                    <p className="flex items-center gap-2">
                      <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#B9684D]" strokeWidth={1.9} aria-hidden="true" />
                      <span>{clsLabel}</span>
                    </p>
                  )}
                  {itemLocation && (
                    <p className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#192B3A]" strokeWidth={1.9} aria-hidden="true" />
                      <span className="truncate">{itemLocation}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E6E2DA]/70 pt-3.5">
                <span className="text-sm font-extrabold text-[#192B3A] tabular-nums">
                  {formatCompactBudget(item)}
                </span>
                <Link
                  to={`/tuition/${item._id}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#B9684D] hover:text-[#192B3A]"
                >
                  <span>View Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
