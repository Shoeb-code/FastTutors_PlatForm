import { Link } from "react-router-dom";
import {
  BookOpen,
  CalendarDays,
  GraduationCap,
  House,
  IndianRupee,
  MapPin,
  Monitor,
  Share2,
} from "lucide-react";
import { getTuitionSubjectVisual } from "../../utils/tuitionSubjectVisual";

function getModeLabel(mode) {
  if (!mode) return null;
  const lower = String(mode).toLowerCase();
  if (lower === "online") return { text: "Online", Icon: Monitor };
  if (lower === "offline") return { text: "Home Tuition", Icon: House };
  if (lower === "both") return { text: "Online & Home", Icon: Monitor };
  return {
    text: lower.charAt(0).toUpperCase() + lower.slice(1),
    Icon: Monitor,
  };
}

function formatClassLabel(studentClass) {
  if (!studentClass) return null;
  const trimmed = String(studentClass).trim();
  return /^class\b/i.test(trimmed) ? trimmed : `Class ${trimmed}`;
}

function formatHeroBudget(tuition) {
  const feeAmount = Number(tuition?.fee || 0);
  if (feeAmount > 0) {
    const unit = tuition?.feeUnit || tuition?.feeType;
    return `₹${feeAmount.toLocaleString("en-IN")} / ${unit || "month"}`;
  }
  return tuition?.isNegotiable ? "Negotiable" : null;
}

export function TuitionBreadcrumbBar({ onShare }) {
  return (
    <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E2DA] pb-4">
      <nav aria-label="Breadcrumb" className="min-w-0">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-[13px] text-[#65717C]">
          <li>
            <Link
              to="/"
              className="transition-colors hover:text-[#192B3A] focus:outline-none focus-visible:underline"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="text-[#E6E2DA]">
            /
          </li>
          <li>
            <Link
              to="/recent-tuitions"
              className="transition-colors hover:text-[#192B3A] focus:outline-none focus-visible:underline"
            >
              Recent Tuitions
            </Link>
          </li>
          <li aria-hidden="true" className="text-[#E6E2DA]">
            /
          </li>
          <li aria-current="page" className="font-semibold text-[#192B3A]">
            Details
          </li>
        </ol>
      </nav>

      <button
        type="button"
        onClick={onShare}
        aria-label="Share this tuition requirement"
        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#E6E2DA] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A] hover:bg-[#F7F5F0] cursor-pointer"
      >
        <Share2 className="h-3.5 w-3.5 text-[#B9684D]" strokeWidth={1.9} aria-hidden="true" />
        <span>Share</span>
      </button>
    </div>
  );
}

export default function TuitionDetailsHeader({
  tuition,
  title,
  subjects = [],
  locationText,
  postedDate,
}) {
  const modeInfo = getModeLabel(tuition?.teachingMode);
  const ModeIcon = modeInfo?.Icon;
  const classLabel = formatClassLabel(tuition?.studentClass);
  const budgetLabel = formatHeroBudget(tuition);
  const refId = tuition?._id ? String(tuition._id).slice(-8).toUpperCase() : null;

  const statusText = tuition?.status
    ? String(tuition.status).charAt(0).toUpperCase() +
      String(tuition.status).slice(1)
    : null;

  const visual = getTuitionSubjectVisual(subjects);
  const SubjectBadgeIcon = visual.icon;

  return (
    <header className="border-b border-[#E6E2DA] pb-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
        {/* Subject-Matched 3D Visual */}
        <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] sm:h-44 sm:w-44 lg:h-48 lg:w-48">
          <img
            src={visual.image}
            alt={visual.alt}
            width={720}
            height={720}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6E2DA] bg-white/95 text-[#B9684D] shadow-xs"
            aria-hidden="true"
          >
            <SubjectBadgeIcon className="h-5 w-5" strokeWidth={1.9} />
          </div>
        </div>

        {/* Hero Identity & Compact Icon-Led Metadata */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#B9684D]">
              <span className="h-[2px] w-4 bg-[#B9684D]" aria-hidden="true" />
              TUITION OPPORTUNITY
            </span>

            {statusText && (
              <span className="rounded-full border border-[#DDE5DC] bg-[#DDE5DC]/65 px-2.5 py-0.5 text-[11px] font-semibold text-[#192B3A]">
                {statusText}
              </span>
            )}
          </div>

          <h1 className="mt-2.5 text-2xl font-bold leading-[1.18] tracking-[-0.025em] text-[#192B3A] sm:text-3xl lg:text-[2.15rem]">
            {title}
          </h1>

          {/* Visual Metadata Pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            {subjects.length > 0 && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/75 px-3 py-1.5 text-xs sm:text-[13px]">
                <BookOpen className="h-4 w-4 shrink-0 text-[#B9684D]" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-semibold text-[#192B3A]">
                  {subjects.join(", ")}
                </span>
              </div>
            )}

            {classLabel && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/75 px-3 py-1.5 text-xs sm:text-[13px]">
                <GraduationCap className="h-4 w-4 shrink-0 text-[#192B3A]" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-medium text-[#192B3A]">
                  {classLabel}
                  {tuition?.board ? ` · ${tuition.board}` : ""}
                </span>
              </div>
            )}

            {locationText && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/75 px-3 py-1.5 text-xs sm:text-[13px]">
                <MapPin className="h-4 w-4 shrink-0 text-[#B9684D]" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-medium text-[#192B3A]">{locationText}</span>
              </div>
            )}

            {modeInfo && ModeIcon && (
              <div className="inline-flex items-center gap-2 rounded-xl border border-[#DDE5DC] bg-[#DDE5DC]/50 px-3 py-1.5 text-xs sm:text-[13px]">
                <ModeIcon className="h-4 w-4 shrink-0 text-[#192B3A]" strokeWidth={1.9} aria-hidden="true" />
                <span className="font-medium text-[#192B3A]">{modeInfo.text}</span>
              </div>
            )}

            {budgetLabel && (
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#192B3A]/20 bg-white px-3 py-1.5 text-xs sm:text-[13px]">
                <IndianRupee className="h-3.5 w-3.5 shrink-0 text-[#B9684D]" strokeWidth={2.1} aria-hidden="true" />
                <span className="font-bold text-[#192B3A] tabular-nums">
                  {budgetLabel.replace(/^₹/, "")}
                </span>
              </div>
            )}
          </div>

          {(postedDate || refId) && (
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#65717C]">
              {postedDate && (
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3.5 w-3.5 text-[#B9684D]" strokeWidth={1.8} aria-hidden="true" />
                  <span>Posted {postedDate}</span>
                </span>
              )}
              {refId && (
                <span className="font-mono text-[11.5px] text-[#65717C]">
                  Ref #{refId}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
