import { useState } from "react";
import { CheckCircle2, Globe, UserCheck } from "lucide-react";
import {
  EducationCap3D,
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

  const expertise = Array.isArray(tutor?.expertise)
    ? tutor.expertise.filter(Boolean)
    : [];
  const teachingModes = Array.isArray(tutor?.teachingModes)
    ? tutor.teachingModes.filter(Boolean)
    : [];
  const freeDemo = Boolean(tutor?.pricing?.freeDemoClass);
  const totalStudents = Number(tutor?.totalStudents || 0);
  const totalClasses = Number(tutor?.totalClasses || 0);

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
      {/* About the Tutor */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs sm:p-8">
        <div className="flex items-center gap-3.5">
          <EducationCap3D className="h-11 w-11 shrink-0" />
          <div>
            <h2
              id="tutor-about-heading"
              className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
            >
              {sectionCopy?.overviewTitle || "About the Tutor"}
            </h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Background, languages, and profile summary
            </p>
          </div>
        </div>

        <div className="mt-5 max-w-prose">
          {bio ? (
            <>
              <p
                className={`whitespace-pre-line text-[15px] leading-7 text-slate-700 ${
                  !expanded && isLongBio ? "line-clamp-4" : ""
                }`}
              >
                {bio}
              </p>
              {isLongBio && (
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  className="mt-2.5 text-sm font-semibold text-indigo-700 hover:text-indigo-900"
                >
                  {expanded ? "Show Less" : "Read More"}
                </button>
              )}
            </>
          ) : (
            <p className="text-sm leading-relaxed text-slate-500">
              This tutor has not added a detailed written introduction yet.
            </p>
          )}
        </div>

        {(languages.length > 0 || totalStudents > 0 || totalClasses > 0) && (
          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3">
            {languages.length > 0 && (
              <div className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Languages Spoken
                  </p>
                  <p className="mt-0.5 text-sm font-semibold capitalize text-slate-900">
                    {languages.join(", ")}
                  </p>
                </div>
              </div>
            )}

            {totalStudents > 0 && (
              <div className="flex items-start gap-2.5">
                <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Students Taught
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    {totalStudents}
                  </p>
                </div>
              </div>
            )}

            {totalClasses > 0 && (
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Classes Completed
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900">
                    {totalClasses}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Teaching Approach (only when backed by actual tutor fields) */}
      {hasApproachData && (
        <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs sm:p-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3.5">
                <TeachingLaptop3D className="h-11 w-11 shrink-0" />
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">
                    {sectionCopy?.approachTitle || "Teaching Approach"}
                  </h2>
                  <p className="text-xs text-slate-500 sm:text-sm">
                    Supported boards, delivery modes, and session structure
                  </p>
                </div>
              </div>

              {tutor?.teachingApproach?.trim() && (
                <p className="mt-4 max-w-prose text-[15px] leading-7 text-slate-700">
                  {tutor.teachingApproach.trim()}
                </p>
              )}

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {expertise.length > 0 && (
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                    <p className="text-xs font-semibold text-slate-500">
                      Curricula &amp; Boards Covered
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900">
                      {expertise.join(", ")}
                    </p>
                  </div>
                )}

                {teachingModes.length > 0 && (
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-4">
                    <p className="text-xs font-semibold text-slate-500">
                      Instruction Format
                    </p>
                    <p className="mt-1 text-sm font-semibold capitalize text-slate-900">
                      {teachingModes.join(" / ")} Sessions
                    </p>
                  </div>
                )}

                {freeDemo && (
                  <div className="rounded-xl border border-indigo-200/80 bg-indigo-50/60 p-4 sm:col-span-2">
                    <p className="text-xs font-semibold text-indigo-800">
                      Introductory Demo Class
                    </p>
                    <p className="mt-1 text-sm text-slate-700">
                      This tutor offers a complimentary introductory demo session before starting regular classes.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex flex-col items-center justify-center rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/70 via-white to-blue-50/60 p-6 text-center lg:col-span-4">
              <SubjectsBook3D className="h-16 w-16" />
              <p className="mt-3 text-sm font-semibold text-slate-900">
                Curriculum-Aligned Coaching
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Focused on subjects and boards listed directly in this profile.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
