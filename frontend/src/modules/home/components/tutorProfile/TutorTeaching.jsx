import { motion } from "framer-motion";
import {
  BookOpen,
  GraduationCap,
  MonitorSmartphone,
  BadgeCheck,
} from "lucide-react";

export default function TutorTeaching({ tutor }) {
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
            <BookOpen
              size={22}
              className="text-blue-700"
            />
          </div>

          <div>
            <h2 className="text-xl font-black text-slate-900">
              Teaching Information
            </h2>

            <p className="text-sm text-slate-500">
              Subjects, classes & expertise
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-5">

        {/* Subjects */}

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">

          <div className="mb-3 flex items-center gap-2">
            <BookOpen
              size={18}
              className="text-blue-600"
            />
            <h3 className="font-semibold text-slate-900">
              Subjects
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {tutor.subjects?.length ? (
              tutor.subjects.map((subject) => (
                <span
                  key={subject}
                  className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700"
                >
                  {subject}
                </span>
              ))
            ) : (
              <span className="text-sm text-slate-500">
                Not Available
              </span>
            )}
          </div>
        </div>

        {/* Classes */}

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">

          <div className="mb-3 flex items-center gap-2">
            <GraduationCap
              size={18}
              className="text-emerald-600"
            />
            <h3 className="font-semibold text-slate-900">
              Classes
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {tutor.classes?.length ? (
              tutor.classes.map((cls) => (
                <span
                  key={cls}
                  className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700"
                >
                  Class {cls}
                </span>
              ))
            ) : (
              <span className="text-sm text-slate-500">
                Not Available
              </span>
            )}
          </div>
        </div>

        {/* Teaching Modes */}

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">

          <div className="mb-3 flex items-center gap-2">
            <MonitorSmartphone
              size={18}
              className="text-purple-600"
            />
            <h3 className="font-semibold text-slate-900">
              Teaching Modes
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {tutor.teachingModes?.length ? (
              tutor.teachingModes.map((mode) => (
                <span
                  key={mode}
                  className="rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold capitalize text-purple-700"
                >
                  {mode}
                </span>
              ))
            ) : (
              <span className="text-sm text-slate-500">
                Not Available
              </span>
            )}
          </div>
        </div>

        {/* Expertise */}

        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">

          <div className="mb-3 flex items-center gap-2">
            <BadgeCheck
              size={18}
              className="text-orange-600"
            />
            <h3 className="font-semibold text-slate-900">
              Expertise
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {tutor.expertise?.length ? (
              tutor.expertise.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700"
                >
                  {item}
                </span>
              ))
            ) : (
              <span className="text-sm text-slate-500">
                Not Available
              </span>
            )}
          </div>
        </div>

      </div>
    </motion.section>
  );
}