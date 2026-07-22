// src/modules/home/components/about/TutorBenefits.jsx

import { motion } from "framer-motion";
import { Wallet,Coins, TrendingUp,Users, Clock3, GraduationCap, ShieldCheck, Sparkles,ArrowUpRight,Star, } from "lucide-react";

export default function TutorBenefits() {
  const benefits = [
    {
      icon: Wallet,
      title: "Flexible Earnings",
      description: "Set your own pricing and earn through online or offline tutoring sessions.",
      gradient: "from-emerald-600 to-emerald-700",
      bg: "bg-emerald-50 text-emerald-600",
    },
    {
      icon: Users,
      title: "Student Leads",
      description: "Connect with parents actively searching for tutors in your expertise.",
      gradient: "from-indigo-600 to-indigo-700",
      bg: "bg-indigo-50 text-indigo-600",
    },
    {
      icon: Clock3,
      title: "Flexible Schedule",
      description: "Teach at your own pace and manage availability according to your routine.",
      gradient: "from-sky-600 to-sky-700",
      bg: "bg-sky-50 text-sky-600",
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Build long-term credibility, ratings, and reputation as an educator.",
      gradient: "from-amber-600 to-amber-700",
      bg: "bg-amber-50 text-amber-600",
    },
    {
      icon: Coins,
      title: "FastCoins Boost",
      description: "Increase profile visibility and attract more students with premium reach.",
      gradient: "from-violet-600 to-violet-700",
      bg: "bg-violet-50 text-violet-600",
    },
    {
      icon: ShieldCheck,
      title: "Trusted Platform",
      description: "Build your profile on a platform designed for safety and professional growth.",
      gradient: "from-rose-600 to-rose-700",
      bg: "bg-rose-50 text-rose-600",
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
        <div className="inline-flex items-center gap-2 rounded-lg border border-violet-100 bg-white px-3 py-1.5 shadow-sm">
          <Sparkles size={14} className="text-violet-600" />
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
            For Tutors
          </span>
        </div>

        <h2 className="mt-6 text-2xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight">
          Helping tutors{" "}
          <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-sky-600 bg-clip-text text-transparent">
            teach, earn & grow
          </span>
        </h2>

        <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-500 max-w-2xl mx-auto font-medium">
          FastTutors empowers educators with flexible options, localized student match notifications, enhanced profile tools, and long-term professional credibility.
        </p>
      </motion.div>

      {/* CORE EXPERIENCE WORKFLOW AND BENTO MATRIX */}
      <div className="mt-12 sm:mt-16 grid gap-6 xl:grid-cols-12 items-start">
        
        {/* LEFT COLUMN: BENEFIT TILES GRID */}
        <div className="grid gap-4 sm:grid-cols-2 xl:col-span-7 ordered-last xl:order-first">
          {benefits.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                whileHover={{ y: -4 }}
                className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs transition-all"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.gradient}`} />

                <div className="flex items-start justify-between">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${item.bg}`}>
                    <Icon size={23} />
                  </div>

                  <ArrowUpRight
                    size={16}
                    className="text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>

                <h3 className="mt-5 text-[15px] sm:text-[18px] font-black text-slate-900 tracking-tight">
                  {item.title}
                </h3>

                <p className="mt-2 text-[14px] sm:text-[15px] leading-relaxed text-slate-600 font-medium">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* RIGHT COLUMN: HERO CONTEXT SPOTLIGHT CARD */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-2xl bg-slate-900 p-5 sm:p-8 text-white shadow-md xl:col-span-5"
        >
          <div className="absolute right-0 top-0 h-[200px] w-[200px] rounded-full bg-violet-500/10 blur-[70px]" />

          <div className="relative">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 border border-white/10 backdrop-blur-md">
              <GraduationCap size={25} className="text-violet-400" />
            </div>

            <p className="mt-6 text-[15px] font-bold uppercase tracking-wider text-slate-400">
              Tutor Growth
            </p>

            <h3 className="mt-2 text-xl sm:text-2xl font-black leading-tight text-white tracking-tight">
              Build a rewarding teaching career
            </h3>

            <p className="mt-3 text-[14px] sm:text-[18px] leading-relaxed text-slate-400 font-medium">
              We help professional educators scale their student reach, grow localized market credibility, manage calendar streams, and secure independent revenues safely.
            </p>

            {/* CAPACITY PERFORMANCE STAT BADGES */}
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { value: "Targeted", label: "Potential" },
                { value: "2K+", label: "Educators" },
                { value: "4.9★", label: "Rating" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl bg-white/5 border border-white/5 p-3 text-center backdrop-blur-md"
                >
                  <h4 className="text-[12px] sm:text-[18px] font-black text-white truncate">{item.value}</h4>
                  <p className="mt-0.5 text-[9px] text-slate-400 font-bold uppercase tracking-wider truncate">{item.label}</p>
                </div>
              ))}
            </div>

            {/* STORIES ENGAGEMENT BUBBLE ACCENT */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="mt-6 rounded-xl bg-white/5 border border-white/5 p-4 backdrop-blur-md"
            >
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400 gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="currentColor" />
                  ))}
                </div>
                <span className="text-[14px] sm:text-[18px] font-bold text-white tracking-tight">
                   Success Stories
                </span>
              </div>
              <p className="mt-2 text-[14px] sm:text-[18px] text-slate-300 font-medium italic">
                "FastTutors dramatically accelerated my community reach and helped build out my long-term digital profile effortlessly."
              </p>
            </motion.div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}