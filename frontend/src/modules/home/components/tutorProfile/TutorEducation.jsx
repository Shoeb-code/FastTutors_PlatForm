import { motion } from "framer-motion";
import {
  GraduationCap,
  School,
  CalendarDays,
  BookOpen,
} from "lucide-react";

export default function TutorEducation({ tutor }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
      className="rounded-3xl border border-slate-200 bg-white shadow-sm"
    >
      {/* Header */}

      <div className="border-b border-slate-100 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100">
            <GraduationCap
              size={22}
              className="text-blue-700"
            />
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Education
            </h2>

            <p className="text-sm text-slate-500">
              Academic Qualifications
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-5">

        {!tutor.education?.length && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 py-10 text-center">
            <GraduationCap
              size={36}
              className="mx-auto text-slate-300"
            />

            <p className="mt-3 text-sm text-slate-500">
              No education details available.
            </p>
          </div>
        )}

        {tutor.education?.map((edu, index) => (
          <motion.div
            key={edu._id || index}
            whileHover={{ y: -2 }}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:border-blue-200 hover:bg-white"
          >
            {/* Top */}

            <div className="flex items-start justify-between gap-3">

              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  {edu.degree}
                </h3>

                <p className="mt-1 text-sm font-bold text-slate-600">
                  {edu.institution}
                </p>
              </div>

              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                #{index + 1}
              </span>

            </div>

            {/* Info */}

            <div className="mt-4 grid gap-3 sm:grid-cols-2">

              <div className="flex items-center gap-2">
                <BookOpen
                  size={17}
                  className="text-blue-600"
                />

                <div>
                  <p className="text-xs text-slate-500">
                    Specialization
                  </p>

                  <p className="text-sm font-medium text-slate-800">
                    {edu.specialization || "General"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <CalendarDays
                  size={17}
                  className="text-emerald-600"
                />

                <div>
                  <p className="text-xs text-slate-500">
                    Duration
                  </p>

                  <p className="text-sm font-medium text-slate-800">
                    {edu.startYear} - {edu.endYear || "Present"}
                  </p>
                </div>
              </div>

            </div>

            {/* Optional Grade */}

            {edu.grade && (
              <div className="mt-4 rounded-xl bg-white px-4 py-3">
                <p className="text-xs text-slate-500">
                  Grade / CGPA
                </p>

                <p className="text-sm font-semibold text-slate-900">
                  {edu.grade}
                </p>
              </div>
            )}
          </motion.div>
        ))}

      </div>
    </motion.section>
  );
}