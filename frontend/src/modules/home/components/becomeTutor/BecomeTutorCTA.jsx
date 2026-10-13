// src/modules/home/components/becomeTutor/BecomeTutorCTA.jsx

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles, Star, TrendingUp, ShieldCheck } from "lucide-react";
import ctaTutorImg from "../../../../assets/tutors/student-teacher5.webp";

export default function BecomeTutorCTA() {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-28">
      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        
        {/* CONTAINER CARD WITH AIRY PADDING & RADIAL GRADIENT */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl sm:rounded-[36px] border border-slate-200/90 bg-slate-50/70 p-7 sm:p-12 lg:p-16 shadow-sm"
        >
          {/* Subtle Ambient Radial Glows */}
          <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-indigo-50/50 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            
            {/* LEFT 7 COLS: VALUE & CONVERSION ACTIONS */}
            <div className="lg:col-span-7">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 shadow-2xs">
                <Sparkles size={14} className="text-[#0606cc]" />
                <span className="text-xs font-semibold text-slate-700 tracking-wide">
                  Fast-Track 24h Onboarding
                </span>
              </div>

              {/* Headline */}
              <h2 className="mt-5 text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-slate-900 leading-[1.18]">
                Ready to launch your <br />
                <span className="text-[#0606cc]">private tutoring practice?</span>
              </h2>

              {/* Subtitle */}
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 font-normal max-w-xl">
                Join thousands of verified educators earning independently. 
                Keep 100% of your earnings, set your own hourly rates, and connect with serious students today.
              </p>

              {/* Concise Benefits List */}
              <div className="mt-7 space-y-3">
                {[
                  "Zero registration fees or hidden subscription costs",
                  "Direct student connections for home and online tuitions",
                  "Fast verification badge awarded within 24 hours",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="text-[#0606cc] shrink-0" />
                    <span className="text-xs sm:text-sm font-medium text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  to="/tutor-register?role=tutor"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#0606cc] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-[#0505a8] transition-all active:scale-[0.99]"
                >
                  <span>Apply to Teach</span>
                  <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                <Link
                  to="/recent-tuitions"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-800 shadow-2xs hover:bg-slate-50 transition-all active:scale-[0.99]"
                >
                  Browse Available Tuitions
                </Link>
              </div>

              {/* Footer Note */}
              <p className="mt-5 text-xs text-slate-400">
                Over 10,000+ tuition inquiries matched this year across India.
              </p>
            </div>

            {/* RIGHT 5 COLS: DEDICATED IMAGE SHOWCASE WITH GLASS BADGES */}
            <div className="relative flex justify-center lg:col-span-5">
              <div className="relative w-full max-w-[380px] aspect-[4/5] rounded-3xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-xl group">
                <img
                  src={ctaTutorImg}
                  alt="Thriving FastTutors Educator"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Ambient Scrim Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />

                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white border border-white/20 mb-1">
                    <ShieldCheck size={13} className="text-emerald-400" />
                    Verified FastTutors Educator
                  </div>
                  <h4 className="text-base font-bold text-white">Academic Excellence</h4>
                  <p className="text-xs text-slate-200">Personalized 1-on-1 tutoring sessions</p>
                </div>
              </div>

              {/* Top-Right Floating Rating Badge */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-3.5 -right-2 sm:-right-4 rounded-2xl border border-slate-200/80 bg-white/95 backdrop-blur-md p-3 shadow-lg flex items-center gap-2"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-500">
                  <Star size={16} className="fill-amber-400" />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-slate-400">Rating</p>
                  <p className="text-xs font-bold text-slate-900">4.9 / 5.0</p>
                </div>
              </motion.div>

              {/* Bottom-Left Floating Average Earning Badge */}
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-2 sm:-left-4 rounded-2xl border border-slate-200/80 bg-white/95 backdrop-blur-md p-3 shadow-lg flex items-center gap-2.5"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                  <TrendingUp size={16} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-slate-400">Top Monthly Earning</p>
                  <p className="text-xs font-bold text-slate-900">₹80,000+</p>
                </div>
              </motion.div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}