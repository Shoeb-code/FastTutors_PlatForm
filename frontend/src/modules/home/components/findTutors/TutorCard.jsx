import {
  MapPin,
  Star,
  BookOpen,
  Award,
  GraduationCap,
  Languages,
  Layers,
  ArrowRight,
  BadgeCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "T";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function TutorCard({ tutor, returnSearch = "" }) {
  if (!tutor) return null;

  const tutorId = tutor._id || tutor.id;
  const tutorName = tutor.userId?.name || tutor.name || "Educator";
  const initials = getInitials(tutorName);

  const city = tutor.location?.city;
  const state = tutor.location?.state;
  const country = tutor.location?.country;
  const locationText =
    [city, state].filter(Boolean).join(", ") || country || "India";

  const subjects = Array.isArray(tutor.subjects)
    ? tutor.subjects.filter(Boolean)
    : [];
  const primarySubject = subjects[0] || "General Academic";
  const extraSubjectsCount = subjects.length > 1 ? subjects.length - 1 : 0;

  const expYears = Number(tutor.experience || 0);
  const modes = Array.isArray(tutor.teachingModes)
    ? tutor.teachingModes.filter(Boolean)
    : [];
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

  const classes = Array.isArray(tutor.classes)
    ? tutor.classes.filter(Boolean)
    : [];
  const classesText =
    classes.length > 0
      ? classes.slice(0, 2).join(", ") +
        (classes.length > 2 ? ` +${classes.length - 2}` : "")
      : null;

  const languages = Array.isArray(tutor.languages)
    ? tutor.languages.filter(Boolean)
    : [];
  const languagesText =
    languages.length > 0
      ? languages.slice(0, 3).join(", ") +
        (languages.length > 3 ? ` +${languages.length - 3}` : "")
      : null;

  const reviewsCount = Number(tutor.totalReviews || 0);
  const averageRating = Number(tutor.averageRating || 0);
  const hasRealRating = reviewsCount > 0 && averageRating > 0;
  const isVerified = Boolean(tutor.isVerified);

  const hourlyRate = Number(tutor.pricing?.hourlyRate || 0);
  const monthlyRate = Number(tutor.pricing?.monthlyRate || 0);
  const freeDemo = Boolean(tutor.pricing?.freeDemoClass);
  const hasRealHourly = hourlyRate > 0;
  const hasRealMonthly = monthlyRate > 0;

  const profileHref = `/tutors/${tutorId}`;
  const linkState = returnSearch ? { fromFindTutors: returnSearch } : undefined;

  return (
    <article className="group relative flex min-h-[340px] flex-col justify-between rounded-[20px] border border-slate-200/85 bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.035)] transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/80 hover:shadow-[0_16px_36px_-12px_rgba(30,27,75,0.14)]">
      <div>
        {/* TOP: LARGE SQUARE AVATAR + IDENTITY + RATING */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-4">
            <Link
              to={profileHref}
              state={linkState}
              className="h-[76px] w-[76px] shrink-0 overflow-hidden rounded-[18px] border border-slate-200/80 bg-slate-100 shadow-xs md:h-20 md:w-20 xl:h-24 xl:w-24"
            >
              {tutor.profilePhoto ? (
                <img
                  src={tutor.profilePhoto}
                  alt={`${tutorName} profile photo`}
                  loading="lazy"
                  width={96}
                  height={96}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#1E1B4B] text-2xl font-bold text-white select-none">
                  {initials}
                </div>
              )}
            </Link>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h3 className="truncate text-base font-bold text-slate-950 transition-colors group-hover:text-indigo-700 sm:text-[17px]">
                  <Link to={profileHref} state={linkState}>
                    {tutorName}
                  </Link>
                </h3>
                {isVerified && (
                  <BadgeCheck
                    size={15}
                    className="shrink-0 text-indigo-600"
                    aria-label="Verified Tutor"
                  />
                )}
              </div>

              <p className="mt-1 flex items-center gap-1.5 truncate text-[13px] text-slate-500">
                <MapPin
                  size={13}
                  className="shrink-0 text-rose-500"
                  aria-hidden="true"
                />
                <span className="truncate">{locationText}</span>
              </p>

              {hasRealRating && (
                <div className="mt-2 inline-flex items-center gap-1 rounded-lg border border-amber-200/80 bg-amber-50/90 px-2 py-0.5 text-xs font-semibold text-amber-800">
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
          </div>
        </div>

        {/* MIDDLE: HEADLINE + 2-LINE BIO */}
        <div className="mt-4">
          {headline && bio && headline !== bio && (
            <p className="truncate text-[13px] font-semibold text-slate-900">
              {headline}
            </p>
          )}
          <p className="mt-1 line-clamp-2 text-[13.5px] leading-relaxed text-slate-600">
            {summaryText}
          </p>
        </div>

        {/* SUBJECT TAGS, EXPERIENCE & TEACHING MODE */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200/70 bg-indigo-50/75 px-2.5 py-1 text-xs font-semibold text-indigo-700">
            <BookOpen size={12} aria-hidden="true" />
            <span>{primarySubject}</span>
          </span>

          {extraSubjectsCount > 0 && (
            <span className="inline-flex items-center rounded-lg border border-slate-200/80 bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-600">
              +{extraSubjectsCount}
            </span>
          )}

          {expYears > 0 && (
            <span className="inline-flex items-center gap-1 rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
              <Award size={12} className="text-slate-400" aria-hidden="true" />
              <span>{expYears} yrs exp</span>
            </span>
          )}

          {modeLabel && (
            <span className="inline-flex items-center rounded-lg border border-slate-200/80 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
              {modeLabel}
            </span>
          )}

          {freeDemo && (
            <span className="inline-flex items-center rounded-lg border border-indigo-200/80 bg-indigo-50 px-2 py-1 text-xs font-semibold text-indigo-700">
              Free Demo
            </span>
          )}
        </div>

        {/* STRUCTURED QUALIFICATIONS, LEVELS & LANGUAGES */}
        {(qualificationText || classesText || languagesText) && (
          <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-3.5 text-[12.5px] text-slate-600">
            {qualificationText && (
              <p className="flex items-center gap-2 truncate">
                <GraduationCap
                  size={14}
                  className="shrink-0 text-slate-400"
                  aria-hidden="true"
                />
                <span className="truncate">{qualificationText}</span>
              </p>
            )}
            {classesText && (
              <p className="flex items-center gap-2 truncate">
                <Layers
                  size={14}
                  className="shrink-0 text-slate-400"
                  aria-hidden="true"
                />
                <span className="truncate">{classesText}</span>
              </p>
            )}
            {languagesText && (
              <p className="flex items-center gap-2 truncate">
                <Languages
                  size={14}
                  className="shrink-0 text-slate-400"
                  aria-hidden="true"
                />
                <span className="truncate capitalize">{languagesText}</span>
              </p>
            )}
          </div>
        )}
      </div>

      {/* BOTTOM: DIVIDER + FEE + VIEW PROFILE CTA */}
      <div className="mt-5 flex items-end justify-between gap-3 border-t border-slate-100 pt-4">
        <div className="min-w-0">
          <p className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
            FEE
          </p>
          {hasRealHourly ? (
            <div className="mt-0.5">
              <p className="whitespace-nowrap text-xl leading-none font-extrabold text-slate-950 tabular-nums">
                ₹{hourlyRate.toLocaleString("en-IN")}
                <span className="ml-1 text-xs font-medium text-slate-500">
                  /hr
                </span>
              </p>
              {hasRealMonthly && (
                <p className="mt-1 whitespace-nowrap text-[11.5px] font-medium text-slate-500 tabular-nums">
                  ₹{monthlyRate.toLocaleString("en-IN")} /mo
                </p>
              )}
            </div>
          ) : hasRealMonthly ? (
            <p className="mt-0.5 whitespace-nowrap text-xl leading-none font-extrabold text-slate-950 tabular-nums">
              ₹{monthlyRate.toLocaleString("en-IN")}
              <span className="ml-1 text-xs font-medium text-slate-500">
                /mo
              </span>
            </p>
          ) : (
            <p className="mt-0.5 text-base leading-none font-bold text-slate-950">
              Flexible
            </p>
          )}
        </div>

        <Link
          to={profileHref}
          state={linkState}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#0f172a] px-4 py-2.5 text-xs font-semibold text-white transition-colors group-hover:bg-indigo-700"
        >
          <span>View Profile</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
