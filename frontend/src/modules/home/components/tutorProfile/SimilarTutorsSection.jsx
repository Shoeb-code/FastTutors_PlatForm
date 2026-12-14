import { Link } from "react-router-dom";
import { ArrowRight, Award, BookOpen, Star } from "lucide-react";

function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "FT";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function SimilarTutorsSection({ tutors = [], title }) {
  if (!Array.isArray(tutors) || tutors.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="similar-tutors-heading"
      className="border-t border-[#E6E2DA] pt-10"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2
          id="similar-tutors-heading"
          className="text-xl font-bold tracking-tight text-[#192B3A] sm:text-2xl"
        >
          {title || "Similar Tutors"}
        </h2>
        <Link
          to="/find-tutors"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B9684D] transition-colors hover:text-[#192B3A]"
        >
          <span>Browse all tutors</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {tutors.slice(0, 3).map((item) => {
          const itemName = item?.userId?.name || item?.name || "Tutor";
          const itemSubjects = Array.isArray(item?.subjects)
            ? item.subjects.filter(Boolean)
            : [];
          const exp = Number(item?.experience || 0);
          const rating = Number(item?.averageRating || 0);
          const reviews = Number(item?.totalReviews || 0);
          const hourly = Number(item?.pricing?.hourlyRate || 0);
          const monthly = Number(item?.pricing?.monthlyRate || 0);
          const feeLabel =
            hourly > 0
              ? `₹${hourly.toLocaleString("en-IN")} / hr`
              : monthly > 0
              ? `₹${monthly.toLocaleString("en-IN")} / mo`
              : "Fee on Request";

          return (
            <article
              key={item._id}
              className="group flex flex-col justify-between rounded-2xl border border-[#E6E2DA] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#192B3A]/35 hover:shadow-[0_12px_28px_-14px_rgba(25,43,58,0.12)]"
            >
              <div>
                <div className="flex items-start gap-3.5">
                  {item?.profilePhoto ? (
                    <img
                      src={item.profilePhoto}
                      alt={`${itemName} profile photo`}
                      loading="lazy"
                      className="h-14 w-14 shrink-0 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0] object-cover"
                    />
                  ) : (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#192B3A] text-base font-bold text-white">
                      {getInitials(itemName)}
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-base font-bold text-[#192B3A] group-hover:text-[#B9684D] transition-colors">
                      {itemName}
                    </h3>
                    {item?.location?.city && (
                      <p className="mt-0.5 truncate text-xs text-[#65717C]">
                        {item.location.city}
                      </p>
                    )}

                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-[#65717C]">
                      {exp > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Award className="h-3.5 w-3.5 text-[#B9684D]" aria-hidden="true" />
                          <span>{exp} yrs exp</span>
                        </span>
                      )}
                      {reviews > 0 && rating > 0 && (
                        <span className="inline-flex items-center gap-1 text-[#192B3A]">
                          <Star
                            className="h-3.5 w-3.5 fill-[#B9684D] text-[#B9684D]"
                            aria-hidden="true"
                          />
                          <span>
                            {rating.toFixed(1)} ({reviews})
                          </span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {itemSubjects.length > 0 && (
                  <p className="mt-3.5 flex items-center gap-1.5 truncate text-xs font-medium text-[#192B3A]">
                    <BookOpen className="h-3.5 w-3.5 shrink-0 text-[#B9684D]" aria-hidden="true" />
                    <span className="truncate">{itemSubjects.join(", ")}</span>
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#E6E2DA]/75 pt-3.5">
                <span className="text-sm font-extrabold text-[#192B3A] tabular-nums">
                  {feeLabel}
                </span>
                <Link
                  to={`/tutors/${item._id}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#B9684D] hover:text-[#192B3A]"
                >
                  <span>View Profile</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
