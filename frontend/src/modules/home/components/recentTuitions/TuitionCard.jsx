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
  Clock,
} from "lucide-react";

function getCategoryMeta(subjects = []) {
  const joined = subjects.join(" ").toLowerCase();
  if (/(coding|computer|python|java|mern|programming|web)/.test(joined)) {
    return {
      label: "Coding & Tech",
      icon: Code2,
      iconTone: "text-[#192B3A]",
      badgeTone: "border-[#E6E2DA] bg-[#F7F5F0] text-[#192B3A]",
    };
  }
  if (/(guitar|singing|music|violin|tabla|yoga|fitness|photography)/.test(joined)) {
    return {
      label: "Creative & Skills",
      icon: Music,
      iconTone: "text-[#B9684D]",
      badgeTone: "border-[#E6E2DA] bg-[#F7F5F0] text-[#B9684D]",
    };
  }
  if (/(english|hindi|french|spanish|german|language)/.test(joined)) {
    return {
      label: "Language Learning",
      icon: Languages,
      iconTone: "text-[#192B3A]",
      badgeTone: "border-[#DDE5DC] bg-[#DDE5DC]/60 text-[#192B3A]",
    };
  }
  if (/(jee|neet|upsc|gate|cat|competitive|olympiad)/.test(joined)) {
    return {
      label: "Exam Prep",
      icon: Target,
      iconTone: "text-[#B9684D]",
      badgeTone: "border-[#E6E2DA] bg-[#F7F5F0] text-[#B9684D]",
    };
  }
  return {
    label: "Academic Tuition",
    icon: BookOpen,
    iconTone: "text-[#B9684D]",
    badgeTone: "border-[#E6E2DA] bg-[#F7F5F0] text-[#192B3A]",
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
    <article className="group flex flex-col justify-between rounded-2xl border border-[#E6E2DA] bg-white p-5 sm:p-6 shadow-[0_2px_10px_rgba(25,43,58,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#192B3A]/35 hover:shadow-[0_14px_30px_-14px_rgba(25,43,58,0.12)]">
      <div>
        {/* Top Identity & Category */}
        <div className="flex items-start gap-3.5">
          <div
            className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E6E2DA] bg-[#F7F5F0] shadow-[0_3px_0_0_#E6E2DA] ${category.iconTone}`}
          >
            <CategoryIcon size={19} strokeWidth={1.9} aria-hidden="true" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#B9684D]">
                {category.label}
              </span>
              {isNew && (
                <span className="rounded-full border border-[#DDE5DC] bg-[#DDE5DC]/65 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#192B3A]">
                  New
                </span>
              )}
            </div>

            <h3 className="mt-1 text-base sm:text-[17px] font-bold tracking-tight text-[#192B3A] leading-snug group-hover:text-[#B9684D] transition-colors">
              {title}
            </h3>

            {postedLabel && (
              <p className="mt-1 text-xs text-[#65717C]">{postedLabel}</p>
            )}
          </div>
        </div>

        {/* Structured Metadata Grid */}
        <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 rounded-xl border border-[#E6E2DA]/80 bg-[#F7F5F0]/65 p-3.5 text-xs">
          {tuition.studentClass && (
            <div className="min-w-0">
              <span className="flex items-center gap-1 text-[11px] text-[#65717C]">
                <GraduationCap size={12} aria-hidden="true" className="shrink-0" />
                Class / Board
              </span>
              <p className="mt-0.5 font-semibold text-[#192B3A] truncate">
                Class {tuition.studentClass}
                {tuition.board ? ` · ${tuition.board}` : ""}
              </p>
            </div>
          )}

          {subjects.length > 0 && (
            <div className="min-w-0">
              <span className="flex items-center gap-1 text-[11px] text-[#65717C]">
                <BookOpen size={12} aria-hidden="true" className="shrink-0" />
                Subjects
              </span>
              <p className="mt-0.5 font-semibold text-[#192B3A] truncate">
                {subjects.join(", ")}
              </p>
            </div>
          )}

          <div className="min-w-0">
            <span className="flex items-center gap-1 text-[11px] text-[#65717C]">
              <MapPin size={12} aria-hidden="true" className="shrink-0" />
              Location
            </span>
            <p className="mt-0.5 font-semibold text-[#192B3A] truncate">
              {locationText}
            </p>
          </div>

          {modeLabel && (
            <div className="min-w-0">
              <span className="flex items-center gap-1 text-[11px] text-[#65717C]">
                <Laptop size={12} aria-hidden="true" className="shrink-0" />
                Mode
              </span>
              <p className="mt-0.5 font-semibold text-[#192B3A] truncate">
                {modeLabel}
              </p>
            </div>
          )}

          {tuition.classesPerWeek > 0 && (
            <div className="min-w-0">
              <span className="flex items-center gap-1 text-[11px] text-[#65717C]">
                <CalendarDays size={12} aria-hidden="true" className="shrink-0" />
                Schedule
              </span>
              <p className="mt-0.5 font-semibold text-[#192B3A] truncate">
                {tuition.classesPerWeek} classes / wk
              </p>
            </div>
          )}

          {tuition.preferredTime && (
            <div className="min-w-0">
              <span className="flex items-center gap-1 text-[11px] text-[#65717C]">
                <Clock size={12} aria-hidden="true" className="shrink-0" />
                Timing
              </span>
              <p className="mt-0.5 font-semibold text-[#192B3A] truncate">
                {tuition.preferredTime}
              </p>
            </div>
          )}

          {tuition.preferredTutorGender && tuition.preferredTutorGender !== "any" && (
            <div className="min-w-0">
              <span className="flex items-center gap-1 text-[11px] text-[#65717C]">
                <Users size={12} aria-hidden="true" className="shrink-0" />
                Preference
              </span>
              <p className="mt-0.5 font-semibold text-[#192B3A] capitalize truncate">
                {tuition.preferredTutorGender} tutor
              </p>
            </div>
          )}
        </div>

        {/* Budget Strip */}
        <div className="mt-3.5 flex items-center justify-between gap-2 rounded-xl border border-[#E6E2DA] bg-white px-3.5 py-2.5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#65717C]">
              Monthly Budget
            </p>
            {hasFee ? (
              <p className="mt-0.5 text-lg font-extrabold leading-none tracking-tight text-[#192B3A] tabular-nums">
                ₹{feeAmount.toLocaleString("en-IN")}
                <span className="text-xs font-medium text-[#65717C]"> / month</span>
              </p>
            ) : (
              <p className="mt-0.5 text-sm font-bold text-[#192B3A]">
                Negotiable / Flexible
              </p>
            )}
          </div>

          {tuition.fastCoins > 0 && (
            <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[#E6E2DA] bg-[#F7F5F0] px-2.5 py-1 text-[11px] font-semibold text-[#B9684D]">
              <Coins size={12} aria-hidden="true" />
              {tuition.fastCoins} coins
            </span>
          )}
        </div>

        {/* Description Preview */}
        {description && (
          <div className="mt-3.5">
            <p
              className={`text-xs sm:text-[13px] leading-relaxed text-[#65717C] ${
                expanded ? "" : "line-clamp-2"
              }`}
            >
              {description}
            </p>
            {isLongDesc && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="mt-1 text-xs font-semibold text-[#B9684D] hover:underline cursor-pointer"
              >
                {expanded ? "Show less" : "Read more"}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E6E2DA]/70 pt-4">
        <span className="text-[11px] font-medium tracking-wide text-[#65717C]">
          Ref #{String(tuition._id).slice(-6).toUpperCase()}
        </span>

        <Link
          to={`/tuition/${tuition._id}`}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#192B3A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B9684D]"
        >
          <span>View Details</span>
          <ArrowRight size={13} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
