// src/modules/home/components/becomeTutor/EarningPlan.jsx

import { motion } from "framer-motion";
import { IndianRupee, TrendingUp, Sparkles, Check, Zap, Coins, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function EarningPlan() {
  const plans = [
    {
      title: "Part-Time",
      hours: "5–10 hrs / week",
      earning: "₹15,000 – ₹25,000",
      description: "Ideal for college graduates or working professionals teaching after hours.",
      popular: false,
      features: [
        "1 to 3 student assignments",
        "Flexible evening/weekend slots",
        "Direct parental fee transfers",
      ],
    },
    {
      title: "Professional",
      hours: "15–25 hrs / week",
      earning: "₹35,000 – ₹65,000",
      description: "For dedicated tutors offering multiple subjects across home and online batches.",
      popular: true,
      features: [
        "5 to 8 student assignments",
        "Priority match lead routing",
        "Verified Educator profile badge",
        "Higher parent discovery ranking",
      ],
    },
    {
      title: "Master Educator",
      hours: "25+ hrs / week",
      earning: "₹70,000 – ₹1,20,000+",
      description: "Top-tier subject specialists coaching competitive exams and premium boards.",
      popular: false,
      features: [
        "Full-time tutoring schedule",
        "Customized high-ticket pricing",
        "Top search placement guaranteed",
        "VIP dedicated platform support",
      ],
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-28 border-b border-slate-200/80">
      
      {/* Background Soft Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-80 w-full max-w-4xl rounded-full bg-blue-50/60 blur-3xl" />

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-2xs">
            <TrendingUp size={14} className="text-[#0606cc]" />
            <span className="text-xs font-semibold text-slate-700 tracking-wide">
              Earning Potential
            </span>
          </div>

          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-900 leading-[1.2]">
            Predictable growth. <span className="text-[#0606cc]">Zero ceilings.</span>
          </h2>

          <p className="mt-3 text-base text-slate-600 font-normal">
            You dictate your fees. Here is an honest view of what educators make based on commitment.
          </p>
        </motion.div>

        {/* 3 SPACIOUS PRICING / EARNING CARDS */}
        <div className="mt-12 sm:mt-16 grid gap-6 lg:grid-cols-3 items-stretch">
          {plans.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.45 }}
              whileHover={{ y: -6 }}
              className={`relative flex flex-col justify-between rounded-3xl p-7 sm:p-8 transition-all duration-300 ${
                item.popular
                  ? "border-2 border-[#0606cc] bg-slate-950 text-white shadow-xl shadow-blue-950/20"
                  : "border border-slate-200/90 bg-white text-slate-900 shadow-xs hover:shadow-xl hover:border-slate-300"
              }`}
            >
              {/* Popular Pill */}
              {item.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0606cc] px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-sm">
                    <Sparkles size={12} /> Most Popular
                  </span>
                </div>
              )}

              <div>
                {/* Title & Hours */}
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold tracking-tight">
                    {item.title}
                  </h3>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    item.popular ? "bg-white/10 text-slate-300" : "bg-slate-100 text-slate-600"
                  }`}>
                    {item.hours}
                  </span>
                </div>

                <p className={`mt-2 text-xs sm:text-sm font-normal ${item.popular ? "text-slate-400" : "text-slate-500"}`}>
                  {item.description}
                </p>

                {/* Earning Number Box */}
                <div className={`mt-6 rounded-2xl p-4 sm:p-5 border ${
                  item.popular
                    ? "bg-white/[0.04] border-white/10"
                    : "bg-slate-50/70 border-slate-200/60"
                }`}>
                  <p className={`text-[11px] font-bold uppercase tracking-wider ${
                    item.popular ? "text-slate-400" : "text-slate-500"
                  }`}>
                    Estimated Monthly Income
                  </p>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className={`text-2xl sm:text-3xl font-bold tracking-tight ${
                      item.popular ? "text-white" : "text-slate-900"
                    }`}>
                      {item.earning}
                    </span>
                    <span className={`text-xs font-medium ${item.popular ? "text-slate-400" : "text-slate-500"}`}>
                      / mo
                    </span>
                  </div>
                </div>

                {/* Bullets List */}
                <div className="mt-7 space-y-3 pt-2">
                  {item.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2.5">
                      <div className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                        item.popular ? "bg-[#0606cc] text-white" : "bg-blue-50 text-[#0606cc]"
                      }`}>
                        <Check size={11} strokeWidth={3} />
                      </div>
                      <span className={`text-xs sm:text-sm font-medium ${
                        item.popular ? "text-slate-300" : "text-slate-600"
                      }`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-8 pt-5 border-t border-slate-100 dark:border-white/10">
                <Link
                  to="/tutor-register?role=tutor"
                  className={`w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-all ${
                    item.popular
                      ? "bg-[#0606cc] text-white hover:bg-[#0505a8] shadow-sm"
                      : "bg-slate-900 text-white hover:bg-slate-800"
                  }`}
                >
                  Start at this level
                  <ArrowRight size={14} />
                </Link>
              </div>

            </motion.div>
          ))}
        </div>

        {/* FASTCOINS BOOST BANNER: CLEAN & MINIMALIST */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-12 sm:mt-16 overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-50/60 p-6 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start sm:items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 border border-amber-200/70">
                <Coins size={22} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
                    Accelerate with FastCoins
                  </h3>
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800 uppercase">
                    Optional Boost
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-600 font-normal max-w-2xl">
                  Boost your tutor card to the top of student searches in high-demand subject areas and unlock 2x faster bookings.
                </p>
              </div>
            </div>

            <Link
              to="/fast-coins"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-800 shadow-2xs hover:bg-slate-50 transition-all"
            >
              <span>Explore FastCoins</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>

      </div>
    </section>
  );
}