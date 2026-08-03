// src/modules/home/components/about/AboutCTA.jsx

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, Users, Sparkles } from "lucide-react";

export default function AboutCTA() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-16 sm:py-24 border-t border-slate-900">
      
      {/* Background Gradient Overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.12),transparent_35%)]" />
      <div className="absolute left-[-5%] top-0 h-[250px] w-[250px] rounded-full bg-indigo-500/10 blur-[80px]" />
      <div className="absolute right-[-5%] bottom-0 h-[280px] w-[280px] rounded-full bg-sky-500/10 blur-[90px]" />

      {/* Grid Overlay Matrix */}
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        
        {/* HEADER SECTION CHIP & TITLES */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 shadow-sm backdrop-blur-md">
            <Sparkles size={14} className="text-sky-400" />
            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Get Started Today
            </span>
          </div>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
            Ready to transform{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-sky-400 bg-clip-text text-transparent">
              learning?
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-400 max-w-2xl mx-auto font-medium">
            Whether you're searching for the right tutor or building your local teaching career, FastTutors helps you move forward with complete confidence.
          </p>
        </motion.div>

        {/* DOUBLE-GRID CTA CARD HOUSING */}
        <div className="mt-12 sm:mt-16 grid gap-6 lg:grid-cols-2">

          {/* PARENT INTENT CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-6 sm:p-8 backdrop-blur-xl transition duration-300 hover:border-sky-500/20 hover:bg-white/[0.04]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-sky-500/0 to-indigo-500/0 opacity-0 transition duration-500 group-hover:opacity-100 group-hover:from-sky-500/5 group-hover:to-indigo-500/5" />

            <div className="relative flex flex-col justify-between h-full">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/10">
                  <Users size={22} />
                </div>

                <p className="mt-6 text-[10px] font-bold uppercase tracking-wider text-sky-400">
                  For Parents
                </p>

                <h3 className="mt-2 text-xl sm:text-2xl font-black text-white tracking-tight">
                  Find the perfect tutor
                </h3>

                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-400 font-medium">
                  Discover trusted local educators based on verified credentials, subjects, flexible rates, and specialized learning requirements.
                </p>
              </div>

              <div className="mt-8 pt-2">
                <Link
                  to="/tutors"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-5 py-3 text-xs font-bold text-white shadow-md shadow-indigo-600/10 transition-transform duration-200 hover:scale-[1.02]"
                >
                  Find Tutors
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* TUTOR INTENT CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-6 sm:p-8 backdrop-blur-xl transition duration-300 hover:border-violet-500/20 hover:bg-white/[0.04]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/0 to-indigo-500/0 opacity-0 transition duration-500 group-hover:opacity-100 group-hover:from-violet-500/5 group-hover:to-indigo-500/5" />

            <div className="relative flex flex-col justify-between h-full">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-md shadow-violet-500/10">
                  <GraduationCap size={22} />
                </div>

                <p className="mt-6 text-[10px] font-bold uppercase tracking-wider text-violet-400">
                  For Tutors
                </p>

                <h3 className="mt-2 text-xl sm:text-2xl font-black text-white tracking-tight">
                  Start teaching today
                </h3>

                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-400 font-medium">
                  Build your digital footprint, connect verified client requirements, set flexible fee caps, and manage your schedules seamlessly.
                </p>
              </div>

              <div className="mt-8 pt-2">
                <Link
                  to="/become-tutor"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-indigo-600 px-5 py-3 text-xs font-bold text-white shadow-md shadow-violet-600/10 transition-transform duration-200 hover:scale-[1.02]"
                >
                  Become a Tutor
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}