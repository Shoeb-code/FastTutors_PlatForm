import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Code2,
  Languages,
  Music,
  Target,
  MapPin,
  Laptop,
  CalendarDays,
  GraduationCap,
  Users,
  ArrowRight,
  Coins,
} from "lucide-react";

function getCategoryMeta(subjects = []) {
  const joined = subjects.join(" ").toLowerCase();
  if (/(coding|computer|python|java|mern|programming|web)/.test(joined)) {
    return {
      label: "Coding & Tech",
      icon: Code2,
      iconBox: "bg-violet-50 text-violet-700 border-violet-200/70",
    };
  }
  if (/(guitar|singing|music|violin|tabla|yoga|fitness|photography)/.test(joined)) {
    return {
      label: "Creative & Skills",
      icon: Music,
      iconBox: "bg-rose-50 text-rose-700 border-rose-200/70",
    };
  }
  if (/(english|hindi|french|spanish|german|language)/.test(joined)) {
    return {
      label: "Language Learning",
      icon: Languages,
      iconBox: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
    };
  }
  if (/(jee|neet|upsc|gate|cat|competitive|olympiad)/.test(joined)) {
    return {
      label: "Exam Prep",
      icon: Target,
      iconBox: "bg-amber-50 text-amber-700 border-amber-200/70",
    };
  }
  return {
    label: "Academic Tuition",
    icon: BookOpen,
    iconBox: "bg-indigo-50 text-[#0606cc] border-indigo-200/70",
  };
}

function formatPostedDate(dateStr) {
  if (!dateStr) return null;
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return null;
  const now = new Date();
  const diffHours = (now - date) / (1000 * 60 * 60);
  if (diffHours < 24) return "Posted today";
  if (diffHours < 48) return "Posted yesterday";
  return `Posted ${date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })}`;
}

