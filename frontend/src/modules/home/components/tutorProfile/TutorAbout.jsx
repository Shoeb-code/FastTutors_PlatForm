import { motion } from "framer-motion";
import {
  User,
  Sparkles,
  Globe,
  Award,
} from "lucide-react";

export default function TutorAbout({ tutor = {} }) {
  // Parse languages whether they arrive as an array or comma-separated string
  const languageList = Array.isArray(tutor?.languages)
    ? tutor.languages.filter(Boolean)
    : typeof tutor?.languages === "string"
    ? tutor.languages.split(",").map((l) => l.trim()).filter(Boolean)
    : [];

  const experience = tutor?.experience;
  const bio = tutor?.bio;
  const teachingModes = Array.isArray(tutor?.teachingModes) ? tutor.teachingModes : [];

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
            <User size={24} />
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
              About the Tutor
            </h2>
            <p className="mt-0.5 text-xs sm:text-sm font-medium text-slate-500">
              Background, teaching philosophy & language proficiencies
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-6 p-6 sm:p-8">
        {/* Bio / Introduction */}
        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 sm:p-7">
          <div className="mb-3.5 flex items-center gap-2">
            <Sparkles size={20} className="text-indigo-600" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              Professional Introduction
            </h3>
          </div>

          <p className="text-base leading-relaxed text-slate-700 sm:text-lg sm:leading-8">
            {bio || "This tutor hasn't added a detailed bio yet."}
          </p>
        </div>

        {/* Core Attributes Grid (NO GREEN) */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Experience Card */}
          {experience > 0 && (
            <div className="group rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 transition-all duration-300 hover:border-indigo-200 hover:shadow-md">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition-colors duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                  <Award size={24} />
                </div>

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Teaching Experience
                  </p>
                  <h3 className="mt-1 text-2xl sm:text-3xl font-black text-slate-900">
                    {experience}+ Years
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-500">
                    Dedicated subject coaching & structured mentoring.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Languages Spoken (NO GREEN) */}
          <div className="group rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 transition-all duration-300 hover:border-indigo-200 hover:shadow-md">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition-colors duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                <Globe size={24} />
              </div>

              <div className="flex-1">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Languages Spoken
                </p>

                <div className="mt-2.5 flex flex-wrap gap-2">
                  {languageList.length > 0 ? (
                    languageList.map((lang, idx) => (
                      <span
                        key={idx}
                        className="rounded-xl border border-indigo-150 bg-indigo-50/70 px-3 py-1 text-xs sm:text-sm font-bold text-indigo-950 capitalize"
                      >
                        {lang}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm font-medium text-slate-500">
                      English, Hindi
                    </span>
                  )}
                </div>

                <p className="mt-2 text-xs sm:text-sm text-slate-500">
                  Comfortable instructing in the listed languages.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}