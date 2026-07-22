// src/modules/home/components/about/VisionSection.jsx

import { motion } from "framer-motion";
import {
  Rocket,
  Globe,
  Brain,
  Users,
  GraduationCap,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

export default function VisionSection() {
  const futureGoals = [
    {
      icon: Users,
      title: "1M+ Students",
      description: "Making quality tutoring accessible across localized regions.",
    },
    {
      icon: GraduationCap,
      title: "50K+ Tutors",
      description: "Empowering educators to grow meaningful and sustainable careers.",
    },
    {
      icon: Brain,
      title: "Smart Matching",
      description: "Technology-powered tutor discovery for enhanced learning outcomes.",
    },
    {
      icon: Globe,
      title: "Nationwide Access",
      description: "Building a highly trusted, secure education matching ecosystem.",
    },
  ];

  return (
    <div className="relative text-white">
      
      {/* HEADER SECTION CHIP & TITLES */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-3xl text-center"
      >
        <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 shadow-sm backdrop-blur-md">
          <Sparkles size={14} className="text-sky-400" />
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Vision Horizon
          </span>
        </div>

        <h2 className="mt-6 text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
          Building the{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-sky-400 bg-clip-text text-transparent">
            future of education
          </span>{" "}
          for millions
        </h2>

        <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-400 max-w-2xl mx-auto font-medium">
          We believe localized education should be smarter, highly accessible, and perfectly matched. We're building a seamless framework where discovery meets potential.
        </p>
      </motion.div>

      {/* MAIN VISION CONSOLE HULL */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative mt-12 sm:mt-16 overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-5 sm:p-8 backdrop-blur-xl shadow-lg"
      >
        <div className="absolute right-0 top-0 h-[200px] w-[200px] rounded-full bg-indigo-500/10 blur-[70px]" />
        <div className="absolute left-0 bottom-0 h-[200px] w-[200px] rounded-full bg-sky-500/10 blur-[70px]" />

        <div className="relative grid gap-10 xl:grid-cols-12 items-start">
          
          {/* LEFT CONTAINER: BRAND PROMISE & VISION PROFILE */}
          <div className="xl:col-span-6 space-y-6">
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-sky-500 shadow-sm"
            >
              <Rocket size={22} className="text-white" />
            </motion.div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-sky-400">
                Our Big Vision
              </p>
              <h3 className="mt-2 text-xl sm:text-3xl font-black leading-tight text-white tracking-tight">
                A world where every student gets access to the right tutor
              </h3>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-400 font-medium">
                We aim to redefine tutoring infrastructure by combining vetted local networks, automated search filters, and safe platform payment protocols.
              </p>
            </div>

            {/* BLOCKQUOTE INSIGHT INSULATION */}
            <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4 sm:p-6 backdrop-blur-md">
              <p className="text-sm sm:text-base font-medium italic leading-relaxed text-slate-200">
                “We are not simply deploying an administrative catalog—we are building the baseline routing engine for modern, localized knowledge sharing.”
              </p>

              <div className="mt-4 flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-gradient-to-r from-indigo-500 to-sky-500 shrink-0" />
                <div>
                  <h4 className="text-xs font-bold text-white">FastTutors</h4>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                    Future of Learning
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT CONTAINER: METRIC GOALS CORE GRID */}
          <div className="grid gap-4 sm:grid-cols-2 xl:col-span-6">
            {futureGoals.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden rounded-xl border border-white/5 bg-white/[0.02] p-5 shadow-xs transition-all hover:border-indigo-500/20 hover:bg-white/[0.04]"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-violet-500/0 to-sky-500/0 opacity-0 transition duration-300 group-hover:opacity-100 group-hover:from-indigo-500/5 group-hover:to-sky-500/5" />

                  <div className="relative">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/5 border border-white/5 text-sky-400">
                      <Icon size={18} />
                    </div>

                    <h4 className="mt-4 text-base font-black text-white tracking-tight">
                      {item.title}
                    </h4>

                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-400 font-medium">
                      {item.description}
                    </p>

                    <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-sky-400 cursor-pointer">
                      Learn More
                      <ArrowUpRight
                        size={12}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </motion.div>

    </div>
  );
}