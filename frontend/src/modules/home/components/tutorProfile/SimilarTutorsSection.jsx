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
      className="border-t border-slate-200/80 pt-10"
    >
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2
          id="similar-tutors-heading"
          className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
        >
          {title || "Similar Tutors"}
        </h2>
        <Link
          to="/find-tutors"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-700 hover:text-indigo-900"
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
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-2xs transition-colors hover:border-indigo-300"
            >
              <div>
                <div className="flex items-start gap-3.5">
                  {item?.profilePhoto ? (
                    <img
                      src={item.profilePhoto}
                      alt={`${itemName} profile photo`}
                      loading="lazy"
                      className="h-14 w-14 shrink-0 rounded-xl object-cover"
                    />
                  ) : (
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#1E1B4B] text-base font-bold text-white">
                      {getInitials(itemName)}
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-base font-bold text-slate-950">
                      {itemName}
                    </h3>
                    {item?.location?.city && (
                      <p className="mt-0.5 truncate text-xs text-slate-500">
                        {item.location.city}
                      </p>
                    )}

                    <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-slate-600">
                      {exp > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Award className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                          <span>{exp} yrs exp</span>
                        </span>
                      )}
                      {reviews > 0 && rating > 0 && (
                        <span className="inline-flex items-center gap-1">
                          <Star
                            className="h-3.5 w-3.5 fill-amber-400 text-amber-500"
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
                  <p className="mt-3.5 flex items-center gap-1.5 truncate text-xs font-medium text-slate-700">
                    <BookOpen className="h-3.5 w-3.5 shrink-0 text-indigo-600" aria-hidden="true" />
                    <span className="truncate">{itemSubjects.join(", ")}</span>
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
                <span className="text-sm font-bold text-slate-950 tabular-nums">
                  {feeLabel}
                </span>
                <Link
                  to={`/tutors/${item._id}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:text-indigo-900"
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
