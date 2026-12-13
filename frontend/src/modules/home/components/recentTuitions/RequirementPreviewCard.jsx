import { Link } from "react-router-dom";
import {
  ArrowRight,
  Atom,
  BookOpen,
  Calculator,
  Code2,
  FlaskConical,
  GraduationCap,
  Laptop,
  MapPin,
} from "lucide-react";

import maths3d from "../../../../assets/recentTuitions/maths-3d.jpg";
import physics3d from "../../../../assets/recentTuitions/physics-3d.jpg";
import science3d from "../../../../assets/recentTuitions/science-3d.jpg";
import english3d from "../../../../assets/recentTuitions/english-3d.jpg";
import coding3d from "../../../../assets/recentTuitions/coding-3d.jpg";
import general3d from "../../../../assets/recentTuitions/general-3d.jpg";

function getSubjectVisual(subjects = []) {
  const joined = subjects.join(" ").toLowerCase();

  if (/(math|maths|mathematics|algebra|geometry|calculus|trigonometry|stat)/.test(joined)) {
    return {
      image: maths3d,
      alt: "3D Mathematics tuition illustration with notebook, sphere, pyramid, compass, and ruler",
      icon: Calculator,
      categoryLabel: "Mathematics",
    };
  }
  if (/(physics|mechanics|optics|thermodynamics)/.test(joined)) {
    return {
      image: physics3d,
      alt: "3D Physics tuition illustration with prism, pendulum spheres, and orbital rings",
      icon: Atom,
      categoryLabel: "Physics",
    };
  }
  if (/(science|chemistry|biology|botany|zoology|organic|inorganic)/.test(joined)) {
    return {
      image: science3d,
      alt: "3D Science tuition illustration with laboratory flasks, molecular model, and leaf",
      icon: FlaskConical,
      categoryLabel: "Science",
    };
  }
  if (/(english|hindi|french|spanish|german|language|grammar|literature|writing)/.test(joined)) {
    return {
      image: english3d,
      alt: "3D Language Arts tuition illustration with clothbound book, fountain pen, and index cards",
      icon: BookOpen,
      categoryLabel: "Languages",
    };
  }
  if (/(coding|computer|python|java|mern|programming|web|javascript|c\+\+|software)/.test(joined)) {
    return {
      image: coding3d,
      alt: "3D Computer Science tuition illustration with laptop and modular code blocks",
      icon: Code2,
      categoryLabel: "Computing",
    };
  }

  return {
    image: general3d,
    alt: "3D Academic tuition illustration with graduation cap, stacked books, and desk lamp",
    icon: GraduationCap,
    categoryLabel: "Academic",
  };
}

