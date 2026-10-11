// src/modules/home/components/about/AboutHero.jsx

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import aboutHero from "../../../../assets/about/about-hero.png";
import { ArrowRight, GraduationCap, Users, ShieldCheck, Sparkles, Star, CheckCircle2 } from "lucide-react";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-white border-b border-slate-200">
      
      {/* Subtle Grid Background Pattern (No Gradient) */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-60" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 py-12 sm:py-20 lg:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">

          {/* LEFT COLUMN: HERO INFORMATION FRAME */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center lg:text-left lg:col-span-7"
          >
            {/* HEADLINE */}
            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-[-0.03em] text-slate-900 leading-[1.15]">
              Empowering learners with <span className="text-[#0606cc]">smart mentorship</span>
            </h1>

            {/* DESCRIPTION */}
            <p className="mt-4 text-base sm:text-lg leading-[1.6] text-slate-600 font-normal max-w-xl mx-auto lg:mx-0">
              Connecting students with verified, top-tier educators for 1-on-1 home and online tuitions.
            </p>

            {/* CALL TO ACTION BUTTON BAR */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <Link
                to="/find-tutors"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0606cc] px-6 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-[#0505a8] transition-all active:scale-[0.99]"
              >
                Find a Verified Tutor
                <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <Link
                to="/become-tutor"
                className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-800 shadow-2xs hover:bg-slate-50 transition-all active:scale-[0.99]"
              >
                Become a Tutor
              </Link>
            </div>

            {/* KEY METRICS BAR */}
            <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4 border-t border-slate-200 pt-6">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4 text-left">
                <div className="text-xl sm:text-2xl font-bold tracking-tight text-[#0606cc]">10,000+</div>
                <div className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">Students Guided</div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4 text-left">
                <div className="text-xl sm:text-2xl font-bold tracking-tight text-[#0606cc]">2,000+</div>
                <div className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">Verified Tutors</div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4 text-left">
                <div className="text-xl sm:text-2xl font-bold tracking-tight text-[#0606cc]">98%</div>
                <div className="text-xs sm:text-sm font-medium text-slate-500 mt-0.5">Satisfaction Rate</div>
              </div>
            </div>

            {/* FEATURE PILLS */}
            <div className="mt-5 flex flex-wrap justify-center lg:justify-start gap-2.5">
              {[
                "100% Background Verified",
                "Personalized 1-on-1 Sessions",
                "Home & Online Classes",
                "Dedicated Parent Support",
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

          {/* RIGHT COLUMN: HERO VISUAL SHOWCASE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative flex justify-center w-full mx-auto lg:col-span-5"
          >
            <div className="relative w-full max-w-[360px] aspect-[4/5] rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 shadow-2xl group">
              
              <img
                src={aboutHero}
                alt="FastTutors Learning Experience Platform"
                className="w-full h-full object-cover transition duration-500 group-hover:scale-105"
              />

              {/* OVERLAY BADGE: LEFT */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute left-3.5 top-3.5 rounded-2xl border border-slate-200/80 bg-white/95 p-3 shadow-lg backdrop-blur-md"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0606cc] text-white">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-slate-500 font-medium">Verified Network</p>
                    <h3 className="text-xs font-bold text-slate-900 mt-0.5">2,000+ Tutors</h3>
                  </div>
                </div>
              </motion.div>

              {/* OVERLAY BADGE: RIGHT */}
              <motion.div
                animate={{ y: [0, 4, 0] }}
                transition={{ repeat: Infinity, duration: 4, delay: 0.5, ease: "easeInOut" }}
                className="absolute right-3.5 top-3.5 rounded-2xl border border-slate-200/80 bg-white/95 px-3 py-2 shadow-lg backdrop-blur-md flex items-center gap-1.5"
              >
                <Star size={18} className="text-amber-500 fill-amber-500" />
                <span className="text-sm font-bold text-slate-900">4.9 / 5.0</span>
              </motion.div>

              {/* FOOTER CAPTION OVERLAY */}
              <div className="absolute bottom-3.5 inset-x-3.5 rounded-2xl border border-slate-200/80 bg-white/95 p-3.5 shadow-xl backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0606cc] text-white shadow-xs">
                    <GraduationCap size={18} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-bold text-slate-900 tracking-tight truncate">
                      India's Premium Tutors
                    </h4>
                    <p className="text-xs text-slate-500 font-normal truncate">
                      Verified 1-on-1 personalized learning
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}