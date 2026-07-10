import { motion } from "framer-motion";
import {
  User,
  GraduationCap,
  Languages,
  Sparkles,
} from "lucide-react";

export default function TutorAbout({ tutor }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
    >
      {/* Header */}
      <div className="border-b border-slate-100 px-5 py-5 sm:px-7">

        <div className="flex items-center gap-4">

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-lg">
            <User size={26} />
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              About Tutor
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Learn more about the tutor and their teaching journey.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-8 p-5 sm:p-7">
        {/* Bio */}

        <div className="rounded-2xl border border-slate-100 bg-gradient-to-br from-slate-100 to-white p-4 sm:p-5">

          <div className="mb-4 flex items-center gap-2">
            <Sparkles
              size={18}
              className="text-blue-600"
            />

            <h3 className="font-bold text-slate-700">
              Introduction
            </h3>
          </div>

          <p className="text-sm leading-7 sm:text-base sm:leading-8 text-slate-600">
            {tutor.bio || "This tutor hasn't added an introduction yet."}
          </p>
        </div>

        {/* Stats */}
       <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

          {/* Experience */}
          <div className="group rounded-3xl border border-purple-300 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">

            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-purple-100">
                <GraduationCap
                  size={20}
                  className="text-purple-700"
                />
              </div>

              <div>
                <p className="text-sm font-bold text-purple-500">
                  Teaching Experience
                </p>

                <h3 className="mt-1 text-2xl font-black text-purple-700">
                  {tutor.experience || 0}+ Years
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Helping students achieve better results.
                </p>
              </div>
            </div>
          </div>

          {/* Languages */}

          <div className="group rounded-3xl border border-green-300 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">

            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100">
                <Languages
                  size={26}
                  className="text-emerald-700"
                />
              </div>

              <div className="flex-1 ">
                <p className="text-sm font-bold text-green-700">
                  Languages Spoken
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {tutor.languages?.length ? (
                    tutor.languages.map((lang) => (
                      <span
                        key={lang}
                        className="rounded-full border border-green-300 bg-slate-50 px-2.5 py-1 text-xs  font-semibold text-slate-700"
                      >
                        {lang}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-slate-500">
                      Not Available
                    </span>
                  )}
                </div>

                <p className="mt-3 text-sm text-slate-500">
                  Comfortable communicating in multiple languages.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Highlight */}

       <div className="rounded-2xl bg-blue-50 p-4">

    <h3 className="font-bold text-blue-500">
        Teaching Style
    </h3>

    <p className="mt-2 text-sm leading-6 text-slate-600">
        Focuses on conceptual learning, practical examples,
        doubt-solving, regular assessments, and personalized
        study plans to help students improve consistently.
    </p>
</div>
      </div>
    </motion.section>
  );
}