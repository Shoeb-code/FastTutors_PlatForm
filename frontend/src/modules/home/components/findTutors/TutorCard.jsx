import {
  MapPin,
  Star,
  BookOpen,
  Award,
  GraduationCap,
  Languages,
  Layers,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function TutorCard({ tutor, returnSearch = "" }) {
  if (!tutor) return null;

  const tutorId = tutor._id || tutor.id;
  const tutorName = tutor.userId?.name || tutor.name || "Educator";
  const initial = tutorName.trim().charAt(0).toUpperCase() || "T";

  const city = tutor.location?.city;
  const state = tutor.location?.state;
  const country = tutor.location?.country;
  const locationText =
    [city, state].filter(Boolean).join(", ") || country || "India";

  const subjects = Array.isArray(tutor.subjects) ? tutor.subjects.filter(Boolean) : [];
  const primarySubject = subjects[0] || "General Academic";
  const extraSubjectsCount = subjects.length > 1 ? subjects.length - 1 : 0;

  const expYears = Number(tutor.experience || 0);
  const modes = Array.isArray(tutor.teachingModes) ? tutor.teachingModes.filter(Boolean) : [];
  const modeLabel =
    modes.includes("online") && modes.includes("offline")
      ? "Online / Offline"
      : modes.includes("online") && modes.includes("hybrid")
      ? "Online / Hybrid"
      : modes.length > 0
      ? modes.map((m) => m.charAt(0).toUpperCase() + m.slice(1)).join(" / ")
      : null;

  const headline = tutor.headline?.trim();
  const bio = tutor.bio?.trim();
  const summaryText =
    bio ||
    headline ||
    (subjects.length > 0
      ? `Covers ${subjects.slice(0, 3).join(", ")}`
      : "Personalized 1-on-1 tuition");

  const firstEdu = tutor.education?.[0];
  const qualificationText = firstEdu?.degree
    ? [firstEdu.degree, firstEdu.specialization].filter(Boolean).join(" · ")
    : null;

  const classes = Array.isArray(tutor.classes) ? tutor.classes.filter(Boolean) : [];
  const classesText =
    classes.length > 0
      ? classes.slice(0, 2).join(", ") + (classes.length > 2 ? ` +${classes.length - 2}` : "")
      : null;

  const languages = Array.isArray(tutor.languages) ? tutor.languages.filter(Boolean) : [];
  const languagesText =
    languages.length > 0
      ? languages.slice(0, 3).join(", ") + (languages.length > 3 ? ` +${languages.length - 3}` : "")
      : null;

  const reviewsCount = Number(tutor.totalReviews || 0);
  const averageRating = Number(tutor.averageRating || 0);
  const hasRealRating = reviewsCount > 0 && averageRating > 0;

  const hourlyRate = Number(tutor.pricing?.hourlyRate || 0);
  const monthlyRate = Number(tutor.pricing?.monthlyRate || 0);
  const freeDemo = Boolean(tutor.pricing?.freeDemoClass);
  const hasRealHourly = hourlyRate > 0;
  const hasRealMonthly = monthlyRate > 0;

  const profileHref = `/tutors/${tutorId}`;
  const linkState = returnSearch ? { fromFindTutors: returnSearch } : undefined;

  return (
    <article className="group relative flex flex-col justify-between rounded-[20px] border border-slate-200/85 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/80 hover:shadow-[0_12px_30px_-10px_rgba(79,70,229,0.14)] min-h-[300px]">
      {/* TOP: AVATAR + NAME/LOCATION + RATING BADGE */}
      <div>
        <div className="flex items-start justify-between gap-2.5">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to={profileHref}
              state={linkState}
              className="shrink-0 h-14 w-14 sm:h-15 sm:w-15 overflow-hidden rounded-[14px] bg-slate-100"
            >
              {tutor.profilePhoto ? (
                <img
                  src={tutor.profilePhoto}
                  alt={`${tutorName} profile photo`}
                  loading="lazy"
                  width={60}
                  height={60}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#2557e8] text-xl font-bold text-white select-none">
                  {initial}
                </div>
              )}
            </Link>

            <div className="min-w-0">
              <h3 className="text-[15px] font-bold text-slate-950 truncate transition-colors group-hover:text-indigo-600">
                <Link to={profileHref} state={linkState}>
                  {tutorName}
                </Link>
              </h3>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500 truncate">
                <MapPin
                  size={12}
                  className="shrink-0 text-rose-400"
                  aria-hidden="true"
                />
                <span className="truncate">{locationText}</span>
              </p>
            </div>
          </div>

          {hasRealRating && (
            <div className="inline-flex items-center gap-1 rounded-lg border border-amber-200/80 bg-amber-50/90 px-2 py-1 text-xs font-semibold text-amber-800 shrink-0">
              <Star
                size={11}
                className="fill-amber-400 text-amber-400"
                aria-hidden="true"
              />
              <span>{averageRating.toFixed(1)}</span>
              <span className="text-[11px] font-normal text-amber-700/80">
                ({reviewsCount})
              </span>
            </div>
          )}
        </div>

        {/* MIDDLE: HEADLINE/BIO + TAGS + DETAILS */}
        <div className="mt-3.5">
          {headline && bio && headline !== bio && (
            <p className="text-xs font-semibold text-slate-800 truncate">
              {headline}
            </p>
          )}
          <p className="mt-1 text-[13px] text-slate-500 line-clamp-2 leading-relaxed">
            {summaryText}
          </p>
        </div>

        {/* Primary Subject, Extra Count, Experience & Teaching Mode */}
        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200/70 bg-indigo-50/70 px-2.5 py-1 text-[11px] font-semibold text-indigo-700">
            <BookOpen size={11} aria-hidden="true" />
            <span>{primarySubject}</span>
          </span>

          {extraSubjectsCount > 0 && (
            <span className="inline-flex items-center rounded-lg border border-slate-200/80 bg-slate-50 px-2 py-1 text-[11px] font-semibold text-slate-600">
              +{extraSubjectsCount}
            </span>
          )}

          {expYears > 0 && (
            <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
              <Award size={11} className="text-slate-400" aria-hidden="true" />
              <span>{expYears} yrs exp</span>
            </span>
          )}

          {modeLabel && (
            <span className="inline-flex items-center rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
              {modeLabel}
            </span>
          )}

          {freeDemo && (
            <span className="inline-flex items-center rounded-lg border border-emerald-200/80 bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-emerald-700">
              Free Demo
            </span>
          )}
        </div>

        {/* Structured Real Credentials (Qualification, Classes, Languages) */}
        {(qualificationText || classesText || languagesText) && (
          <div className="mt-3.5 space-y-1.5 border-t border-slate-100/90 pt-3 text-xs text-slate-600">
            {qualificationText && (
              <p className="flex items-center gap-2 truncate">
                <GraduationCap size={13} className="shrink-0 text-slate-400" aria-hidden="true" />
                <span className="truncate">{qualificationText}</span>
              </p>
            )}
            {classesText && (
              <p className="flex items-center gap-2 truncate">
                <Layers size={13} className="shrink-0 text-slate-400" aria-hidden="true" />
                <span className="truncate">{classesText}</span>
              </p>
            )}
            {languagesText && (
              <p className="flex items-center gap-2 truncate">
                <Languages size={13} className="shrink-0 text-slate-400" aria-hidden="true" />
                <span className="truncate">{languagesText}</span>
              </p>
            )}
          </div>
        )}
      </div>

      {/* BOTTOM: DIVIDER + FEE + VIEW PROFILE CTA */}
      <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-end justify-between gap-3">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            FEE
          </p>
          {hasRealHourly ? (
            <div className="mt-0.5 flex items-baseline gap-1.5">
              <p className="text-lg font-extrabold text-slate-950 leading-none tabular-nums">
                ₹{hourlyRate}
                <span className="text-xs font-normal text-slate-400"> /hr</span>
              </p>
              {hasRealMonthly && (
                <span className="text-[11px] text-slate-400 tabular-nums">
                  · ₹{monthlyRate}/mo
                </span>
              )}
            </div>
          ) : hasRealMonthly ? (
            <p className="mt-0.5 text-lg font-extrabold text-slate-950 leading-none tabular-nums">
              ₹{monthlyRate}
              <span className="text-xs font-normal text-slate-400"> /mo</span>
            </p>
          ) : (
            <p className="mt-0.5 text-base font-bold text-slate-950 leading-none">
              Flexible
            </p>
          )}
        </div>

        <Link
          to={profileHref}
          state={linkState}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f172a] px-4 py-2.5 text-xs font-semibold text-white transition-colors group-hover:bg-indigo-600 shrink-0"
        >
          <span>View Profile</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
