// src/modules/home/components/about/AboutCTA.jsx

import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  GraduationCap,
  Users,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

export default function AboutCTA() {
  return (
    <section className="relative overflow-hidden bg-white py-10 sm:py-16 border-t border-slate-200/80">
      <div className="relative mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        
        {/* HEADER SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-slate-900 leading-tight">
            Two pathways. <span className="text-[#0606cc]">One trusted platform.</span>
          </h2>

          <p className="mt-2 text-sm sm:text-base text-slate-600 font-normal">
            Find the right educator for your child, or grow your independent teaching career.
          </p>
        </motion.div>

        {/* COMPACT DUAL PREMIUM BOXES */}
        <div className="mt-8 sm:mt-10 grid gap-5 sm:gap-6 md:grid-cols-2">
          
          {/* FOR PARENTS */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            whileHover={{ y: -4 }}
            className="group flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs hover:shadow-xl hover:border-slate-300 transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-blue-100 bg-blue-50 text-[#0606cc] shadow-2xs transition-transform group-hover:scale-105">
                  <Users size={20} />
                </div>
                <span className="text-[11px] font-mono font-bold text-slate-400">
                  4.9 ★ Rated
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
                  Find the perfect tutor
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Connect with verified, background-screened educators for 1-on-1 home or online learning.
                </p>
              </div>

              {/* CONCISE HIGHLIGHTS */}
              <div className="mt-4 space-y-2 pt-3.5 border-t border-slate-100">
                <div className="flex items-center gap-2 text-xs text-slate-700">
                  <CheckCircle2 size={14} className="text-[#0606cc] shrink-0" />
                  <span>100% verified credentials & background checks</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-700">
                  <CheckCircle2 size={14} className="text-[#0606cc] shrink-0" />
                  <span>Direct tutor chat & free trial class available</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <Link
                to="/find-tutors"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0606cc] px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs transition hover:bg-[#0505b0]"
              >
                <span>Find Tutors</span>
                <ArrowRight size={14} />
              </Link>
              <span className="text-[11px] font-mono text-slate-400">
                Match in &lt; 24h
              </span>
            </div>
          </motion.div>

          {/* FOR TUTORS */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.08 }}
            whileHover={{ y: -4 }}
            className="group flex flex-col justify-between rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs hover:shadow-xl hover:border-slate-300 transition-all duration-300"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-800 shadow-2xs transition-transform group-hover:scale-105">
                  <GraduationCap size={20} />
                </div>
                <span className="text-[11px] font-mono font-bold text-slate-400">
                  Verified Badge
                </span>
              </div>

              <div className="mt-4">
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
                  Teach & earn flexibly
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Build your independent profile, set your fees, and connect directly with local students.
                </p>
              </div>

              {/* CONCISE HIGHLIGHTS */}
              <div className="mt-4 space-y-2 pt-3.5 border-t border-slate-100">
                <div className="flex items-center gap-2 text-xs text-slate-700">
                  <CheckCircle2 size={14} className="text-[#0606cc] shrink-0" />
                  <span>Zero commission on direct student leads</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-700">
                  <CheckCircle2 size={14} className="text-[#0606cc] shrink-0" />
                  <span>Flexible schedules: home tuition or online</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <Link
                to="/become-tutor"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs transition hover:bg-slate-800"
              >
                <span>Become a Tutor</span>
                <ArrowRight size={14} />
              </Link>
              <span className="text-[11px] font-mono text-slate-400">
                Free signup
              </span>
            </div>
          </motion.div>

        </div>

        {/* COMPACT METRIC BAR */}
        <div className="mt-8 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 sm:p-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center divide-y md:divide-y-0 md:divide-x divide-slate-200">
            <div className="py-1">
              <span className="text-base sm:text-lg font-black text-slate-900 font-mono">10,000+</span>
              <p className="text-[11px] text-slate-500">Students Mentored</p>
            </div>
            <div className="py-1">
              <span className="text-base sm:text-lg font-black text-slate-900 font-mono">100%</span>
              <p className="text-[11px] text-slate-500">Verified Credentials</p>
            </div>
            <div className="py-1">
              <span className="text-base sm:text-lg font-black text-slate-900 font-mono">&lt; 24h</span>
              <p className="text-[11px] text-slate-500">Fast Matching</p>
            </div>
            <div className="py-1">
              <span className="text-base sm:text-lg font-black text-slate-900 font-mono">4.9 / 5</span>
              <p className="text-[11px] text-slate-500">Parent Rating</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}