import { motion } from "framer-motion";
import {
  User,
  GraduationCap,
  Languages,
  Sparkles,
  BookOpenCheck,
} from "lucide-react";

export default function TutorAbout({ tutor = {} }) {
  // Parse languages whether they arrive as an array or comma-separated string
  const languageList = Array.isArray(tutor?.languages)
    ? tutor.languages
    : typeof tutor?.languages === "string"
    ? tutor.languages.split(",").map((l) => l.trim())
    : [];

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm"
    >
      {/* --- HEADER --- */}
      <div className="border-b border-slate-100 px-6 py-6 sm:px-8 sm:py-7">
        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-100 sm:h-18 sm:w-18">
            <User size={32} />
          </div>

          <div>
            <h2 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              About Tutor
            </h2>
            <p className="mt-1 text-base font-medium text-slate-500">
              Learn more about the tutor and their teaching background.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-8 p-6 sm:p-8">
        {/* --- BIO / INTRODUCTION --- */}
        <div className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-6 sm:p-7">
          <div className="mb-4 flex items-center gap-2.5">
            <Sparkles size={22} className="text-indigo-600" />
            <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
              Introduction
            </h3>
          </div>

          <p className="text-base leading-relaxed text-slate-700 sm:text-lg sm:leading-8">
            {tutor?.bio || "This tutor hasn't added a bio yet."}
          </p>
        </div>

        {/* --- STATS GRID --- */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          
          {/* Experience */}
          <div className="group rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-300 hover:border-indigo-200 hover:shadow-md">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition-colors duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                <GraduationCap size={28} />
              </div>

              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-slate-400">
                  Teaching Experience
                </p>
                <h3 className="mt-1 text-3xl font-black text-slate-900 sm:text-4xl">
                  {tutor?.experience || 0}+ Years
                </h3>
                <p className="mt-2 text-sm leading-normal text-slate-500">
                  Helping students achieve better academic results.
                </p>
              </div>
            </div>
          </div>

          {/* Languages */}
          <div className="group rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-300 hover:border-emerald-200 hover:shadow-md">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                <Languages size={28} />
              </div>

              <div className="flex-1">
                <p className="text-sm font-bold uppercase tracking-wider text-slate-400">
                  Languages Spoken
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {languageList.length > 0 ? (
                    languageList.map((lang, idx) => (
                      <span
                        key={idx}
                        className="rounded-xl border border-emerald-200 bg-emerald-50/80 px-3.5 py-1 text-sm font-bold text-emerald-900"
                      >
                        {lang}
                      </span>
                    ))
                  ) : (
                    <span className="text-base font-medium text-slate-500">
                      Not specified
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm leading-normal text-slate-500">
                  Comfortable communicating across these languages.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* --- TEACHING METHODOLOGY --- */}
        <div className="rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/60 via-slate-50 to-indigo-50/20 p-6 sm:p-7">
          <div className="flex items-center gap-2.5">
            <BookOpenCheck size={22} className="text-indigo-600" />
            <h3 className="text-lg font-bold text-slate-900 sm:text-xl">
              Teaching Approach
            </h3>
          </div>
          <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-lg sm:leading-8">
            {tutor?.teachingMethodology ||
              "Focuses on conceptual clarity, practical examples, active problem-solving, regular assessments, and customized study plans to ensure constant progress."}
          </p>
        </div>
      </div>
    </motion.section>
  );
}