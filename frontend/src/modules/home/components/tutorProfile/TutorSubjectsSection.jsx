import { GraduationCap } from "lucide-react";
import { SubjectsBook3D } from "./TutorProfile3DIcons";
import { getTuitionSubjectVisual } from "../../utils/tuitionSubjectVisual";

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
      className="scroll-mt-32 rounded-2xl border border-[#E6E2DA] bg-white p-6 sm:p-8"
    >
      <div className="flex items-center gap-3.5">
        <SubjectsBook3D className="h-11 w-11 shrink-0" />
        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#B9684D]">
            Areas of Focus
          </p>
          <h2
            id="subjects-expertise-heading"
            className="text-xl font-bold tracking-tight text-[#192B3A] sm:text-2xl"
          >
            {sectionCopy?.subjectsTitle || "Subjects & Expertise"}
          </h2>
        </div>
      </div>

      {subjects.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((subject) => {
            const visual = getTuitionSubjectVisual([subject]);
            return (
              <div
                key={subject}
                className="flex items-center gap-3.5 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/65 p-3.5 transition-colors hover:border-[#192B3A]/35 hover:bg-white"
              >
                <img
                  src={visual.image}
                  alt={visual.alt}
                  width={96}
                  height={96}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-12 shrink-0 rounded-xl border border-[#E6E2DA] bg-white object-cover"
                />
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-[#192B3A] sm:text-[15px]">
                    {subject}
                  </h3>
                  {classes.length > 0 && (
                    <p className="mt-0.5 truncate text-xs text-[#65717C]">
                      Levels: {classes.slice(0, 3).join(", ")}
                      {classes.length > 3 ? ` +${classes.length - 3}` : ""}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="mt-5 text-sm text-[#65717C]">
          No subjects listed on this profile yet.
        </p>
      )}

      {(classes.length > 0 || expertise.length > 0) && (
        <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#E6E2DA] pt-5 md:grid-cols-2">
          {classes.length > 0 && (
            <div>
              <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#65717C]">
                <GraduationCap className="h-3.5 w-3.5 text-[#B9684D]" aria-hidden="true" />
                <span>Classes &amp; Grade Levels</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {classes.map((cls) => (
                  <span
                    key={cls}
                    className="rounded-lg border border-[#E6E2DA] bg-white px-3 py-1 text-xs font-semibold text-[#192B3A]"
                  >
                    {cls}
                  </span>
                ))}
              </div>
            </div>
          )}

          {expertise.length > 0 && (
            <div>
              <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#65717C]">
                Boards &amp; Curriculum Expertise
              </p>
              <div className="flex flex-wrap gap-2">
                {expertise.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[#DDE5DC] bg-[#DDE5DC]/60 px-3 py-1 text-xs font-semibold text-[#192B3A]"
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
