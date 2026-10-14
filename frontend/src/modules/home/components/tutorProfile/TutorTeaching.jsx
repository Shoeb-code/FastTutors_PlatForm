import { motion } from "framer-motion";
import {
  BookOpen,
  GraduationCap,
  Laptop,
  MapPin,
  Layers,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export default function TutorTeaching({ tutor = {} }) {
  const subjects = Array.isArray(tutor?.subjects) ? tutor.subjects : [];
  const classes = Array.isArray(tutor?.classes) ? tutor.classes : [];
  const teachingModes = Array.isArray(tutor?.teachingModes) ? tutor.teachingModes : [];
  const expertise = Array.isArray(tutor?.expertise) ? tutor.expertise : [];

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm"
    >
      {/* Header */}
      <div className="border-b border-slate-100 bg-gradient-to-r from-slate-50/80 to-white px-6 py-6 sm:px-8">
        <div className="flex items-center gap-4">
          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-600/20">
            <BookOpen size={24} />
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
              Teaching & Curriculum
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm font-medium text-slate-500">
              Subjects offered, grade levels & instruction modes
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6 p-6 sm:p-8">
        {/* Subjects Grid */}
        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6">
          <div className="mb-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen size={18} className="text-indigo-600" />
              <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                Subjects Offered
              </h3>
            </div>
            <span className="text-xs font-semibold text-slate-400">
              {subjects.length} {subjects.length === 1 ? "Subject" : "Subjects"}
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {subjects.length > 0 ? (
              subjects.map((subject) => (
                <span
                  key={subject}
                  className="rounded-xl border border-indigo-150 bg-white px-4 py-2 text-sm font-bold text-indigo-950 shadow-2xs hover:border-indigo-300 transition-colors"
                >
                  {subject}
                </span>
              ))
            ) : (
              <span className="text-sm font-medium text-slate-500">
                No subjects specified yet.
              </span>
            )}
          </div>
        </div>

        {/* Classes / Grade Levels (NO GREEN) */}
        {classes.length > 0 && (
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6">
            <div className="mb-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <GraduationCap size={18} className="text-indigo-600" />
                <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                  Target Grades & Classes
                </h3>
              </div>
              <span className="text-xs font-semibold text-slate-400">
                School & College
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {classes.map((cls) => (
                <span
                  key={cls}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-800 shadow-2xs"
                >
                  <GraduationCap size={15} className="text-indigo-600" />
                  <span>Grade / Class {cls}</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Teaching Modes (NO GREEN) */}
        {teachingModes.length > 0 && (
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6">
            <div className="mb-3.5 flex items-center gap-2">
              <Layers size={18} className="text-indigo-600" />
              <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                Available Teaching Modes
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {teachingModes.map((mode) => {
                const mLower = mode.toLowerCase();
                const isOnline = mLower.includes("online");
                const isOffline = mLower.includes("offline");

                return (
                  <div
                    key={mode}
                    className={`rounded-2xl border p-4.5 transition-all shadow-2xs ${
                      isOnline
                        ? "border-sky-200 bg-sky-50/70 text-sky-950"
                        : isOffline
                        ? "border-violet-200 bg-violet-50/70 text-violet-950"
                        : "border-indigo-200 bg-indigo-50/70 text-indigo-950"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div
                        className={`flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-xs ${
                          isOnline
                            ? "text-sky-700"
                            : isOffline
                            ? "text-violet-700"
                            : "text-indigo-700"
                        }`}
                      >
                        {isOnline ? (
                          <Laptop size={18} />
                        ) : isOffline ? (
                          <MapPin size={18} />
                        ) : (
                          <Layers size={18} />
                        )}
                      </div>
                      <div>
                        <h4 className="text-sm font-extrabold capitalize">{mode}</h4>
                        <p className="text-[11px] font-medium text-slate-600">
                          {isOnline
                            ? "Live 1-on-1 Interactive"
                            : isOffline
                            ? "In-person at home"
                            : "Flexible combination"}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Primary Expertise / Specialization */}
        {expertise.length > 0 && (
          <div className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-6">
            <div className="mb-3 flex items-center gap-2">
              <Sparkles size={18} className="text-amber-600" />
              <h3 className="font-bold text-amber-950 text-base sm:text-lg">
                Specialized Subject Mastery
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {expertise.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-white px-3.5 py-1.5 text-xs sm:text-sm font-bold text-amber-950 shadow-2xs"
                >
                  <CheckCircle2 size={14} className="text-amber-600" />
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.section>
  );
}