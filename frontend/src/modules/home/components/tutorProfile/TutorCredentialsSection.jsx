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
      {/* QUALIFICATIONS */}
      <section
        id="qualifications"
        aria-labelledby="tutor-qualifications-heading"
        className="scroll-mt-32 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs sm:p-8"
      >
        <div className="flex items-center gap-3.5">
          <Certificate3D className="h-11 w-11 shrink-0" />
          <div>
            <h2
              id="tutor-qualifications-heading"
              className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
            >
              {sectionCopy?.qualificationsTitle || "Qualifications"}
            </h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Academic degrees &amp; certifications
            </p>
          </div>
        </div>

        {educationList.length > 0 ? (
          <ol className="mt-6 space-y-5 border-l-2 border-indigo-100 pl-5">
            {educationList.map((edu, index) => (
              <li key={edu._id || index} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-1.5 h-3 w-3 rounded-full border-2 border-indigo-600 bg-white"
                />
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                        {edu.degree || "Academic Qualification"}
                        {edu.specialization ? ` in ${edu.specialization}` : ""}
                      </h3>
                      {edu.institution && (
                        <p className="mt-0.5 text-xs font-medium text-slate-600 sm:text-sm">
                          {edu.institution}
                        </p>
                      )}
                    </div>

                    {edu.type && (
                      <span className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                        {edu.type}
                      </span>
                    )}
                  </div>

                  {(edu.startYear || edu.endYear || edu.grade) && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                      {(edu.startYear || edu.endYear) && (
                        <span className="inline-flex items-center gap-1">
                          <CalendarDays className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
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
                        <span className="font-medium text-slate-700">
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
          <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center">
            <p className="text-sm font-medium text-slate-600">
              No formal qualification details listed yet.
            </p>
          </div>
        )}
      </section>

      {/* TEACHING EXPERIENCE */}
      <section
        id="experience"
        aria-labelledby="tutor-experience-heading"
        className="scroll-mt-32 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs sm:p-8"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <ExperienceTrophy3D className="h-11 w-11 shrink-0" />
            <div>
              <h2
                id="tutor-experience-heading"
                className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
              >
                {sectionCopy?.experienceTitle || "Teaching Experience"}
              </h2>
              <p className="text-xs text-slate-500 sm:text-sm">
                Years in teaching &amp; institutional background
              </p>
            </div>
          </div>

          {experienceYears > 0 && (
            <span className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900">
              {experienceYears}+ Years
            </span>
          )}
        </div>

        {workList.length > 0 ? (
          <ol className="mt-6 space-y-5 border-l-2 border-amber-200/80 pl-5">
            {workList.map((work, index) => {
              const startYear = formatYear(work.startDate);
              const endYear = formatYear(work.endDate);

              return (
                <li key={work._id || index} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-1.5 h-3 w-3 rounded-full border-2 border-amber-500 bg-white"
                  />
                  <div className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                          {work.role || "Educator / Tutor"}
                        </h3>
                        {work.organization && (
                          <p className="mt-0.5 text-xs font-medium text-slate-600 sm:text-sm">
                            {work.organization}
                          </p>
                        )}
                      </div>

                      {work.currentlyWorking && (
                        <span className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-700">
                          Current
                        </span>
                      )}
                    </div>

                    {(startYear || endYear || work.currentlyWorking) && (
                      <p className="mt-2.5 inline-flex items-center gap-1 text-xs text-slate-500">
                        <CalendarDays className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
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
          <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center">
            <p className="text-sm font-medium text-slate-700">
              {experienceYears > 0
                ? `${experienceYears}+ years of teaching experience`
                : "No institutional work history listed yet."}
            </p>
            {tutor?.expertise?.length > 0 && (
              <p className="mt-1.5 text-xs text-slate-500">
                Areas listed: {tutor.expertise.join(", ")}
              </p>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
