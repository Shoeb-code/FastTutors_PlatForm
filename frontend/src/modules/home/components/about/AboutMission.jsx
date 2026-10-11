// src/modules/home/components/about/AboutMission.jsx

import { motion } from "framer-motion";
import { Target, Compass, ShieldCheck, Sparkles, CheckCircle2, ArrowUpRight } from "lucide-react";

export default function AboutMission() {
  const cards = [
    {
      icon: Target,
      tag: "Our Mission",
      title: "Accessible Quality Learning",
      desc: "Connecting learners with verified educators for structured 1-on-1 home and online lessons.",
      points: ["1-on-1 Mentorship", "Verified Tutors", "Personalized Pace"],
      iconBg: "bg-blue-50 text-[#0606cc] border-blue-200/80",
      tagStyle: "bg-blue-50 text-[#0606cc] border-blue-200/60",
      accentBorder: "hover:border-[#0606cc]/40",
      checkColor: "text-[#0606cc]",
      accentGlow: "group-hover:bg-[#0606cc]/5",
    },
    {
      icon: Compass,
      tag: "Our Vision",
      title: "India’s #1 Tutor Network",
      desc: "Creating an open, trustworthy ecosystem where students excel and top educators thrive.",
      points: ["Pan-India Reach", "Outcome Driven", "Continuous Growth"],
      iconBg: "bg-purple-50 text-purple-600 border-purple-200/80",
      tagStyle: "bg-purple-50 text-purple-700 border-purple-200/60",
      accentBorder: "hover:border-purple-300",
      checkColor: "text-purple-600",
      accentGlow: "group-hover:bg-purple-500/5",
    },
    {
      icon: ShieldCheck,
      tag: "Our Standard",
      title: "Trust & Transparency",
      desc: "Thorough background verification and honest parent reviews for total peace of mind.",
      points: ["100% Background Check", "Verified Feedback", "Fair Pricing"],
      iconBg: "bg-emerald-50 text-emerald-600 border-emerald-200/80",
      tagStyle: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
      accentBorder: "hover:border-emerald-300",
      checkColor: "text-emerald-600",
      accentGlow: "group-hover:bg-emerald-500/5",
    },
  ];

  return (
    <div className="relative">
      {/* SECTION HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl text-center"
      >
        <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.02em] text-slate-900 leading-[1.2]">
          Built for <span className="text-[#0606cc]">Impact & Trust</span>
        </h2>

        <p className="mt-3 text-base sm:text-lg leading-[1.5] text-slate-600 font-normal">
          Bridging the gap between ambitious students and verified educators.
        </p>
      </motion.div>

      {/* ENHANCED PURE-WHITE 3-COLUMN CARDS GRID */}
      <div className="mt-10 sm:mt-12 grid gap-6 md:grid-cols-3">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-6 shadow-2xs hover:shadow-lg border border-slate-200/90 ${card.accentBorder} transition-all duration-300 flex flex-col justify-between`}
            >
              <div>
                {/* TOP BAR WITH COLORFUL ICON */}
                <div className="flex items-center justify-between">
                  <div className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl border ${card.iconBg} shadow-2xs transition-transform duration-300 group-hover:scale-105`}>
                    <Icon size={20} />
                  </div>

                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-50 text-slate-400 group-hover:text-slate-700 transition-colors">
                    <ArrowUpRight size={14} />
                  </div>
                </div>

                {/* CARD TITLE */}
                <h3 className="mt-4 text-base sm:text-lg font-bold tracking-tight text-slate-900">
                  {card.title}
                </h3>

                {/* CARD SHORT DESCRIPTION */}
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 font-normal">
                  {card.desc}
                </p>
              </div>

              {/* BOTTOM FEATURE CHIPS */}
              <div className="mt-4 pt-3.5 border-t border-slate-100 flex flex-wrap gap-1.5">
                {card.points.map((pt) => (
                  <span
                    key={pt}
                    className="inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-1 rounded-lg bg-slate-50 border border-slate-200/80 text-slate-700"
                  >
                    <CheckCircle2 size={12} className={card.checkColor} />
                    {pt}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}