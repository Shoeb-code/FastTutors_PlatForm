import { useState } from "react";
import { Lock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import {
  BudgetWallet3D,
  ClassCap3D,
  LocationPin3D,
  OverviewNotes3D,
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

function SectionHeading({ id, icon: IconComp, eyebrow, title }) {
  return (
    <div className="flex items-center gap-3.5">
      <IconComp className="h-11 w-11 shrink-0" />
      <div>
        <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#B9684D]">
          {eyebrow}
        </p>
        <h2
          id={id}
          className="text-lg font-bold tracking-tight text-[#192B3A] sm:text-xl"
        >
          {title}
        </h2>
      </div>
    </div>
  );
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

  const learningItems = [
    subjects.length > 0 && {
      key: "subject",
      icon: SubjectBook3D,
      label: "Subject",
      value: subjects.join(", "),
    },
    classLabel && {
      key: "class",
      icon: ClassCap3D,
      label: "Class / Academic Level",
      value: tuition?.board ? `${classLabel} · ${tuition.board}` : classLabel,
    },
    tuition?.numberOfStudents && {
      key: "students",
      icon: StudentsUsers3D,
      label: "Students",
      value: `${tuition.numberOfStudents} ${
        Number(tuition.numberOfStudents) === 1 ? "Student" : "Students"
      }`,
    },
    budgetValue && {
      key: "budget",
      icon: BudgetWallet3D,
      label: "Monthly Budget",
      value: budgetValue,
    },
  ].filter(Boolean);

  const rawDescription = tuition?.description?.trim() || "";
  const isLongDescription = rawDescription.length > 260;
  const descriptionParagraphs = rawDescription
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  const scheduleItems = [
    modeLabel && {
      key: "mode",
      icon: TeachingMode3D,
      label: "Teaching Mode",
      value: modeLabel,
    },
    tuition?.classesPerWeek && {
      key: "frequency",
      icon: ScheduleCalendar3D,
      label: "Session Frequency",
      value: `${tuition.classesPerWeek} ${
        Number(tuition.classesPerWeek) === 1 ? "session" : "sessions"
      } / week`,
    },
    tuition?.preferredTime && {
      key: "time",
      icon: TimingClock3D,
      label: "Preferred Time",
      value: tuition.preferredTime,
    },
    tuition?.duration && {
      key: "duration",
      icon: TimingClock3D,
      label: "Session Duration",
      value: tuition.duration,
    },
    startDateText && {
      key: "start",
      icon: ScheduleCalendar3D,
      label: "Start Date",
      value: startDateText,
    },
  ].filter(Boolean);

  const localityRows = [
    tuition?.address?.area && {
      label: "Locality / Area",
      value: tuition.address.area,
    },
    tuition?.address?.city && {
      label: "City",
      value: tuition.address.city,
    },
    tuition?.address?.state && {
      label: "State",
      value: tuition.address.state,
    },
    tuition?.address?.pincode && {
      label: "Pincode",
      value: tuition.address.pincode,
    },
  ].filter(Boolean);

  const tutorRequirements = [
    tuition?.qualificationRequired && {
      label: "Qualification",
      value: tuition.qualificationRequired,
    },
    tuition?.experienceRequired && {
      label: "Experience Required",
      value: tuition.experienceRequired,
    },
    tuition?.preferredTutorGender && {
      label: "Tutor Preference",
      value:
        String(tuition.preferredTutorGender).toLowerCase() === "any"
          ? "Open to any tutor"
          : `${
              String(tuition.preferredTutorGender).charAt(0).toUpperCase() +
              String(tuition.preferredTutorGender).slice(1)
            } tutor preferred`,
    },
  ].filter(Boolean);

  return (
    <div className="divide-y divide-[#E6E2DA]">
      {/* 1. Learning Requirements */}
      {learningItems.length > 0 && (
        <section aria-labelledby="learning-req-heading" className="py-7">
          <SectionHeading
            id="learning-req-heading"
            icon={SubjectBook3D}
            eyebrow="Academic Scope"
            title="Learning Requirements"
          />

          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
            {learningItems.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.key}
                  className="flex items-start gap-3.5 border-b border-[#E6E2DA]/60 pb-4 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0"
                >
                  <IconComp className="h-10 w-10 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#65717C]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 break-words text-[15px] font-semibold text-[#192B3A]">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 2. Tuition Overview */}
      {descriptionParagraphs.length > 0 && (
        <section aria-labelledby="tuition-overview-heading" className="py-7">
          <SectionHeading
            id="tuition-overview-heading"
            icon={OverviewNotes3D}
            eyebrow="Notes from Parent"
            title="Tuition Overview"
          />

          <div
            className={`mt-5 max-w-2xl space-y-3 text-[15px] leading-7 text-[#65717C] ${
              !descExpanded && isLongDescription ? "line-clamp-4" : ""
            }`}
          >
            {descriptionParagraphs.map((paragraph, index) => {
              const isBullet = /^[-*•]\s+/.test(paragraph);
              if (isBullet) {
                return (
                  <p key={index} className="flex items-start gap-2.5 text-[#192B3A]">
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B9684D]"
                      aria-hidden="true"
                    />
                    <span>{paragraph.replace(/^[-*•]\s+/, "")}</span>
                  </p>
                );
              }
              return (
                <p key={index} className="text-[#192B3A]">
                  {paragraph}
                </p>
              );
            })}
          </div>

          {isLongDescription && (
            <button
              type="button"
              onClick={() => setDescExpanded((prev) => !prev)}
              className="mt-2.5 text-xs font-semibold text-[#B9684D] hover:underline cursor-pointer"
            >
              {descExpanded ? "Show Less" : "Read More"}
            </button>
          )}
        </section>
      )}

      {/* 3. Schedule & Preferences */}
      {scheduleItems.length > 0 && (
        <section aria-labelledby="schedule-pref-heading" className="py-7">
          <SectionHeading
            id="schedule-pref-heading"
            icon={ScheduleCalendar3D}
            eyebrow="Timing & Format"
            title="Schedule & Preferences"
          />

          <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {scheduleItems.map((item) => {
              const IconComp = item.icon;
              return (
                <div
                  key={item.key}
                  className="flex items-start gap-3.5 border-b border-[#E6E2DA]/60 pb-4 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0 lg:[&:nth-last-child(-n+3)]:border-b-0"
                >
                  <IconComp className="h-10 w-10 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#65717C]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 break-words text-[15px] font-semibold text-[#192B3A]">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. Location */}
      {(localityRows.length > 0 || locationText) && (
        <section aria-labelledby="tuition-location-heading" className="py-7">
          <SectionHeading
            id="tuition-location-heading"
            icon={LocationPin3D}
            eyebrow="Service Area"
            title="Location"
          />

          <div className="mt-5 rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0]/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-5 w-5 shrink-0 text-[#B9684D]" strokeWidth={1.9} aria-hidden="true" />
                <p className="text-base font-bold text-[#192B3A]">
                  {locationText || "Location available upon request"}
                </p>
              </div>
              {modeLabel && (
                <span className="rounded-full border border-[#DDE5DC] bg-[#DDE5DC]/65 px-3 py-1 text-xs font-semibold text-[#192B3A]">
                  {modeLabel}
                </span>
              )}
            </div>

            {localityRows.length > 0 && (
              <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-[#E6E2DA] pt-4 sm:grid-cols-4">
                {localityRows.map((row) => (
                  <div key={row.label} className="min-w-0">
                    <dt className="text-[11px] font-medium uppercase tracking-wider text-[#65717C]">
                      {row.label}
                    </dt>
                    <dd className="mt-0.5 truncate text-sm font-semibold text-[#192B3A]">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </section>
      )}

      {/* 5. Tutor Requirements */}
      {tutorRequirements.length > 0 && (
        <section aria-labelledby="tutor-req-heading" className="py-7">
          <SectionHeading
            id="tutor-req-heading"
            icon={ClassCap3D}
            eyebrow="Eligibility"
            title="Tutor Requirements"
          />

          <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
            {tutorRequirements.map((row) => (
              <div
                key={row.label}
                className="flex flex-col border-b border-[#E6E2DA]/60 pb-3.5 last:border-b-0 sm:[&:nth-last-child(-n+2)]:border-b-0"
              >
                <dt className="text-xs font-medium text-[#65717C]">{row.label}</dt>
                <dd className="mt-1 text-[15px] font-semibold text-[#192B3A]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* 6. Parent Contact Access (Preserves Protected / Unlocked workflow) */}
      <section aria-labelledby="contact-access-heading" className="py-7">
        <div className="rounded-2xl border border-[#E6E2DA] bg-white p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                  contactUnlocked
                    ? "border-[#DDE5DC] bg-[#DDE5DC]/65 text-[#192B3A]"
                    : "border-[#E6E2DA] bg-[#F7F5F0] text-[#B9684D]"
                }`}
              >
                {contactUnlocked ? (
                  <ShieldCheck className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                ) : (
                  <Lock className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                )}
              </div>
              <div>
                <h2
                  id="contact-access-heading"
                  className="text-base font-bold text-[#192B3A]"
                >
                  Parent Contact Details
                </h2>
                <p className="mt-0.5 text-[13.5px] text-[#65717C]">
                  {contactUnlocked
                    ? "Parent phone and email have been unlocked for your tutor account."
                    : "Private contact details and exact street address remain protected until unlocked via Express Interest."}
                </p>
              </div>
            </div>

            <span
              className={`inline-flex w-fit shrink-0 items-center rounded-full border px-3 py-1 text-xs font-semibold ${
                contactUnlocked
                  ? "border-[#DDE5DC] bg-[#DDE5DC]/75 text-[#192B3A]"
                  : "border-[#E6E2DA] bg-[#F7F5F0] text-[#65717C]"
              }`}
            >
              {contactUnlocked ? "Unlocked" : "Protected"}
            </span>
          </div>

          {contactUnlocked && tuition?.parent && (
            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#E6E2DA] pt-4 sm:grid-cols-3">
              {tuition.parent.name && (
                <div>
                  <p className="text-xs font-medium text-[#65717C]">Parent Name</p>
                  <p className="mt-1 text-sm font-semibold text-[#192B3A]">
                    {tuition.parent.name}
                  </p>
                </div>
              )}

              {tuition.parent.phone && (
                <div>
                  <p className="text-xs font-medium text-[#65717C]">Phone Number</p>
                  <a
                    href={`tel:${tuition.parent.phone}`}
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B9684D] hover:underline"
                  >
                    <Phone className="h-3.5 w-3.5" strokeWidth={1.9} aria-hidden="true" />
                    <span>{tuition.parent.phone}</span>
                  </a>
                </div>
              )}

              {tuition.parent.email && (
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#65717C]">Email Address</p>
                  <a
                    href={`mailto:${tuition.parent.email}`}
                    className="mt-1 inline-flex max-w-full items-center gap-1.5 truncate text-sm font-semibold text-[#B9684D] hover:underline"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                    <span className="truncate">{tuition.parent.email}</span>
                  </a>
                </div>
              )}

              {tuition.address?.fullAddress && (
                <div className="sm:col-span-3">
                  <p className="text-xs font-medium text-[#65717C]">Full Address</p>
                  <p className="mt-1 text-sm font-semibold text-[#192B3A]">
                    {tuition.address.fullAddress}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
