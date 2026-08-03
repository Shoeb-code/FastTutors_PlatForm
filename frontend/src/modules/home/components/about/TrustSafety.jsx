// src/modules/home/components/about/TrustSafety.jsx

import { motion } from "framer-motion";
import {ShieldCheck, BadgeCheck, Lock, UserCheck, CheckCircle2, Sparkles, Star,
 Eye,} from "lucide-react";

export default function TrustSafety() {
  const trustCards = [
    {
      icon: BadgeCheck,
      title: "Verified Tutors",
      description: "Every tutor profile includes education, expertise, and teaching experience verification.",
      gradient: "from-emerald-600 to-emerald-700",
      bg: "bg-emerald-50 text-emerald-600",
    },
    {
      icon: Lock,
      title: "Privacy Protection",
      description: "Student and parent information stays secure with trusted communication standards.",
      gradient: "from-sky-600 to-sky-700",
      bg: "bg-sky-50 text-sky-600",
    },
    {
      icon: UserCheck,
      title: "Trusted Community",
      description: "We encourage transparency between tutors and families for better learning outcomes.",
      gradient: "from-violet-600 to-violet-700",
      bg: "bg-violet-50 text-violet-600",
    },
  ];

  const checklist = [
    "Verified tutor profiles",
    "Transparent qualifications",
    "Safe parent–tutor interactions",
    "Privacy-first approach",
    "Continuous quality monitoring",
    "Professional education standards",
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
        <div className="inline-flex items-center gap-2 rounded-lg border border-emerald-100 bg-white px-3 py-1.5 shadow-sm">
          <Sparkles size={14} className="text-emerald-600" />
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            Trust & Safety
          </span>
        </div>

        <h2 className="mt-6 text-2xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight">
          Built on{" "}
          <span className="bg-gradient-to-r from-emerald-600 via-sky-500 to-indigo-600 bg-clip-text text-transparent">
            trust, quality & safety
          </span>
        </h2>

        <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-500 max-w-2xl mx-auto font-medium">
          FastTutors is designed to help parents feel confident while helping independent educators grow professionally within a safe ecosystem.
        </p>
      </motion.div>

      {/* CORE EXPERIENCE WORKFLOW AND BENTO MATRIX */}
      <div className="mt-12 sm:mt-16 grid gap-6 xl:grid-cols-12 items-start">
        
        {/* LEFT COLUMN: HERO CONTEXT METRIC SPOTLIGHT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl bg-slate-900 p-5 sm:p-8 text-white shadow-md xl:col-span-5"
        >
          <div className="absolute right-0 top-0 h-[200px] w-[200px] rounded-full bg-emerald-500/10 blur-[70px]" />

          <div className="relative">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 border border-white/10 backdrop-blur-md">
              <ShieldCheck size={24} className="text-emerald-400" />
            </div>

            <p className="mt-6 text-[14px] font-bold uppercase tracking-wider text-slate-400">
              Safe Learning Environment
            </p>

            <h3 className="mt-2 text-xl sm:text-2xl font-black leading-tight text-white tracking-tight">
              Education deserves trust
            </h3>

            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-400 font-medium">
              We prioritize vetted profiles, verified tutor credentials, and secure communication flows to guarantee complete peace of mind.
            </p>

            {/* TRUST SNAPSHOT DATA CHIPS */}
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { value: "98%", label: "Parent Trust" },
                { value: "2K+", label: "Tutors" },
                { value: "99%", label: "Safe Match" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-white/5 border border-white/5 p-3 text-center backdrop-blur-md"
                >
                  <h4 className="text-[14px] sm:text-[18px] font-black text-white">{item.value}</h4>
                  <p className="mt-0.5 text-[9px] text-slate-400 font-bold uppercase tracking-wider truncate">{item.label}</p>
                </div>
              ))}
            </div>

            {/* FLOATING ENDORSEMENT ELEMENT */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="mt-6 rounded-xl bg-white/5 border border-white/5 p-4 backdrop-blur-md"
            >
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400 gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <span className="text-[16px] font-bold text-white tracking-tight">
                  Parent Confidence
                </span>
              </div>
              <p className="mt-2 text-[13px] sm:text-[17px] text-slate-300 font-medium italic">
                "FastTutors helped us match with reliable, vetted science tutors near us with complete peace of mind."
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: DETAIL PILLARS & COMPACT CHECKLIST MATRIX */}
        <div className="space-y-6 xl:col-span-7">
          
          {/* THREE-CARD PILLAR GRID */}
          <div className="grid gap-4 sm:grid-cols-3">
            {trustCards.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  whileHover={{ y: -4 }}
                  className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.gradient}`} />

                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${item.bg}`}>
                    <Icon size={20} />
                  </div>

                  <h3 className="mt-4 text-[14px] sm:text-[18px] font-black text-slate-900 tracking-tight">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-[14px] sm:text-[15px] text-slate-700 font-medium leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* LOWER VERIFICATION CHECKLIST HULL */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs"
          >
            <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white shadow-xs">
                <Eye size={20} />
              </div>
              <div>
                <h3 className="text-[16px] sm:text-[18px] font-black text-slate-900 tracking-tight">
                  What makes FastTutors secure?
                </h3>
                <p className="text-[14px] sm:text-[15px] text-slate-700 font-medium">
                  Our core baseline commitment to protected localized learning.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {checklist.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50 p-3 transition-colors hover:bg-slate-100/70"
                >
                  <CheckCircle2 size={20} className="shrink-0 text-emerald-600" />
                  <span className="text-[13px] sm:text-[16px] font-semibold text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>

      </div>
    </div>
  );
}