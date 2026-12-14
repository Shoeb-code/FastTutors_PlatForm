import { CalendarDays } from "lucide-react";
import {
  Certificate3D,
  ExperienceTrophy3D,
} from "./TutorProfile3DIcons";

function formatYear(dateStr) {
  if (!dateStr) return null;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.getFullYear();
}

export default function TutorCredentialsSection({ tutor = {}, sectionCopy }) {
  const educationList = Array.isArray(tutor?.education)
    ? tutor.education.filter((e) => e?.degree || e?.institution || e?.specialization)
    : [];

  const experienceYears = Number(tutor?.experience || 0);
  const workList = Array.isArray(tutor?.workExperience)
    ? tutor.workExperience.filter(
        (w) => Boolean(w?.organization?.trim()) || Boolean(w?.role?.trim())
      )
    : [];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
      {/* Qualifications */}
      <section
        id="qualifications"
        aria-labelledby="tutor-qualifications-heading"
        className="scroll-mt-32 rounded-2xl border border-[#E6E2DA] bg-white p-6 sm:p-8"
      >
        <div className="flex items-center gap-3.5">
          <Certificate3D className="h-11 w-11 shrink-0" />
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#B9684D]">
              Academic Background
            </p>
            <h2
              id="tutor-qualifications-heading"
              className="text-xl font-bold tracking-tight text-[#192B3A] sm:text-2xl"
            >
              {sectionCopy?.qualificationsTitle || "Qualifications"}
            </h2>
          </div>
        </div>

        {educationList.length > 0 ? (
          <ol className="mt-6 space-y-4 border-l-2 border-[#E6E2DA] pl-5">
            {educationList.map((edu, index) => (
              <li key={edu._id || index} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-1.5 h-3 w-3 rounded-full border-2 border-[#192B3A] bg-white"
                />
                <div className="rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/65 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-[#192B3A] sm:text-base">
                        {edu.degree || "Academic Qualification"}
                        {edu.specialization ? ` in ${edu.specialization}` : ""}
                      </h3>
                      {edu.institution && (
                        <p className="mt-0.5 text-xs font-medium text-[#65717C] sm:text-sm">
                          {edu.institution}
                        </p>
                      )}
                    </div>

                    {edu.type && (
                      <span className="rounded-full border border-[#DDE5DC] bg-[#DDE5DC]/65 px-2.5 py-0.5 text-[11px] font-semibold text-[#192B3A]">
                        {edu.type}
                      </span>
                    )}
                  </div>

                  {(edu.startYear || edu.endYear || edu.grade) && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs text-[#65717C]">
                      {(edu.startYear || edu.endYear) && (
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays className="h-3.5 w-3.5 text-[#B9684D]" aria-hidden="true" />
                          <span>
                            {edu.startYear || ""}
                            {edu.endYear
                              ? `${edu.startYear ? " – " : ""}${edu.endYear}`
                              : edu.startYear
                              ? " – Present"
                              : ""}
                          </span>
                        </span>
                      )}
                      {edu.grade && (
                        <span className="font-semibold text-[#192B3A]">
                          Grade: {edu.grade}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <div className="mt-6 rounded-xl border border-dashed border-[#E6E2DA] bg-[#F7F5F0]/55 p-6 text-center">
            <p className="text-sm font-medium text-[#65717C]">
              No formal qualification details listed yet.
            </p>
          </div>
        )}
      </section>

      {/* Teaching Experience */}
      <section
        id="experience"
        aria-labelledby="tutor-experience-heading"
        className="scroll-mt-32 rounded-2xl border border-[#E6E2DA] bg-white p-6 sm:p-8"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <ExperienceTrophy3D className="h-11 w-11 shrink-0" />
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#B9684D]">
                Career History
              </p>
              <h2
                id="tutor-experience-heading"
                className="text-xl font-bold tracking-tight text-[#192B3A] sm:text-2xl"
              >
                {sectionCopy?.experienceTitle || "Teaching Experience"}
              </h2>
            </div>
          </div>

          {experienceYears > 0 && (
            <span className="rounded-full border border-[#E6E2DA] bg-[#F7F5F0] px-3 py-1 text-xs font-bold text-[#192B3A]">
              {experienceYears}+ Years
            </span>
          )}
        </div>

        {workList.length > 0 ? (
          <ol className="mt-6 space-y-4 border-l-2 border-[#E6E2DA] pl-5">
            {workList.map((work, index) => {
              const startYear = formatYear(work.startDate);
              const endYear = formatYear(work.endDate);

              return (
                <li key={work._id || index} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-1.5 h-3 w-3 rounded-full border-2 border-[#B9684D] bg-white"
                  />
                  <div className="rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/65 p-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-[#192B3A] sm:text-base">
                          {work.role || "Educator / Tutor"}
                        </h3>
                        {work.organization && (
                          <p className="mt-0.5 text-xs font-medium text-[#65717C] sm:text-sm">
                            {work.organization}
                          </p>
                        )}
                      </div>

                      {work.currentlyWorking && (
                        <span className="rounded-full border border-[#DDE5DC] bg-[#DDE5DC]/65 px-2.5 py-0.5 text-[11px] font-semibold text-[#192B3A]">
                          Current
                        </span>
                      )}
                    </div>

                    {(startYear || endYear || work.currentlyWorking) && (
                      <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs text-[#65717C]">
                        <CalendarDays className="h-3.5 w-3.5 text-[#B9684D]" aria-hidden="true" />
                        <span>
                          {startYear || ""}
                          {work.currentlyWorking
                            ? `${startYear ? " – " : ""}Present`
                            : endYear
                            ? `${startYear ? " – " : ""}${endYear}`
                            : ""}
                        </span>
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        ) : (
          <div className="mt-6 rounded-xl border border-dashed border-[#E6E2DA] bg-[#F7F5F0]/55 p-6 text-center">
            <p className="text-sm font-medium text-[#192B3A]">
              {experienceYears > 0
                ? `${experienceYears}+ years of teaching experience`
                : "No institutional work history listed yet."}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
