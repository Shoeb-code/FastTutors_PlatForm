// src/modules/home/components/about/HowFastTutorsWorks.jsx

import { motion } from "framer-motion";
import { Search, UserCheck, GraduationCap, Wallet, Sparkles, ArrowRight } from "lucide-react";

export default function HowFastTutorsWorks() {
  const parentFlow = [
    {
      step: "01",
      icon: Search,
      title: "Search Tutors",
      description: "Browse tutors based on subject, city, class, pricing, and teaching style.",
      bg: "bg-sky-50 text-sky-600 border-sky-100",
    },
    {
      step: "02",
      icon: UserCheck,
      title: "Compare Profiles",
      description: "Review tutor experience, ratings, subjects, and qualifications.",
      bg: "bg-indigo-50 text-indigo-600 border-indigo-100",
    },
    {
      step: "03",
      icon: GraduationCap,
      title: "Start Learning",
      description: "Book classes and begin personalized learning online or offline.",
      bg: "bg-emerald-50 text-emerald-600 border-emerald-100",
    },
  ];

  const tutorFlow = [
    {
      step: "01",
      icon: UserCheck,
      title: "Create Profile",
      description: "Build a strong tutor profile with experience, subjects, and expertise.",
      bg: "bg-violet-50 text-violet-600 border-violet-100",
    },
    {
      step: "02",
      icon: Sparkles,
      title: "Get Visibility",
      description: "Boost discoverability with profile strength and FastCoins visibility.",
      bg: "bg-fuchsia-50 text-fuchsia-600 border-fuchsia-100",
    },
    {
      step: "03",
      icon: Wallet,
      title: "Teach & Earn",
      description: "Connect with students and grow flexible income opportunities.",
      bg: "bg-amber-50 text-amber-600 border-amber-100",
    },
  ];

  return (
    <div className="relative">
      
      {/* HEADER SECTION CHIP & TITLES */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-3xl text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-lg border border-indigo-100 bg-white px-3 py-1.5 shadow-sm">
          <Sparkles size={14} className="text-indigo-600" />
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            How FastTutors Works
          </span>
        </div>

        <h2 className="mt-6 text-2xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight">
          One platform for{" "}
          <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-600 bg-clip-text text-transparent">
            better learning
          </span>
        </h2>

        <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-500 max-w-2xl mx-auto font-medium">
          FastTutors simplifies localized matching by helping parents discover trusted, vetted tutors while giving educators tools to scale.
        </p>
      </motion.div>

      {/* TWO-COLUMN PROCESS TIMELINE MATRIX */}
      <div className="mt-12 sm:mt-16 grid gap-12 lg:grid-cols-2 relative">
        
        {/* DUAL STREAM SPLITTER (DESKTOP) */}
        <div className="absolute left-1/2 top-4 hidden h-[90%] w-[1px] -translate-x-1/2 bg-slate-200 lg:block" />

        {/* LEFT PARENT PIPELINE STREAM */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 border-b border-slate-100 pb-4"
          >
            <span className="rounded-md bg-sky-50 px-2.5 py-1 text-[14px] font-bold text-sky-700 uppercase tracking-wider">
              Pathways
            </span>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              For Parents & Students
            </h3>
          </motion.div>

          <div className="space-y-4">
            {parentFlow.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="group relative rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all"
                >
                  <div className="flex gap-4 items-start">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${item.bg}`}>
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] font-bold uppercase tracking-wider text-slate-600">
                          Step {item.step}
                        </span>
                      </div>
                      <h4 className="mt-1 text-base font-black text-slate-900 tracking-tight">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-[14px] sm:text-[16px] leading-relaxed text-slate-800 font-medium">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* RIGHT TUTOR PIPELINE STREAM */}
        <div className="space-y-6">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 border-b border-slate-100 pb-4"
          >
            <span className="rounded-md bg-violet-50 px-2.5 py-1 text-[14px] font-bold text-violet-700 uppercase tracking-wider">
              Pathways
            </span>
            <h3 className="text-lg font-black text-slate-900 tracking-tight">
              For Independent Educators
            </h3>
          </motion.div>

          <div className="space-y-4">
            {tutorFlow.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="group relative rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all"
                >
                  <div className="flex gap-4 items-start">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${item.bg}`}>
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] font-bold uppercase tracking-wider text-slate-600">
                          Step {item.step}
                        </span>
                      </div>
                      <h4 className="mt-1 text-base font-black text-slate-900 tracking-tight">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-[14px] sm:text-[16px] leading-relaxed text-slate-800 font-medium">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>

      {/* LOWER COMPACT PROMPT CARRIER */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mt-12 overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-500 p-[1px] shadow-sm"
      >
        <div className="rounded-[15px] bg-white p-5 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-[15px] sm:text-[18px] font-black text-slate-900 tracking-tight">
                Smarter learning structures start right here
              </h3>
              <p className="mt-1 text-[14px] sm:text-[16px] text-slate-600 font-medium max-w-xl">
                Whether you're looking for trusted home lessons or setting up your localized dynamic pricing profile, we make scaling seamless.
              </p>
            </div>

            <motion.div
              whileHover={{ x: 3 }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white shadow-xs self-start sm:self-center cursor-pointer"
            >
              <ArrowRight size={16} />
            </motion.div>
          </div>
        </div>
      </motion.div>

    </div>
  );
}