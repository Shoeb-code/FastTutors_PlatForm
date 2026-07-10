import { motion } from "framer-motion";

import {
  BriefcaseBusiness,
  Calendar,
  Building2,
} from "lucide-react";

export default function TutorWorkExperience({ tutor }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm lg:p-7"
    >
      {/* Header */}

      <div className="flex items-center gap-3">

        <div className="rounded-2xl bg-emerald-50 p-3">

          <BriefcaseBusiness
            size={22}
            className="text-emerald-600"
          />

        </div>

        <div>

          <h2 className="text-2xl font-black text-slate-900">
            Work Experience
          </h2>

          <p className="text-sm text-slate-500">
            Professional teaching journey
          </p>

        </div>

      </div>

      {/* Empty State */}

      {!tutor.workExperience?.length && (

        <div className="mt-8 rounded-2xl bg-slate-50 p-6 text-center text-slate-500">

          No work experience added yet.

        </div>

      )}

      {/* Timeline */}

      <div className="mt-8 space-y-6">

        {tutor.workExperience?.map((work, index) => (

          <div
            key={work._id || index}
            className="relative flex gap-5"
          >

            {/* Timeline */}

            <div className="flex flex-col items-center">

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100">

                <Building2
                  size={20}
                  className="text-emerald-600"
                />

              </div>

              {index !== tutor.workExperience.length - 1 && (

                <div className="mt-2 h-full w-[2px] bg-slate-200" />

              )}

            </div>

            {/* Content */}

            <div className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 p-5">

              <div className="flex flex-wrap items-start justify-between gap-3">

                <div>

                  <h3 className="text-lg font-bold text-slate-900">

                    {work.organization}

                  </h3>

                  <p className="mt-1 text-slate-600">

                    {work.role || "Tutor"}

                  </p>

                </div>

                <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700">

                  <Calendar size={15} />

                  {new Date(work.startDate).getFullYear()} -{" "}

                  {work.currentlyWorking
                    ? "Present"
                    : new Date(work.endDate).getFullYear()}

                </div>

              </div>

              {work.currentlyWorking && (

                <div className="mt-4">

                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-700">

                    Currently Working

                  </span>

                </div>

              )}

            </div>

          </div>

        ))}

      </div>

    </motion.section>
  );
}