export default function TuitionCard({ tuition }) {
  const [expanded, setExpanded] = useState(false);
  if (!tuition) return null;

  const subjects = Array.isArray(tuition.subject)
    ? tuition.subject.filter(Boolean)
    : tuition.subject
    ? [String(tuition.subject)]
    : [];

  const category = getCategoryMeta(subjects);
  const CategoryIcon = category.icon;

  const primarySubject = subjects[0] || "Subject";
  const title = tuition.studentClass
    ? `Class ${tuition.studentClass} ${primarySubject} Tuition`
    : `${primarySubject} Tuition`;

  const postedLabel = formatPostedDate(tuition.createdAt);
  const isNew =
    tuition.createdAt &&
    (new Date() - new Date(tuition.createdAt)) / (1000 * 60 * 60) <= 48;

  const locationParts = [tuition.address?.area, tuition.address?.city].filter(Boolean);
  const locationText =
    locationParts.length > 0
      ? locationParts.join(", ")
      : tuition.teachingMode === "online"
      ? "Online"
      : "Location not specified";

  const modeLabel =
    tuition.teachingMode === "both"
      ? "Online & Offline"
      : tuition.teachingMode
      ? tuition.teachingMode.charAt(0).toUpperCase() + tuition.teachingMode.slice(1)
      : null;

  const feeAmount = Number(tuition.fee || 0);
  const hasFee = feeAmount > 0;
  const description = tuition.description?.trim() || "";
  const isLongDesc = description.length > 105;

  return (
    <article className="group flex flex-col justify-between rounded-[18px] border border-slate-200/85 bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300/80 hover:shadow-[0_14px_32px_-12px_rgba(15,23,42,0.09)]">
      <div>
        {/* A. TOP SECTION */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${category.iconBox}`}
            >
              <CategoryIcon size={20} aria-hidden="true" />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  {category.label}
                </span>
                {isNew && (
                  <span className="rounded-md bg-emerald-50 border border-emerald-200/70 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                    New
                  </span>
                )}
              </div>
              <h3 className="mt-1 text-base sm:text-lg font-bold tracking-tight text-slate-950 leading-snug group-hover:text-[#0606cc] transition-colors">
                {title}
              </h3>
            </div>
          </div>
        </div>

        {postedLabel && (
          <p className="mt-2 text-xs text-slate-400">{postedLabel}</p>
        )}

        {/* B. KEY REQUIREMENT DETAILS (2-Column Grid) */}
        <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 rounded-xl border border-slate-100 bg-slate-50/60 p-3.5 text-xs">
          {tuition.studentClass && (
            <div className="min-w-0">
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <GraduationCap size={12} aria-hidden="true" />
                Class / Board
              </span>
              <p className="mt-0.5 font-semibold text-slate-800 truncate">
                Class {tuition.studentClass}
                {tuition.board ? ` · ${tuition.board}` : ""}
              </p>
            </div>
          )}

          {subjects.length > 0 && (
            <div className="min-w-0">
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <BookOpen size={12} aria-hidden="true" />
                Subjects
              </span>
              <p className="mt-0.5 font-semibold text-slate-800 truncate">
                {subjects.join(", ")}
              </p>
            </div>
          )}

          <div className="min-w-0">
            <span className="flex items-center gap-1 text-[11px] text-slate-400">
              <MapPin size={12} aria-hidden="true" />
              Location
            </span>
            <p className="mt-0.5 font-semibold text-slate-800 truncate">
              {locationText}
            </p>
          </div>

          {modeLabel && (
            <div className="min-w-0">
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <Laptop size={12} aria-hidden="true" />
                Mode
              </span>
              <p className="mt-0.5 font-semibold text-slate-800 truncate">
                {modeLabel}
              </p>
            </div>
          )}

          {tuition.classesPerWeek > 0 && (
            <div className="min-w-0">
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <CalendarDays size={12} aria-hidden="true" />
                Schedule
              </span>
              <p className="mt-0.5 font-semibold text-slate-800 truncate">
                {tuition.classesPerWeek} classes / wk
              </p>
            </div>
          )}

          {tuition.preferredTutorGender && tuition.preferredTutorGender !== "any" && (
            <div className="min-w-0">
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <Users size={12} aria-hidden="true" />
                Preference
              </span>
              <p className="mt-0.5 font-semibold text-slate-800 capitalize truncate">
                {tuition.preferredTutorGender} tutor
              </p>
            </div>
          )}
        </div>

        {/* C. BUDGET SECTION */}
        <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-slate-200/75 bg-slate-50/40 px-3.5 py-2.5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Monthly Budget
            </p>
            {hasFee ? (
              <p className="mt-0.5 text-lg font-extrabold text-slate-950 leading-none tabular-nums">
                ₹{feeAmount.toLocaleString("en-IN")}
                <span className="text-xs font-normal text-slate-500"> / month</span>
              </p>
            ) : (
              <p className="mt-0.5 text-sm font-bold text-slate-900">
                Negotiable / Flexible
              </p>
            )}
          </div>

          {tuition.fastCoins > 0 && (
            <span className="inline-flex items-center gap-1 rounded-lg border border-amber-200/80 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 shrink-0">
              <Coins size={12} aria-hidden="true" />
              {tuition.fastCoins} coins
            </span>
          )}
        </div>

        {/* D. ADDITIONAL DETAILS */}
        {description && (
          <div className="mt-3.5">
            <p
              className={`text-xs sm:text-[13px] leading-relaxed text-slate-600 ${
                expanded ? "" : "line-clamp-2"
              }`}
            >
              {description}
            </p>
            {isLongDesc && (
              <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                className="mt-1 text-xs font-semibold text-[#0606cc] hover:underline cursor-pointer"
              >
                {expanded ? "Show less" : "Read more"}
              </button>
            )}
          </div>
        )}
      </div>

      {/* E. BOTTOM ACTION AREA */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        <span className="text-[11px] font-medium text-slate-400">
          Ref #{String(tuition._id).slice(-6).toUpperCase()}
        </span>

        <Link
          to={`/tuition/${tuition._id}`}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0f172a] px-4 py-2.5 text-xs font-semibold text-white transition-colors group-hover:bg-[#0606cc]"
        >
          <span>View Details</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
