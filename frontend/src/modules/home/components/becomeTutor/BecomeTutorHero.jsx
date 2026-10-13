// src/modules/home/components/becomeTutor/BecomeTutorHero.jsx

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Star, Sparkles, TrendingUp, CheckCircle2, Award } from "lucide-react";
import tutorHeroImg from "../../../../assets/tutors/student-teacher2.webp";

export default function BecomeTutorHero() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-slate-200/80">
      {/* Subtle Grid & Radial Glow Background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />
      <div className="pointer-events-none absolute -top-40 right-1/4 h-96 w-96 rounded-full bg-blue-100/40 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 -left-20 h-80 w-80 rounded-full bg-indigo-50/50 blur-3xl" />

      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 py-14 sm:py-20 lg:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          
          {/* LEFT COLUMN: HERO HEADLINE & VALUE PROPOSITION */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center lg:text-left lg:col-span-7"
          >
            {/* Live Indicator Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-2xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs font-semibold text-slate-700 tracking-wide">
                Join 2,000+ Verified Tutors
              </span>
            </div>

            {/* Headline */}
            <h1 className="mt-6 text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-slate-900 leading-[1.12]">
              Teach what you love. <br />
              <span className="text-[#0606cc]">Earn on your terms.</span>
            </h1>

            {/* Description */}
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl mx-auto lg:mx-0 font-normal">
              Connect directly with verified students for 1-on-1 home and online tuitions. 
              Set your own hourly rates, choose your schedule, and keep 100% of your earnings.
            </p>

            {/* Call To Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <Link
                to="/tutor-register?role=tutor"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0606cc] px-7 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-[#0505a8] transition-all active:scale-[0.99]"
              >
                Apply as a Tutor
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <Link
                to="/find-tutors"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-800 shadow-2xs hover:bg-slate-50 transition-all active:scale-[0.99]"
              >
                Explore Active Tutors
              </Link>
            </div>

            {/* Highlights Grid */}
            <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4 border-t border-slate-200/90 pt-6">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 sm:p-4 text-left">
                <div className="text-xl sm:text-2xl font-bold tracking-tight text-[#0606cc]">₹80,000+</div>
                <div className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">Monthly Potential</div>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 sm:p-4 text-left">
                <div className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">10,000+</div>
                <div className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">Active Learners</div>
              </div>

              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 sm:p-4 text-left">
                <div className="text-xl sm:text-2xl font-bold tracking-tight text-emerald-600">0% Cut</div>
                <div className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">On Direct Classes</div>
              </div>
            </div>

            {/* Feature Pills */}
            <div className="mt-5 flex flex-wrap justify-center lg:justify-start gap-2.5">
              {[
                "Zero Registration Fees",
                "Home & Online Options",
                "Verified in 24 Hours",
                "Direct Parent Payments",
              ].map((item) => (
                <div
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs"
                >
                  <CheckCircle2 size={13} className="text-[#0606cc]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN: PREMIUM IMAGE FRAME WITH FLOATING GLASS BADGES */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative flex justify-center w-full mx-auto lg:col-span-5"
          >
            {/* Visual Container */}
            <div className="relative w-full max-w-[440px] aspect-[4/5] rounded-3xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-xl group">
              <img
                src={tutorHeroImg}
                alt="FastTutors Verified Educator"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient Scrim for Contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-black/40 backdrop-blur-md px-3 py-1 text-xs font-semibold text-emerald-300 border border-white/10 mb-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Actively Booking Students
                </div>
                <h3 className="text-lg font-bold tracking-tight">Verified FastTutors Educator</h3>
                <p className="text-xs text-slate-200 mt-0.5">Personalized 1-on-1 academic mentorship</p>
              </div>
            </div>

            {/* FLOATING TOP-LEFT BADGE: VERIFIED BADGE */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-4 -left-4 sm:-left-6 rounded-2xl border border-slate-200/80 bg-white/95 backdrop-blur-md p-3.5 shadow-xl shadow-slate-900/5 hidden sm:flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#0606cc]">
                <ShieldCheck size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Status</p>
                <p className="text-xs font-bold text-slate-900">100% Verified Profile</p>
              </div>
            </motion.div>

            {/* FLOATING BOTTOM-RIGHT BADGE: EARNINGS SHOWCASE */}
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-5 -right-3 sm:-right-6 rounded-2xl border border-slate-200/80 bg-white/95 backdrop-blur-md p-3.5 shadow-xl shadow-slate-900/5 hidden sm:flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <TrendingUp size={20} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Average Payout</p>
                <p className="text-sm font-black text-slate-900">₹45,000 / mo</p>
              </div>
            </motion.div>

            {/* FLOATING TOP-RIGHT BADGE: RATING */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-8 -right-3 sm:-right-5 rounded-xl border border-slate-200/80 bg-white/95 backdrop-blur-md px-3 py-2 shadow-lg shadow-slate-900/5 hidden sm:flex items-center gap-1.5"
            >
              <Star size={14} className="fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-slate-900">4.9</span>
              <span className="text-[10px] font-medium text-slate-400">(200+ reviews)</span>
            </motion.div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}