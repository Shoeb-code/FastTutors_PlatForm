import { GraduationCap } from "lucide-react";
import { SubjectsBook3D } from "./TutorProfile3DIcons";

export default function TutorSubjectsSection({ tutor = {}, sectionCopy }) {
  const subjects = Array.isArray(tutor?.subjects)
    ? tutor.subjects.filter(Boolean)
    : [];
  const classes = Array.isArray(tutor?.classes)
    ? tutor.classes.filter(Boolean)
    : [];
  const expertise = Array.isArray(tutor?.expertise)
    ? tutor.expertise.filter(Boolean)
    : [];

  return (
    <section
      id="subjects"
      aria-labelledby="subjects-expertise-heading"
      className="scroll-mt-32 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs sm:p-8"
    >
      <div className="flex items-center gap-3.5">
        <SubjectsBook3D className="h-11 w-11 shrink-0" />
        <div>
          <h2
            id="subjects-expertise-heading"
            className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
          >
            {sectionCopy?.subjectsTitle || "Subjects & Expertise"}
          </h2>
          <p className="text-xs text-slate-500 sm:text-sm">
            Subjects, grade levels, and boards supported by this tutor
          </p>
        </div>
      </div>

      {subjects.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => (
            <div
              key={subject}
              className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/60 p-4 transition-colors hover:border-indigo-200 hover:bg-indigo-50/30"
            >
              <SubjectsBook3D className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold text-slate-900 sm:text-base">
                  {subject}
                </h3>
                {classes.length > 0 && (
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                    Levels: {classes.slice(0, 3).join(", ")}
                    {classes.length > 3 ? ` +${classes.length - 3}` : ""}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-5 text-sm text-slate-500">
          No subjects listed on this profile yet.
        </p>
      )}

      {(classes.length > 0 || expertise.length > 0) && (
        <div className="mt-6 grid grid-cols-1 gap-5 border-t border-slate-100 pt-5 md:grid-cols-2">
          {classes.length > 0 && (
            <div>
              <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                <GraduationCap className="h-3.5 w-3.5 text-indigo-600" aria-hidden="true" />
                <span>Classes &amp; Grade Levels</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {classes.map((cls) => (
                  <span
                    key={cls}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-800"
                  >
                    {cls}
                  </span>
                ))}
              </div>
            </div>
          )}

          {expertise.length > 0 && (
            <div>
              <p className="mb-2.5 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                Boards &amp; Curriculum Expertise
              </p>
              <div className="flex flex-wrap gap-2">
                {expertise.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-indigo-100 bg-indigo-50/70 px-3 py-1 text-xs font-semibold text-indigo-900"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
