import { motion } from "framer-motion";
import {
  GraduationCap,
  Building2,
  CalendarDays,
  BookOpen,
  Award,
} from "lucide-react";

export default function TutorEducation({ tutor = {} }) {
  const educationList = Array.isArray(tutor?.education) ? tutor.education : [];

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
            <GraduationCap size={24} />
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
              Education & Qualifications
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm font-medium text-slate-500">
              Academic credentials, degrees & university institutions
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-6 sm:p-8">
        {educationList.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 py-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-150/60 text-slate-400">
              <GraduationCap size={28} />
            </div>
            <h3 className="mt-3 text-base font-bold text-slate-700">
              No formal education details listed
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-500">
              Degree credentials have not been provided yet.
            </p>
          </div>
        ) : (
          educationList.map((edu, index) => (
            <motion.div
              key={edu._id || index}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 sm:p-6 transition-all hover:border-indigo-200 hover:bg-white hover:shadow-xs"
            >
              {/* Header of Item */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                    <Building2 size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-slate-900">
                      {edu.degree}
                      {edu.specialization && (
                        <span className="text-slate-600 font-semibold text-base sm:text-lg">
                          {" "}
                          in {edu.specialization}
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-sm font-bold text-slate-600">
                      {edu.institution || "Recognized College / University"}
                    </p>
                  </div>
                </div>

                {/* Level / Year Badge (NO GREEN) */}
                <div className="flex items-center gap-2">
                  {edu.type && (
                    <span className="rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                      {edu.type}
                    </span>
                  )}
                  {(edu.startYear || edu.endYear) && (
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-700 shadow-2xs">
                      <CalendarDays size={13} className="text-indigo-600" />
                      <span>
                        {edu.startYear || ""}{" "}
                        {edu.endYear ? `— ${edu.endYear}` : "— Present"}
                      </span>
                    </span>
                  )}
                </div>
              </div>

              {/* Additional Details */}
              {(edu.grade || edu.specialization) && (
                <div className="mt-4 flex flex-wrap gap-3 pt-3 border-t border-slate-200/60 text-xs sm:text-sm">
                  {edu.specialization && (
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <BookOpen size={14} className="text-indigo-600" />
                      <span>Specialization: <strong className="text-slate-800">{edu.specialization}</strong></span>
                    </div>
                  )}
                  {edu.grade && (
                    <div className="flex items-center gap-1.5 text-slate-600">
                      <Award size={14} className="text-amber-600" />
                      <span>Grade: <strong className="text-slate-800">{edu.grade}</strong></span>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          ))
        )}
      </div>
    </motion.section>
  );
}