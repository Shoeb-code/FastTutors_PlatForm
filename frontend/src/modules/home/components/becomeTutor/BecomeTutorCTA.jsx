import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Users, IndianRupee, Sparkles, CheckCircle2 } from "lucide-react";

export default function BecomeTutorCTA() {
  const stats = [
    {
      icon: Users,
      value: "10K+",
      label: "Students Match",
    },
    {
      icon: BadgeCheck,
      value: "2K+",
      label: "Verified Tutors",
    },
    {
      icon: IndianRupee,
      value: "₹80K+",
      label: "Max Earning Cap",
    },
  ];

  return (
    <section className="bg-slate-50 px-4 py-16 md:px-8 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[40px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
        >
          {/* Accent Background Glows */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.05),transparent_40%)]" />
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.08, 0.15, 0.08],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-0 top-0 h-[350px] w-[350px] rounded-full bg-blue-100/50 blur-[90px] will-change-transform"
          />

          <div className="relative grid items-center gap-12 p-6 sm:p-8 md:p-12 lg:grid-cols-2 lg:p-16">
            
            {/* LEFT BLOCK: VALUE PROPOSITION */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              {/* Badge Indicator */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 shadow-sm"
              >
                <Sparkles size={14} className="text-blue-600" />
                <span className="text-xs font-bold text-slate-700 tracking-wide">
                  Start Your Tutoring Journey
                </span>
              </motion.div>

              {/* Title */}
              <h2 className="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl lg:leading-[1.15]">
                Ready to build your{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  top tutor brand?
                </span>
              </h2>

              {/* Description */}
              <p className="mt-4 text-[14px] sm:text-[17px] leading-relaxed text-slate-600 sm:text-base">
                Join FastTutors and hook straight into parent pools looking for subject matter experts. Set your own hours, dictate your rates, and leverage built-in verification options to stand out.
              </p>

              {/* Bullet Features list */}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {[
                  "Flexible teaching schedule",
                  "Verified student matching",
                  "Higher visibility listings",
                  "No entry or sign-up fees",
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 size={20} className="shrink-0 text-emerald-600" />
                    <span className="text-[15px] sm:text-[17px] font-semibold text-slate-700 sm:text-sm">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* CTA Action Bar */}
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/tutor-register?role=tutor"
                    className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-2xl bg-slate-900 px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-slate-900/10 transition-colors hover:bg-slate-800"
                  >
                    Become a Tutor
                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </motion.div>

                <motion.div whileHover={{ y: -3 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    to="/"
                    className="inline-flex w-full sm:w-auto items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    Explore Platform
                  </Link>
                </motion.div>
              </div>
            </motion.div>

            {/* RIGHT BLOCK: MOCK PROFILE SPOTLIGHT */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              {/* Showcase Frame */}
              <motion.div
                whileHover={{ y: -6 }}
                className="overflow-hidden rounded-[32px] border border-slate-950 bg-slate-950 text-white shadow-2xl shadow-indigo-950/20"
              >
                {/* Showcase Profile Header */}
                <div className="border-b border-white/[0.08] p-6 sm:p-8">
                  <div className="flex items-center gap-4">
                    <img
                      src="https://ui-avatars.com/api/?name=Top+Tutor&background=3b82f6&color=ffffff"
                      alt="Top Tutor"
                      className="h-14 w-14 rounded-2xl object-cover sm:h-16 sm:w-16"
                    />
                    <div>
                      <h3 className="text-lg font-bold tracking-tight sm:text-xl">
                        Anjali Sharma
                      </h3>
                      <p className="text-xs text-slate-400">
                        Advanced Mathematics • AP Physics
                      </p>
                    </div>
                  </div>

                  {/* Earnings Metric */}
                  <div className="mt-6 rounded-2xl bg-white/[0.04] border border-white/[0.06] p-4 sm:p-5">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      Average Monthly Earnings
                    </p>
                    <h2 className="mt-1.5 text-2xl font-black tracking-tight sm:text-3xl lg:text-4xl">
                      ₹52,000
                    </h2>
                    <p className="mt-1 text-[10px] text-emerald-400">
                      +18% lead match rate this month
                    </p>
                  </div>
                </div>

                {/* Substats */}
                <div className="grid grid-cols-3 divide-x divide-white/[0.08]">
                  {stats.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="p-4 text-center">
                        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-blue-400">
                          <Icon size={18} />
                        </div>
                        <h4 className="mt-3 text-sm font-bold tracking-tight sm:text-base">
                          {item.value}
                        </h4>
                        <p className="text-[10px] text-slate-400">
                          {item.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Floating Requests Badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-6 top-10 hidden rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xl shadow-slate-100/50 lg:block will-change-transform"
              >
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Active Requests
                </p>
                <h3 className="text-xl font-black text-slate-900 mt-0.5">
                  45+ Near You
                </h3>
              </motion.div>

              {/* Floating Rating Badge */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-5 right-4 hidden rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xl shadow-slate-100/50 lg:block will-change-transform"
              >
                <p className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                  Platform Status
                </p>
                <h3 className="text-xl font-black text-slate-900 mt-0.5">
                  ⭐ 4.9 Rating
                </h3>
              </motion.div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}