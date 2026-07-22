import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, IndianRupee, Users, Star } from "lucide-react";

export default function BecomeTutorHero() {
  const stats = [
    {
      icon: Users,
      value: "10K+",
      label: "Students",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: BadgeCheck,
      value: "2K+",
      label: "Verified Tutors",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      icon: IndianRupee,
      value: "₹80K+",
      label: "Monthly Potential",
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-10 lg:py-20">
      {/* SaaS Premium Radial Backdrop and Glows */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/70 via-white to-slate-50/50" />
      <div className="absolute -left-1/4 top-0 h-[300px] w-[300px] rounded-full bg-blue-100/30 blur-[80px] lg:h-[500px] lg:w-[500px]" />
      
      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-0 top-12 h-[350px] w-[350px] rounded-full bg-indigo-100/40 blur-[100px] will-change-transform"
      />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* LEFT COLUMN: HERO VALUE PROP (Takes up 7 cols on large screens) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left"
          >
            {/* Live Status Pill */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-white px-3 py-1.5 shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs font-bold text-slate-700 tracking-wide">
                Join India's Premier Tutor Platform
              </span>
            </motion.div>

            {/* Typography Engine */}
            <h1 className="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl lg:text-6xl lg:leading-[1.1]">
              Teach. Inspire. <br />
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-slate-900 bg-clip-text text-transparent">
                Earn Flexibly
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-500 sm:text-base lg:max-w-xl">
              Build your tutoring career with FastTutors. Reach online and offline clients, 
              control your scheduling parameters, and securely capture high-ticket bookings.
            </p>

            {/* Optimized Button Actions Container */}
            <div className="mt-8 flex w-full flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                to="/tutor-register?role=tutor"
                className="group flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-900/10 transition hover:bg-slate-800 active:scale-95"
              >
                Become a Tutor
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                to="/find-tutors"
                className="flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-slate-700 hover:bg-slate-50 active:scale-95"
              >
                Explore Tutors
              </Link>
            </div>

            {/* Core Values Footer Note */}
            <p className="mt-5 text-[12px] sm:text-[15px] font-medium text-slate-500">
              No joining fees • Flexible teaching parameters • Onboarding verified in 24h
            </p>
          </motion.div>

          {/* RIGHT COLUMN: PREVIEW telemetry INTERFACE (Takes up 5 cols on large screens) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative lg:col-span-5"
          >
            {/* Main Interactive Live-Card Mock */}
            <div className="relative overflow-hidden rounded-[32px] border border-slate-200/70 bg-white shadow-xl shadow-slate-100">
              
              {/* Header profile details */}
              <div className="border-b border-slate-100 bg-slate-50/50 p-5 sm:p-6">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <img
                      src="https://ui-avatars.com/api/?name=Shoeb+Tutor&background=2563eb&color=fff&bold=true"
                      alt="Tutor Avatar"
                      className="h-14 w-14 rounded-xl object-cover ring-2 ring-white sm:h-16 sm:w-16"
                    />
                    <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white border-2 border-white">
                      <Star size={10} fill="currentColor" />
                    </div>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-slate-900 sm:text-lg">
                      Shoeb Khan
                    </h3>
                    <p className="text-xs font-semibold text-blue-600">
                      Mathematics Specialist
                    </p>
                  </div>
                </div>

                {/* Simulated Earnings Box */}
                <div className="mt-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-teal-500/5 p-4 border border-emerald-500/10">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                    Monthly Platform Earnings
                  </p>
                  <h2 className="mt-0.5 text-2xl font-black text-emerald-800 sm:text-3xl">
                    ₹42,500
                  </h2>
                </div>
              </div>

              {/* Responsive Metric Columns Row */}
              <div className="grid grid-cols-3 divide-x divide-slate-100">
                {stats.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="group p-3 text-center transition hover:bg-slate-50/50 sm:p-4"
                    >
                      <div className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl ${item.bgColor} ${item.color}`}>
                        <Icon size={18} />
                      </div>
                      <h4 className="mt-2.5 text-sm font-black text-slate-900 sm:text-base">
                        {item.value}
                      </h4>
                      <p className="mt-0.5 text-[9px] font-bold uppercase tracking-wider text-slate-400 sm:text-[10px]">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Desktop Floating Overlay Widgets */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-6 top-10 hidden rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xl shadow-slate-100/55 lg:block will-change-transform"
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Active Classes</p>
              <h3 className="text-xl font-black text-slate-900">128+</h3>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 -bottom-4 hidden rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xl shadow-slate-100/55 lg:block will-change-transform"
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Tutor Rating</p>
              <h3 className="text-xl font-black text-slate-900">⭐ 4.9</h3>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}