function RequirementPreviewSkeleton() {
  return (
    <div
      className="rounded-[20px] border border-[#E6E2DA] bg-[#F7F5F0]/75 p-2.5 sm:p-3"
      aria-hidden="true"
    >
      <div className="flex flex-col overflow-hidden rounded-2xl border border-[#E6E2DA] bg-white sm:flex-row">
        <div className="h-44 w-full shrink-0 bg-[#F7F5F0] sm:h-[224px] sm:w-44 lg:w-[192px]" />
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="h-3 w-28 rounded bg-[#F7F5F0]" />
              <div className="h-5 w-14 rounded-full bg-[#F7F5F0]" />
            </div>
            <div className="mt-2.5 h-5 w-4/5 rounded bg-[#F7F5F0]" />
            <div className="mt-4 space-y-2.5">
              <div className="h-6 w-3/4 rounded-lg bg-[#F7F5F0]" />
              <div className="h-6 w-2/3 rounded-lg bg-[#F7F5F0]" />
              <div className="h-6 w-1/2 rounded-lg bg-[#F7F5F0]" />
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-[#E6E2DA]/70 pt-3">
            <div className="h-6 w-24 rounded bg-[#F7F5F0]" />
            <div className="h-10 w-28 rounded-xl bg-[#F7F5F0]" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RequirementPreviewCard({ tuition, loading = false }) {
  if (loading) {
    return <RequirementPreviewSkeleton />;
  }

  if (!tuition) {
    return (
      <div className="rounded-[20px] border border-[#E6E2DA] bg-[#F7F5F0]/75 p-2.5 sm:p-3">
        <div className="flex flex-col overflow-hidden rounded-2xl border border-[#E6E2DA] bg-white sm:flex-row">
          <div className="relative h-44 w-full shrink-0 overflow-hidden bg-[#F7F5F0] sm:h-auto sm:min-h-[210px] sm:w-44 lg:w-[192px]">
            <img
              src={general3d}
              alt="3D Academic tuition illustration"
              width={720}
              height={720}
              loading="eager"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col justify-center p-4 sm:p-5">
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#B9684D]">
              REQUIREMENT PREVIEW
            </span>
            <p className="mt-2 text-base font-bold text-[#192B3A]">
              Explore tuition opportunities
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#65717C]">
              Adjust your search or filters to preview matching requirements.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const subjects = Array.isArray(tuition.subject)
    ? tuition.subject.map((s) => String(s).trim()).filter(Boolean)
    : tuition.subject
    ? [String(tuition.subject).trim()]
    : [];

  const visual = getSubjectVisual(subjects);
  const SubjectIcon = visual.icon;

  const primarySubject = subjects[0] || visual.categoryLabel;
  const title = tuition.studentClass
    ? `Class ${tuition.studentClass} ${primarySubject}`
    : `${primarySubject} Tuition`;

  const subjectLine = [
    tuition.studentClass ? `Class ${tuition.studentClass}` : null,
    subjects.length > 0 ? subjects.slice(0, 2).join(", ") : visual.categoryLabel,
  ]
    .filter(Boolean)
    .join(" · ");

  const locationParts = [tuition.address?.area, tuition.address?.city].filter(Boolean);
  const locationText =
    locationParts.length > 0
      ? locationParts.join(", ")
      : tuition.teachingMode === "online"
      ? "Online"
      : "Location available inside";

  const modeLabel =
    tuition.teachingMode === "both"
      ? "Online & Offline"
      : tuition.teachingMode
      ? tuition.teachingMode.charAt(0).toUpperCase() + tuition.teachingMode.slice(1)
      : null;

  const feeAmount = Number(tuition.fee || 0);
  const hasFee = feeAmount > 0;
  const topTag = tuition.board || visual.categoryLabel;

  return (
    <div className="rounded-[20px] border border-[#E6E2DA] bg-[#F7F5F0]/75 p-2.5 sm:p-3">
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6E2DA] bg-white shadow-[0_12px_32px_-16px_rgba(25,43,58,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#192B3A]/35 hover:shadow-[0_18px_38px_-16px_rgba(25,43,58,0.16)] sm:flex-row">
        {/* Visual Subject Showcase */}
        <div className="relative h-44 w-full shrink-0 overflow-hidden border-b border-[#E6E2DA]/80 bg-[#F7F5F0] sm:h-auto sm:min-h-[216px] sm:w-44 sm:border-b-0 sm:border-r lg:w-[192px] xl:w-[206px]">
          <img
            src={visual.image}
            alt={visual.alt}
            width={720}
            height={720}
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />

          <div
            className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6E2DA] bg-white/95 text-[#B9684D] shadow-[0_4px_12px_rgba(25,43,58,0.08)]"
            aria-hidden="true"
          >
            <SubjectIcon size={20} strokeWidth={1.9} />
          </div>
        </div>

        {/* Concise Scannable Content */}
        <div className="flex min-w-0 flex-1 flex-col justify-between p-4 sm:p-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#B9684D]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B9684D]" aria-hidden="true" />
                Requirement Preview
              </span>
              <span className="shrink-0 rounded-full border border-[#E6E2DA] bg-[#F7F5F0] px-2.5 py-0.5 text-[11px] font-semibold text-[#192B3A]">
                {topTag}
              </span>
            </div>

            <h2 className="mt-2 line-clamp-2 text-base font-bold leading-snug tracking-tight text-[#192B3A] sm:text-lg">
              {title}
            </h2>

            {/* Compact Icon-Led Metadata */}
            <div className="mt-3.5 space-y-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F7F5F0] text-[#B9684D]"
                  aria-hidden="true"
                >
                  <GraduationCap size={15} />
                </span>
                <span className="truncate text-xs font-medium text-[#192B3A]">
                  {subjectLine}
                </span>
              </div>

              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F7F5F0] text-[#192B3A]"
                  aria-hidden="true"
                >
                  <MapPin size={15} />
                </span>
                <span className="truncate text-xs font-medium text-[#65717C]">
                  {locationText}
                </span>
              </div>

              {modeLabel && (
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#DDE5DC]/60 text-[#192B3A]"
                    aria-hidden="true"
                  >
                    <Laptop size={15} />
                  </span>
                  <span className="truncate text-xs font-medium text-[#65717C]">
                    {modeLabel}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Budget & Primary Action */}
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E6E2DA]/75 pt-3">
            <div className="min-w-0">
              {hasFee ? (
                <p className="text-lg font-extrabold leading-none tracking-tight text-[#192B3A] tabular-nums">
                  ₹{feeAmount.toLocaleString("en-IN")}
                  <span className="text-xs font-medium text-[#65717C]"> /mo</span>
                </p>
              ) : (
                <p className="text-sm font-bold text-[#192B3A]">Flexible</p>
              )}
            </div>

            <Link
              to={`/tuition/${tuition._id}`}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-xl bg-[#192B3A] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B9684D]"
            >
              <span>View Details</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
