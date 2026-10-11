// src/modules/home/components/about/TutorBenefits.jsx

import { motion } from "framer-motion";
import { 
  Wallet, Users, Clock3, TrendingUp, 
  Coins, ShieldCheck, Sparkles, ArrowUpRight, CheckCircle2 
} from "lucide-react";

export default function TutorBenefits() {
  const benefits = [
    {
      icon: Wallet,
      tag: "Earnings",
      title: "Set Your Own Fees",
      desc: "Retain complete control over your hourly pricing and tuition fees.",
      badge: "100% Control",
      iconBg: "bg-emerald-50 text-emerald-600 border-emerald-200/80",
      tagStyle: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
      accentBorder: "hover:border-emerald-300",
      checkColor: "text-emerald-600",
    },
    {
      icon: Users,
      tag: "Students",
      title: "Direct Student Matches",
      desc: "Receive inquiries from verified parents actively looking for your subjects.",
      badge: "Verified Leads",
      iconBg: "bg-blue-50 text-[#0606cc] border-blue-200/80",
      tagStyle: "bg-blue-50 text-[#0606cc] border-blue-200/60",
      accentBorder: "hover:border-[#0606cc]/40",
      checkColor: "text-[#0606cc]",
    },
    {
      icon: Clock3,
      tag: "Schedule",
      title: "Flexible Teaching Hours",
      desc: "Choose between home or online classes and customize your availability.",
      badge: "Your Timings",
      iconBg: "bg-purple-50 text-purple-600 border-purple-200/80",
      tagStyle: "bg-purple-50 text-purple-700 border-purple-200/60",
      accentBorder: "hover:border-purple-300",
      checkColor: "text-purple-600",
    },
    {
      icon: TrendingUp,
      tag: "Growth",
      title: "Career & Reputation",
      desc: "Build reviews and educator ratings to command higher tuition rates.",
      badge: "Ratings & Trust",
      iconBg: "bg-amber-50 text-amber-600 border-amber-200/80",
      tagStyle: "bg-amber-50 text-amber-700 border-amber-200/60",
      accentBorder: "hover:border-amber-300",
      checkColor: "text-amber-600",
    },
    {
      icon: Coins,
      tag: "Promotion",
      title: "FastCoins Profile Boost",
      desc: "Amplify your listing visibility to appear at the top of local searches.",
      badge: "Priority Reach",
      iconBg: "bg-violet-50 text-violet-600 border-violet-200/80",
      tagStyle: "bg-violet-50 text-violet-700 border-violet-200/60",
      accentBorder: "hover:border-violet-300",
      checkColor: "text-violet-600",
    },
    {
      icon: ShieldCheck,
      tag: "Safety",
      title: "Verified Credibility",
      desc: "Gain the FastTutors verified badge to attract serious, committed parents.",
      badge: "Verified Badge",
      iconBg: "bg-rose-50 text-rose-600 border-rose-200/80",
      tagStyle: "bg-rose-50 text-rose-700 border-rose-200/60",
      accentBorder: "hover:border-rose-300",
      checkColor: "text-rose-600",
    },
  ];

  return (
    <div className="relative">
      
      {/* HEADER SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl text-center"
      >
        <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.02em] text-slate-900 leading-[1.2]">
          Built for <span className="text-[#0606cc]">Educator Growth</span>
        </h2>

        <p className="mt-3 text-base sm:text-lg leading-[1.5] text-slate-600 font-normal">
          Teach on your own terms, scale your student base, and build a lasting career.
        </p>
      </motion.div>

      {/* 6-CARD ALL-WHITE GRID WITH COLORFUL ICONS */}
      <div className="mt-10 sm:mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {benefits.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.35 }}
              whileHover={{ y: -4 }}
              className={`group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white p-5 sm:p-6 shadow-2xs hover:shadow-lg border border-slate-200/90 ${item.accentBorder} transition-all duration-300 flex flex-col justify-between`}
            >
              <div>
                {/* TOP BAR WITH COLORFUL ICON */}
                <div className="flex items-center justify-between">
                  <div className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl border ${item.iconBg} shadow-2xs transition-transform duration-300 group-hover:scale-105`}>
                    <Icon size={20} />
                  </div>

                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-50 text-slate-400 group-hover:text-slate-700 transition-colors">
                    <ArrowUpRight size={14} />
                  </div>
                </div>

                {/* TITLE */}
                <h3 className="mt-4 text-base sm:text-lg font-bold tracking-tight text-slate-900">
                  {item.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-slate-600 font-normal">
                  {item.desc}
                </p>
              </div>

              {/* FOOTER BADGE PILL */}
              <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700">
                  <CheckCircle2 size={13} className={item.checkColor} />
                  {item.badge}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

    </div>
  );
}