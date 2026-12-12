import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, GraduationCap, BookOpen } from "lucide-react";

export default function FinalCTA({ id, content }) {
  const shouldReduceMotion = useReducedMotion();
  if (!content) return null;

  return (
    <section
      id={id}
      aria-labelledby="home-final-cta-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#070b24] via-[#0c1445] to-[#0606cc]/90 py-20 sm:py-28 text-white"
    >
      {/* Subtle architectural ambient diffusion */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-indigo-400/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-20 h-[360px] w-[360px] rounded-full bg-sky-400/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: EDITORIAL COPY & EQUAL-PROMINENCE CTAs */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            {content.eyebrow && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-200">
                {content.eyebrow}
              </p>
            )}

            <h2
              id="home-final-cta-heading"
              className="mt-4 text-3xl sm:text-4xl lg:text-[48px] font-bold tracking-[-0.03em] text-white leading-[1.08]"
            >
              {content.title}
            </h2>

            {content.description && (
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl">
                {content.description}
              </p>
            )}

            {/* Equal visual importance for Parent & Teacher actions */}
            <div className="mt-9 grid sm:grid-cols-2 gap-3.5 max-w-lg">
              {content.primaryCta && (
                <Link
                  to={content.primaryCta.href}
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-[15px] font-semibold text-slate-950 shadow-lg transition-all hover:bg-slate-100 active:scale-[0.98]"
                >
                  <span>{content.primaryCta.label}</span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              )}

              {content.secondaryCta && (
                <Link
                  to={content.secondaryCta.href}
                  className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-4 text-[15px] font-semibold text-white backdrop-blur-md transition-all hover:bg-white/20 active:scale-[0.98]"
                >
                  <GraduationCap size={17} aria-hidden="true" />
                  <span>{content.secondaryCta.label}</span>
                </Link>
              )}
            </div>
          </motion.div>

          {/* RIGHT: LAYERED PHOTOGRAPHIC COMPOSITION + MINIMAL INTERFACE ACCENT */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="relative lg:col-span-6"
          >
            {/* Subtle dimensional backdrop layer */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -inset-3 rounded-3xl border border-white/10 bg-white/5 rotate-1"
            />

            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl">
              <div className="aspect-[16/11] overflow-hidden">
                <img
                  src={content.image}
                  alt={content.imageAlt}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent"
              />

              {/* Floating minimal interface element */}
              <div className="hidden sm:flex absolute left-5 bottom-5 items-center gap-3 rounded-xl border border-white/20 bg-slate-950/80 px-4 py-3 backdrop-blur-md shadow-xl">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0606cc] text-white">
                  <BookOpen size={17} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-white">
                    Home &amp; Online Tuitions
                  </p>
                  <p className="text-[11px] text-slate-300">
                    Built for parents, students &amp; educators
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
