import { useState } from "react";
import { CheckCircle2, Globe, UserCheck } from "lucide-react";
import {
  Certificate3D,
  EducationCap3D,
  ExperienceTrophy3D,
  LocationPin3D,
  SubjectsBook3D,
  TeachingLaptop3D,
} from "./TutorProfile3DIcons";

export default function TutorOverviewSection({ tutor = {}, sectionCopy }) {
  const [expanded, setExpanded] = useState(false);

  const bio = tutor?.bio?.trim() || "";
  const isLongBio = bio.length > 260;
  const languages = Array.isArray(tutor?.languages)
    ? tutor.languages.filter(Boolean)
    : typeof tutor?.languages === "string"
    ? tutor.languages
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const subjects = Array.isArray(tutor?.subjects)
    ? tutor.subjects.filter(Boolean)
    : [];
  const expertise = Array.isArray(tutor?.expertise)
    ? tutor.expertise.filter(Boolean)
    : [];
  const teachingModes = Array.isArray(tutor?.teachingModes)
    ? tutor.teachingModes.filter(Boolean)
    : [];
  const freeDemo = Boolean(tutor?.pricing?.freeDemoClass);
  const experience = Number(tutor?.experience || 0);
  const totalStudents = Number(tutor?.totalStudents || 0);
  const totalClasses = Number(tutor?.totalClasses || 0);

  const educationList = Array.isArray(tutor?.education)
    ? tutor.education.filter((e) => e?.degree || e?.institution)
    : [];
  const qualificationLabel =
    educationList.length > 0
      ? [educationList[0].degree, educationList[0].specialization]
          .filter(Boolean)
          .join(" · ")
      : null;

  const locationCity = tutor?.location?.city || tutor?.location?.country || null;

  const highlights = [
    experience > 0 && {
      key: "exp",
      icon: ExperienceTrophy3D,
      label: "Teaching Experience",
      value: `${experience}+ Years`,
    },
    subjects.length > 0 && {
      key: "subjects",
      icon: SubjectsBook3D,
      label: "Subjects Covered",
      value:
        subjects.length > 2
          ? `${subjects.slice(0, 2).join(", ")} +${subjects.length - 2}`
          : subjects.join(", "),
    },
    qualificationLabel && {
      key: "qual",
      icon: Certificate3D,
      label: "Qualification",
      value: qualificationLabel,
    },
    teachingModes.length > 0 && {
      key: "mode",
      icon: TeachingLaptop3D,
      label: "Teaching Mode",
      value: teachingModes
        .map((m) => m.charAt(0).toUpperCase() + m.slice(1))
        .join(" & "),
    },
    locationCity && {
      key: "loc",
      icon: LocationPin3D,
      label: "Location",
      value: locationCity,
    },
  ]
    .filter(Boolean)
    .slice(0, 4);

  const hasApproachData =
    Boolean(tutor?.teachingApproach?.trim()) ||
    expertise.length > 0 ||
    teachingModes.length > 0 ||
    freeDemo;

  return (
    <section
      id="overview"
      aria-labelledby="tutor-about-heading"
      className="scroll-mt-32 space-y-8"
    >
      {/* Compact Visual Highlights Row */}
      {highlights.length > 0 && (
        <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0]/65 p-4 sm:grid-cols-2 sm:p-5 lg:grid-cols-4">
          {highlights.map((item) => {
            const IconComp = item.icon;
            return (
              <div
                key={item.key}
                className="flex items-center gap-3.5 rounded-xl border border-[#E6E2DA]/80 bg-white px-4 py-3.5"
              >
                <IconComp className="h-11 w-11 shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#65717C]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 truncate text-sm font-bold text-[#192B3A]">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* About the Tutor */}
      <div className="rounded-2xl border border-[#E6E2DA] bg-white p-6 sm:p-8">
        <div className="flex items-center gap-3.5">
          <EducationCap3D className="h-11 w-11 shrink-0" />
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#B9684D]">
              Biography
            </p>
            <h2
              id="tutor-about-heading"
              className="text-xl font-bold tracking-tight text-[#192B3A] sm:text-2xl"
            >
              {sectionCopy?.overviewTitle || "About the Tutor"}
            </h2>
          </div>
        </div>

        <div className="mt-5 max-w-prose">
          {bio ? (
            <>
              <p
                className={`whitespace-pre-line text-[15px] leading-7 text-[#192B3A]/90 ${
                  !expanded && isLongBio ? "line-clamp-5" : ""
                }`}
              >
                {bio}
              </p>
              {isLongBio && (
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  className="mt-3 text-xs font-semibold text-[#B9684D] hover:underline cursor-pointer"
                >
                  {expanded ? "Show Less" : "Read More"}
                </button>
              )}
            </>
          ) : (
            <p className="text-sm leading-relaxed text-[#65717C]">
              This tutor has not added a detailed written introduction yet.
            </p>
          )}
        </div>

        {(languages.length > 0 || totalStudents > 0 || totalClasses > 0) && (
          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#E6E2DA] pt-5 sm:grid-cols-3">
            {languages.length > 0 && (
              <div className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#B9684D]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#65717C]">
                    Languages Spoken
                  </p>
                  <p className="mt-0.5 text-sm font-semibold capitalize text-[#192B3A]">
                    {languages.join(", ")}
                  </p>
                </div>
              </div>
            )}

            {totalStudents > 0 && (
              <div className="flex items-start gap-2.5">
                <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#B9684D]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#65717C]">
                    Students Taught
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#192B3A]">
                    {totalStudents}
                  </p>
                </div>
              </div>
            )}

            {totalClasses > 0 && (
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B9684D]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-[#65717C]">
                    Classes Completed
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[#192B3A]">
                    {totalClasses}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Teaching Approach */}
      {hasApproachData && (
        <div className="rounded-2xl border border-[#E6E2DA] bg-white p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3.5">
                <TeachingLaptop3D className="h-11 w-11 shrink-0" />
                <div>
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#B9684D]">
                    Methodology
                  </p>
                  <h2 className="text-xl font-bold tracking-tight text-[#192B3A] sm:text-2xl">
                    {sectionCopy?.approachTitle || "Teaching Approach"}
                  </h2>
                </div>
              </div>

              {tutor?.teachingApproach?.trim() && (
                <p className="mt-4 max-w-prose text-[15px] leading-7 text-[#192B3A]/90">
                  {tutor.teachingApproach.trim()}
                </p>
              )}

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {expertise.length > 0 && (
                  <div className="rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/70 p-4">
                    <p className="text-xs font-medium text-[#65717C]">
                      Curricula &amp; Specialties
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#192B3A]">
                      {expertise.join(", ")}
                    </p>
                  </div>
                )}

                {teachingModes.length > 0 && (
                  <div className="rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/70 p-4">
                    <p className="text-xs font-medium text-[#65717C]">
                      Instruction Format
                    </p>
                    <p className="mt-1 text-sm font-semibold capitalize text-[#192B3A]">
                      {teachingModes.join(" / ")} Sessions
                    </p>
                  </div>
                )}

                {freeDemo && (
                  <div className="rounded-xl border border-[#DDE5DC] bg-[#DDE5DC]/45 p-4 sm:col-span-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#192B3A]">
                      Introductory Demo Class
                    </p>
                    <p className="mt-1 text-sm text-[#192B3A]">
                      This tutor offers a complimentary introductory demo session before starting regular classes.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] p-6 text-center lg:col-span-4">
              <SubjectsBook3D className="h-14 w-14" />
              <p className="mt-3 text-sm font-bold text-[#192B3A]">
                Structured Subject Support
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#65717C]">
                Sessions align to the academic levels, subjects, and preferences listed on this profile.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
