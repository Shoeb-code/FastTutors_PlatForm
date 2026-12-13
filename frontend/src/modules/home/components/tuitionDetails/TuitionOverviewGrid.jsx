import { useState } from "react";
import { Lock, Mail, Phone, ShieldCheck } from "lucide-react";
import {
  BudgetWallet3D,
  ClassCap3D,
  LocationPin3D,
  ScheduleCalendar3D,
  StudentsUsers3D,
  SubjectBook3D,
  TeachingMode3D,
  TimingClock3D,
} from "./Tuition3DIcons";

function formatModeLabel(mode) {
  if (!mode) return null;
  const lower = String(mode).toLowerCase();
  if (lower === "online") return "Online";
  if (lower === "offline") return "Offline (Home Tuition)";
  if (lower === "both") return "Online & Offline";
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

function formatBudgetValue(tuition) {
  const feeAmount = Number(tuition?.fee || 0);
  if (feeAmount > 0) {
    const unit = tuition?.feeUnit || tuition?.feeType;
    const base = `₹${feeAmount.toLocaleString("en-IN")} / ${unit || "month"}`;
    return tuition?.isNegotiable ? `${base} (Negotiable)` : base;
  }
  return tuition?.isNegotiable ? "Negotiable" : null;
}

function formatStartDate(dateStr) {
  if (!dateStr) return null;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatClassLabel(studentClass) {
  if (!studentClass) return null;
  const trimmed = String(studentClass).trim();
  return /^class\b/i.test(trimmed) ? trimmed : `Class ${trimmed}`;
}

export default function TuitionOverviewGrid({
  tuition,
  subjects = [],
  locationText,
  contactUnlocked,
}) {
  const [descExpanded, setDescExpanded] = useState(false);

  const modeLabel = formatModeLabel(tuition?.teachingMode);
  const startDateText = formatStartDate(tuition?.startDate);
  const budgetValue = formatBudgetValue(tuition);
  const classLabel = formatClassLabel(tuition?.studentClass);

  const glanceItems = [
    subjects.length > 0 && {
      key: "subject",
      icon: SubjectBook3D,
      label: "Subject",
      value: subjects.join(", "),
    },
    classLabel && {
      key: "class",
      icon: ClassCap3D,
      label: "Class / Grade",
      value: tuition?.board ? `${classLabel} (${tuition.board})` : classLabel,
    },
    tuition?.numberOfStudents && {
      key: "students",
      icon: StudentsUsers3D,
      label: "Number of Students",
      value: `${tuition.numberOfStudents} ${
        Number(tuition.numberOfStudents) === 1 ? "Student" : "Students"
      }`,
    },
    modeLabel && {
      key: "mode",
      icon: TeachingMode3D,
      label: "Teaching Mode",
      value: modeLabel,
    },
    locationText && {
      key: "location",
      icon: LocationPin3D,
      label: "Location",
      value: locationText,
    },
    tuition?.classesPerWeek && {
      key: "days",
      icon: ScheduleCalendar3D,
      label: "Preferred Days",
      value: `${tuition.classesPerWeek} ${
        Number(tuition.classesPerWeek) === 1 ? "session" : "sessions"
      } per week`,
    },
    tuition?.preferredTime && {
      key: "timing",
      icon: TimingClock3D,
      label: "Preferred Timing",
      value: tuition.preferredTime,
    },
    tuition?.duration && {
      key: "duration",
      icon: TimingClock3D,
      label: "Duration",
      value: tuition.duration,
    },
    budgetValue && {
      key: "budget",
      icon: BudgetWallet3D,
      label: "Budget",
      value: budgetValue,
    },
  ].filter(Boolean);

  const rawDescription = tuition?.description?.trim() || "";
  const isLongDescription = rawDescription.length > 260;
  const descriptionParagraphs = rawDescription
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  const studentNeedsList = [
    subjects.length > 0 && {
      label: "Required Subjects",
      value: subjects.join(", "),
    },
    classLabel && {
      label: "Student Academic Level",
      value: tuition?.board ? `${classLabel} · ${tuition.board}` : classLabel,
    },
    tuition?.qualificationRequired && {
      label: "Tutor Qualification Preference",
      value: tuition.qualificationRequired,
    },
    tuition?.experienceRequired && {
      label: "Experience Preference",
      value: tuition.experienceRequired,
    },
    (modeLabel || tuition?.preferredTutorGender) && {
      label: "Teaching Preferences",
      value: [
        modeLabel,
        tuition?.preferredTutorGender
          ? String(tuition.preferredTutorGender).toLowerCase() === "any"
            ? "Any gender"
            : `${
                String(tuition.preferredTutorGender).charAt(0).toUpperCase() +
                String(tuition.preferredTutorGender).slice(1)
              } tutor preferred`
          : null,
      ]
        .filter(Boolean)
        .join(" · "),
    },
    (tuition?.classesPerWeek || tuition?.preferredTime || startDateText) && {
      label: "Schedule & Availability",
      value: [
        tuition?.classesPerWeek ? `${tuition.classesPerWeek} classes / week` : null,
        tuition?.preferredTime || null,
        startDateText ? `Starting ${startDateText}` : null,
      ]
        .filter(Boolean)
        .join(" · "),
    },
    tuition?.address?.fullAddress && {
      label: "Tuition Address",
      value: tuition.address.fullAddress,
    },
    (tuition?.address?.area ||
      tuition?.address?.city ||
      tuition?.address?.state ||
      tuition?.address?.pincode) && {
      label: "Area & Pincode",
      value: [
        tuition?.address?.area,
        tuition?.address?.city,
        tuition?.address?.state,
        tuition?.address?.pincode,
      ]
        .filter(Boolean)
        .join(", "),
    },
  ].filter(Boolean);

  return (
    <div className="divide-y divide-slate-200/80">
      {glanceItems.length > 0 && (
        <section aria-labelledby="tuition-glance-heading" className="py-7">
          <h2
            id="tuition-glance-heading"
            className="text-[19px] font-semibold tracking-tight text-[#1E1B4B] sm:text-[21px]"
          >
            Tuition at a Glance
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {glanceItems.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.key}
                  className="flex items-start gap-3.5 border-b border-slate-100 pb-4 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:[&:nth-last-child(-n+3)]:border-b-0"
                >
                  <IconComp className="h-10 w-10 shrink-0 shadow-2xs" />
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium text-slate-500">
                      {item.label}
                    </p>
                    <p className="mt-0.5 break-words text-[14.5px] font-semibold text-slate-900">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {descriptionParagraphs.length > 0 && (
        <section aria-labelledby="about-requirement-heading" className="py-7">
          <h2
            id="about-requirement-heading"
            className="text-[19px] font-semibold tracking-tight text-[#1E1B4B] sm:text-[21px]"
          >
            About This Requirement
          </h2>

          <div
            className={`mt-3.5 max-w-2xl space-y-3 text-[15.5px] leading-7 text-slate-700 ${
              !descExpanded && isLongDescription ? "line-clamp-4" : ""
            }`}
          >
            {descriptionParagraphs.map((paragraph, index) => {
              const isBullet = /^[-*•]\s+/.test(paragraph);
              if (isBullet) {
                return (
                  <p key={index} className="pl-4 text-slate-700">
                    — {paragraph.replace(/^[-*•]\s+/, "")}
                  </p>
                );
              }
              return <p key={index}>{paragraph}</p>;
            })}
          </div>

          {isLongDescription && (
            <button
              type="button"
              onClick={() => setDescExpanded((prev) => !prev)}
              className="mt-2.5 text-sm font-semibold text-indigo-700 hover:text-indigo-900"
            >
              {descExpanded ? "Show Less" : "Read More"}
            </button>
          )}
        </section>
      )}

      {studentNeedsList.length > 0 && (
        <section aria-labelledby="student-needs-heading" className="py-7">
          <h2
            id="student-needs-heading"
            className="text-[19px] font-semibold tracking-tight text-[#1E1B4B] sm:text-[21px]"
          >
            What the Student Needs
          </h2>

          <dl className="mt-5 grid grid-cols-1 gap-x-10 gap-y-4 md:grid-cols-2">
            {studentNeedsList.map((row) => (
              <div
                key={row.label}
                className="flex flex-col border-b border-slate-100 pb-3.5"
              >
                <dt className="text-[12.5px] font-medium text-slate-500">
                  {row.label}
                </dt>
                <dd className="mt-1 text-[14.5px] font-semibold text-slate-900">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section aria-labelledby="contact-access-heading" className="py-7">
        <div className="rounded-[18px] border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 text-slate-700">
                {contactUnlocked ? (
                  <ShieldCheck className="h-5 w-5 text-indigo-600" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Lock className="h-5 w-5 text-slate-600" strokeWidth={1.75} aria-hidden="true" />
                )}
              </div>
              <div>
                <h2
                  id="contact-access-heading"
                  className="text-[15px] font-semibold text-slate-950"
                >
                  Parent Contact Details
                </h2>
                <p className="mt-0.5 text-[13.5px] text-slate-600">
                  {contactUnlocked
                    ? "Parent phone and email have been unlocked for your tutor account."
                    : "Parent phone number and email remain private until unlocked through Express Interest."}
                </p>
              </div>
            </div>

            <span
              className={`inline-flex w-fit shrink-0 items-center rounded-lg border px-2.5 py-1 text-xs font-medium ${
                contactUnlocked
                  ? "border-indigo-200 bg-indigo-50 text-indigo-700"
                  : "border-slate-200 bg-slate-100 text-slate-700"
              }`}
            >
              {contactUnlocked ? "Unlocked" : "Protected"}
            </span>
          </div>

          {contactUnlocked && tuition?.parent && (
            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-4 sm:grid-cols-3">
              {tuition.parent.name && (
                <div>
                  <p className="text-[12px] font-medium text-slate-500">
                    Parent Name
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-900">
                    {tuition.parent.name}
                  </p>
                </div>
              )}

              {tuition.parent.phone && (
                <div>
                  <p className="text-[12px] font-medium text-slate-500">
                    Phone Number
                  </p>
                  <a
                    href={`tel:${tuition.parent.phone}`}
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-700 hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>{tuition.parent.phone}</span>
                  </a>
                </div>
              )}

              {tuition.parent.email && (
                <div className="min-w-0">
                  <p className="text-[12px] font-medium text-slate-500">
                    Email Address
                  </p>
                  <a
                    href={`mailto:${tuition.parent.email}`}
                    className="mt-1 inline-flex max-w-full items-center gap-1.5 truncate text-sm font-medium text-indigo-700 hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <span className="truncate">{tuition.parent.email}</span>
                  </a>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
