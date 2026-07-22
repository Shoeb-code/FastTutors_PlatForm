// src/modules/home/components/about/AboutMission.jsx

import { motion } from "framer-motion"; // Fixed import source here
import { Target, Eye, HeartHandshake, Sparkles, ArrowUpRight } from "lucide-react";

export default function AboutMission() {
  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const values = [
    {
      title: "Student First",
      description: "Every feature we build focuses on improving learning outcomes and making education more accessible.",
      color: "from-indigo-600 to-indigo-700",
    },
    {
      title: "Trust & Transparency",
      description: "We help parents confidently choose tutors through verified profiles and honest information.",
      color: "from-sky-600 to-sky-700",
    },
    {
      title: "Tutor Empowerment",
      description: "FastTutors gives educators tools, visibility, and opportunities to build long-term careers.",
      color: "from-emerald-600 to-emerald-700",
    },
  ];

  return (
    <div className="relative">
      {/* SECTION HEADER CHIP & TITLES */}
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
            Why We Exist
          </span>
        </div>

        <h2 className="mt-6 text-2xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight">
          Reimagining{" "}
          <span className="bg-gradient-to-r from-indigo-600 via-violet-700 to-sky-600 bg-clip-text text-transparent">
            education
          </span>{" "}
          for modern learning
        </h2>

        <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-500 max-w-2xl mx-auto font-medium">
          FastTutors was created to bridge the gap between students seeking high-quality local or digital instructions and verified educators looking to create measurable impact.
        </p>
      </motion.div>

      {/* CORE BENTO BATCH MATRIX */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="mt-12 sm:mt-16 grid gap-6 lg:grid-cols-12"
      >
        {/* BENTO CARD: THE MISSION PANEL */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -4 }}
          className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm lg:col-span-7 flex flex-col justify-between"
        >
          <div className="absolute right-0 top-0 h-[200px] w-[200px] rounded-full bg-indigo-400/5 blur-[60px]" />

          <div className="relative">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-700 text-white shadow-md shadow-indigo-200">
              <Target size={22} />
            </div>

            <p className="mt-6 text-[13px] font-bold uppercase tracking-wider text-indigo-600">
              Our Core Mission
            </p>

            <h3 className="mt-2 text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Making quality education accessible for everyone
            </h3>

            <p className="mt-3 text-[14px] sm:text-[16px] leading-relaxed text-slate-500 font-medium">
              We help parents discover verified local educators while empowering professional tutors to build sustainable teaching careers through our responsive tracking frameworks.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5 relative">
            {["Accessible", "Trusted", "Flexible", "Personalized"].map((chip) => (
              <span
                key={chip}
                className="rounded-md bg-indigo-50 border border-indigo-100 px-2.5 py-1 text-[13px] font-bold text-indigo-700"
              >
                {chip}
              </span>
            ))}
          </div>
        </motion.div>

        {/* BENTO CARD: THE VISION PANEL */}
        <motion.div
          variants={itemVariants}
          whileHover={{ y: -4 }}
          className="relative overflow-hidden rounded-2xl bg-slate-900 p-5 sm:p-8 text-white shadow-md lg:col-span-5"
        >
          <div className="absolute -top-10 right-0 h-[180px] w-[180px] rounded-full bg-indigo-500/10 blur-[60px]" />

          <div className="relative h-full flex flex-col justify-between">
            <div>
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 border border-white/10 backdrop-blur-md">
                <Eye size={22} className="text-sky-400" />
              </div>

              <p className="mt-6 text-[15px] font-bold uppercase tracking-wider text-sky-400">
                Our Long-term Vision
              </p>

              <h3 className="mt-2 text-xl sm:text-2xl font-black tracking-tight leading-tight text-white">
                India’s most trusted tutoring ecosystem
              </h3>
            </div>

            <p className="mt-4 sm:mt-8 text-[14px] sm:text-[16px] leading-relaxed text-slate-400 font-medium">
              We imagine an active learning network where every unique student variant instantly connects with their optimized match, and every professional instructor operates at scale.
            </p>
          </div>
        </motion.div>

        {/* VALUES TRIPTYCH ARCHITECTURE GRID */}
        <div className="grid gap-6 md:grid-cols-3 lg:col-span-12 mt-2">
          {values.map((value) => (
            <motion.div
              key={value.title}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs transition-all"
            >
              <div className="flex items-center justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-r ${value.color} text-white shadow-sm`}>
                  <HeartHandshake size={18} />
                </div>

                <ArrowUpRight
                  size={16}
                  className="text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </div>

              <h4 className="mt-5 text-base font-black text-slate-900 tracking-tight">
                {value.title}
              </h4>

              <p className="mt-2 text-[14px] sm:text-[16px] leading-relaxed text-slate-500 font-medium">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}