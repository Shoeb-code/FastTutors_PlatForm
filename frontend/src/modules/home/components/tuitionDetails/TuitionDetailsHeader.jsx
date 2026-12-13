import { Link } from "react-router-dom";
import {
  BookOpen,
  CalendarDays,
  GraduationCap,
  House,
  MapPin,
  Monitor,
  Share2,
} from "lucide-react";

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

export function TuitionBreadcrumbBar({ onShare }) {
  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4">
      <nav aria-label="Breadcrumb" className="min-w-0">
        <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-slate-500">
          <li>
            <Link
              to="/"
              className="transition-colors hover:text-slate-900 focus:outline-none focus-visible:underline"
            >
              Home
            </Link>
          </li>
          <li aria-hidden="true" className="text-slate-300">
            /
          </li>
          <li>
            <Link
              to="/recent-tuitions"
              className="transition-colors hover:text-slate-900 focus:outline-none focus-visible:underline"
            >
              Recent Tuitions
            </Link>
          </li>
          <li aria-hidden="true" className="text-slate-300">
            /
          </li>
          <li aria-current="page" className="font-medium text-slate-900">
            Details
          </li>
        </ol>
      </nav>

      <button
        type="button"
        onClick={onShare}
        aria-label="Share this tuition requirement"
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
      >
        <Share2 className="h-3.5 w-3.5 text-slate-500" strokeWidth={1.75} aria-hidden="true" />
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
  const refId = tuition?._id ? String(tuition._id).slice(-8).toUpperCase() : null;
  const descriptionSummary = tuition?.description?.trim();

  const statusText = tuition?.status
    ? String(tuition.status).charAt(0).toUpperCase() +
      String(tuition.status).slice(1)
    : null;

  return (
    <header className="border-b border-slate-200/80 pb-7">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="text-[11px] font-semibold tracking-[0.12em] text-indigo-700 uppercase">
          TUITION OPPORTUNITY
        </span>

        {statusText && (
          <span className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
            {statusText}
          </span>
        )}
      </div>

      <h1 className="mt-3 text-[27px] leading-[1.2] font-semibold tracking-[-0.025em] text-[#1E1B4B] sm:text-[34px] lg:text-[38px]">
        {title}
      </h1>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[14px] text-slate-700">
        {subjects.length > 0 && (
          <div className="inline-flex items-center gap-2">
            <BookOpen className="h-4 w-4 shrink-0 text-blue-600" strokeWidth={1.75} aria-hidden="true" />
            <span className="font-medium text-slate-900">
              {subjects.join(", ")}
            </span>
          </div>
        )}

        {classLabel && (
          <div className="inline-flex items-center gap-2">
            <GraduationCap className="h-4 w-4 shrink-0 text-violet-600" strokeWidth={1.75} aria-hidden="true" />
            <span>
              {classLabel}
              {tuition?.board ? ` · ${tuition.board}` : ""}
            </span>
          </div>
        )}

        {locationText && (
          <div className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4 shrink-0 text-rose-500" strokeWidth={1.75} aria-hidden="true" />
            <span>{locationText}</span>
          </div>
        )}

        {modeInfo && ModeIcon && (
          <div className="inline-flex items-center gap-2">
            <ModeIcon className="h-4 w-4 shrink-0 text-indigo-600" strokeWidth={1.75} aria-hidden="true" />
            <span>{modeInfo.text}</span>
          </div>
        )}
      </div>

      {descriptionSummary && (
        <p className="mt-4 max-w-2xl line-clamp-2 text-[14.5px] leading-relaxed text-slate-600">
          {descriptionSummary}
        </p>
      )}

      {(postedDate || refId) && (
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12.5px] text-slate-500">
          {postedDate && (
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.75} aria-hidden="true" />
              <span>Posted {postedDate}</span>
            </span>
          )}
          {refId && (
            <span className="font-mono text-[12px] text-slate-500">
              Ref #{refId}
            </span>
          )}
        </div>
      )}
    </header>
  );
}
