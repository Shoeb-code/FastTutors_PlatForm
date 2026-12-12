import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles, Star, BookOpen, GraduationCap } from "lucide-react";
import heroStudy3D from "../../../../assets/about/hero-3d-study.jpg";

export default function AboutHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="about-hero-heading"
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/70 to-white border-b border-slate-200/80"
    >
      {/* Subtle architectural dot grid + ambient light */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:28px_28px] opacity-40" />
      <div className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-indigo-100/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-0 h-[360px] w-[360px] rounded-full bg-blue-50/80 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT: EMOTIONAL MESSAGING */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-center lg:text-left lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/80 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.09em] text-[#0606cc]">
              <Sparkles size={13} aria-hidden="true" />
              <span>Learning Made Personal</span>
            </div>

            <h1
              id="about-hero-heading"
              className="mt-5 text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[-0.035em] text-slate-950 leading-[1.08]"
            >
              Every learner deserves a{" "}
              <span className="text-[#0606cc]">chance to shine.</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl mx-auto lg:mx-0">
              Connecting curious minds with passionate educators to make learning more personal, meaningful, and rewarding.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
              <Link
                to="/find-tutors"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0606cc] px-6 py-3.5 text-[15px] font-semibold text-white shadow-sm shadow-indigo-900/15 hover:bg-[#0505a8] transition-all active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0606cc] focus-visible:ring-offset-2"
              >
                <span>Explore Learning</span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                to="/become-tutor"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-[15px] font-semibold text-slate-800 shadow-2xs hover:bg-slate-50 hover:border-slate-400 transition-all active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
              >
                <span>Become a Tutor</span>
              </Link>
            </div>

            {/* Subtle audience bridge pills */}
            <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-3 py-1.5 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-amber-500" aria-hidden="true" />
                Trusted by Parents
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-3 py-1.5 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-[#0606cc]" aria-hidden="true" />
                Engaging for Students
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-3 py-1.5 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                Empowering for Tutors
              </span>
            </div>
          </motion.div>

          {/* RIGHT: 3D VISUAL COMPOSITION */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:col-span-6 [perspective:1200px]"
          >
            <div className="relative mx-auto max-w-[580px] rounded-3xl border border-slate-200/90 bg-white p-2.5 shadow-2xl shadow-slate-900/10 transition-transform duration-500 hover:[transform:rotateY(-2deg)_rotateX(1.5deg)]">
              <div className="relative overflow-hidden rounded-2xl bg-slate-100 aspect-[4/3]">
                <img
                  src={heroStudy3D}
                  alt="3D illustration of a student studying at a modern desk with a laptop, floating books, and educational symbols"
                  className="h-full w-full object-cover"
                  loading="eager"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/15 via-transparent to-transparent" />
              </div>

              {/* Floating glass card: Top Left */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
                className="hidden sm:flex absolute -left-5 top-8 items-center gap-2.5 rounded-2xl border border-white/80 bg-white/90 px-3.5 py-2.5 shadow-lg shadow-slate-900/8 backdrop-blur-md"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0606cc] text-white">
                  <BookOpen size={15} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-slate-900 leading-tight">
                    1-on-1 Focus
                  </p>
                  <p className="text-[10px] text-slate-500">Home &amp; Online</p>
                </div>
              </motion.div>

              {/* Floating glass card: Bottom Right */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.4 }}
                className="hidden sm:flex absolute -right-4 bottom-8 items-center gap-2.5 rounded-2xl border border-white/80 bg-white/90 px-3.5 py-2.5 shadow-lg shadow-slate-900/8 backdrop-blur-md"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500 text-white">
                  <Star size={15} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-slate-900 leading-tight">
                    Guided Progress
                  </p>
                  <p className="text-[10px] text-slate-500">Built for Confidence</p>
                </div>
              </motion.div>

              {/* Floating subtle formula chip */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
                transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut", delay: 0.8 }}
                className="hidden md:flex absolute right-8 -top-4 items-center gap-1.5 rounded-full border border-indigo-200/80 bg-white/95 px-3 py-1 text-xs font-semibold text-[#0606cc] shadow-md backdrop-blur-md"
              >
                <GraduationCap size={14} aria-hidden="true" />
                <span>Mentorship</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
