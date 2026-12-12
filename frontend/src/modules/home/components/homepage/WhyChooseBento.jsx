import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Search, Compass, Users, GraduationCap, ArrowUpRight } from "lucide-react";
import feature3D from "../../../../assets/home/home-feature-3d.jpg";
import studentDeskPhoto from "../../../../assets/home/home-student-desk.jpg";

export default function WhyChooseBento() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="bg-white py-18 sm:py-24 border-b border-slate-200/70"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#0606cc]">
              Why Choose FastTutors
            </p>
            <h2
              id="why-choose-heading"
              className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950"
            >
              Thoughtfully built for better learning connections.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Everything parents need to find support and everything tutors need to reach dedicated learners.
          </p>
        </div>

        {/* BENTO GRID: 1 LARGE FEATURE PANEL + 2 SUPPORTING PANELS */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LARGE VISUAL FEATURE PANEL (7 cols) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="group lg:col-span-7 flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-br from-slate-50 via-white to-indigo-50/40 p-6 sm:p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-indigo-200"
          >
            <div className="grid gap-6 md:grid-cols-12 items-center">
              <div className="md:col-span-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0606cc] text-white shadow-sm">
                  <Search size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-2xl font-bold text-slate-950">
                  Better tutor discovery
                </h3>
                <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-slate-600">
                  Browse educators by subject, class level, teaching mode, and city—or post a tuition request and let qualified tutors reach out.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/find-tutors"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-slate-800 transition"
                  >
                    <span>Browse Tutors</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                  <Link
                    to="/post-tuition"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-50 transition"
                  >
                    <span>Post Tuition</span>
                  </Link>
                </div>
              </div>

              <div className="md:col-span-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
                <img
                  src={feature3D}
                  alt="3D illustration of books, search lens, and tutor profile cards"
                  loading="lazy"
                  className="h-full w-full object-cover aspect-[4/3] transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>
          </motion.div>

          {/* SUPPORTING PANEL 1 (5 cols) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="group lg:col-span-5 flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-slate-300"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-500 text-white shadow-sm">
                  <Compass size={20} aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-slate-950">
                  Personalized learning support
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Choose home or online one-to-one classes built around your child&apos;s pace and goals.
                </p>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-100 aspect-[16/9]">
              <img
                src={studentDeskPhoto}
                alt="Student studying independently with a notebook and laptop in a sunlit home study space"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </motion.div>

          {/* SUPPORTING PANEL 2 — FULL WIDTH COMPACT CAPABILITY STRIP (12 cols) */}
          <div className="lg:col-span-12 grid gap-6 sm:grid-cols-2">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="flex items-start gap-4 rounded-3xl border border-slate-200/90 bg-slate-50/70 p-6 shadow-2xs"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white">
                <Users size={20} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-950">
                  Convenient learning connections
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Shortlist tutors, review transparent details, and connect cleanly through dedicated parent and tutor dashboards.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="flex items-start gap-4 rounded-3xl border border-slate-200/90 bg-slate-50/70 p-6 shadow-2xs"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-600 text-white">
                <GraduationCap size={20} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-950">
                  Real opportunities for educators
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Teachers build dedicated profiles, receive alerts for matching tuition enquiries, and connect directly with students.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
