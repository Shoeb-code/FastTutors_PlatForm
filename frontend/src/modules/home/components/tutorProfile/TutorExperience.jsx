import { motion } from "framer-motion";
import {
  Briefcase,
  Building2,
  Calendar,
  Clock,
  Sparkles,
} from "lucide-react";

export default function TutorWorkExperience({ tutor = {} }) {
  // Filter out any blank/unfilled experience objects
  const rawList = Array.isArray(tutor?.workExperience) ? tutor.workExperience : [];
  const validExperience = rawList.filter(
    (w) => Boolean(w?.organization && w.organization.trim()) || Boolean(w?.role && w.role.trim())
  );

  const formatYear = (dateStr) => {
    if (!dateStr) return null;
    const d = new Date(dateStr);
    return isNaN(d.getTime()) ? null : d.getFullYear();
  };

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
            <Briefcase size={24} />
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
              Work & Teaching Experience
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm font-medium text-slate-500">
              Professional history, coaching centers & institutions
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        {validExperience.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 py-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-150/60 text-slate-400">
              <Briefcase size={28} />
            </div>
            <h3 className="mt-3 text-base font-bold text-slate-700">
              Independent Private Mentoring
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              This educator conducts private 1-on-1 and small-group tuition sessions with personalized curricula.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {validExperience.map((work, index) => {
              const startYear = formatYear(work.startDate);
              const endYear = formatYear(work.endDate);

              return (
                <div key={work._id || index} className="relative flex gap-5">
                  {/* Timeline Node (NO GREEN) */}
                  <div className="flex flex-col items-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 shadow-2xs">
                      <Building2 size={20} />
                    </div>
                    {index !== validExperience.length - 1 && (
                      <div className="mt-2 h-full w-[2px] bg-slate-200" />
                    )}
                  </div>

                  {/* Content Card (NO GREEN) */}
                  <div className="flex-1 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 sm:p-6 transition-all hover:bg-white hover:border-indigo-200 hover:shadow-xs">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg sm:text-xl font-black text-slate-900">
                          {work.organization || "Private Institution"}
                        </h3>
                        <p className="mt-1 text-sm font-bold text-indigo-700">
                          {work.role || "Tutor / Mentor"}
                        </p>
                      </div>

                      {/* Duration Badge (NO GREEN) */}
                      {(startYear || work.currentlyWorking) && (
                        <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 shadow-2xs">
                          <Calendar size={13} className="text-indigo-600" />
                          <span>
                            {startYear || ""}{" "}
                            {work.currentlyWorking
                              ? "— Present"
                              : endYear
                              ? `— ${endYear}`
                              : ""}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Currently Working Badge (NO GREEN) */}
                    {work.currentlyWorking && (
                      <div className="mt-3.5">
                        <span className="inline-flex items-center gap-1 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-800">
                          <Clock size={12} />
                          Currently Active Position
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </motion.section>
  );
}