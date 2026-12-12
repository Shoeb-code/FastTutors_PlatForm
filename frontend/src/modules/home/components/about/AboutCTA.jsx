import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, GraduationCap } from "lucide-react";
import ctaJourney3D from "../../../../assets/about/cta-3d-journey.jpg";

export default function AboutCTA() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="about-cta-heading"
      className="relative overflow-hidden bg-slate-950 py-16 sm:py-24"
    >
      {/* Premium ambient gradient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 h-96 w-96 rounded-full bg-[#0606cc]/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-indigo-500/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/90 via-[#0b1140]/90 to-[#0606cc]/60 shadow-2xl">
          <div className="grid items-center gap-10 lg:grid-cols-12 p-8 sm:p-12 lg:p-14">
            {/* LEFT: CONVERSION COPY */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 text-center lg:text-left"
            >
              <h2
                id="about-cta-heading"
                className="text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.03em] text-white leading-[1.12]"
              >
                Your next learning journey starts here.
              </h2>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl mx-auto lg:mx-0">
                Whether you&apos;re a parent, student, or teacher, there&apos;s a place for you at FastTutors.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <Link
                  to="/find-tutors"
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-[15px] font-semibold text-slate-950 shadow-lg hover:bg-slate-100 transition-all active:scale-[0.98]"
                >
                  <span>Find Your Learning Path</span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </Link>

                <Link
                  to="/become-tutor"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur-md hover:bg-white/15 transition-all active:scale-[0.98]"
                >
                  <GraduationCap size={17} aria-hidden="true" />
                  <span>Join as a Tutor</span>
                </Link>
              </div>
            </motion.div>

            {/* RIGHT: 3D EDUCATION ILLUSTRATION */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5"
            >
              <div className="relative mx-auto max-w-[440px] overflow-hidden rounded-2xl border border-white/15 bg-slate-900/50 shadow-2xl">
                <img
                  src={ctaJourney3D}
                  alt="3D illustration of floating open books, a graduation cap, and glowing stars representing a learning journey"
                  loading="lazy"
                  className="h-full w-full object-cover aspect-[4/3]"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
