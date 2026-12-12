import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, CheckCircle2, BookOpen } from "lucide-react";
import mainMentorshipPhoto from "../../../../assets/about/action-main-mentorship.jpg";
import parentChildPhoto from "../../../../assets/about/action-parent-child.jpg";
import teacherSupportPhoto from "../../../../assets/tutors/student-teacher5.webp";

export default function EducationGallery() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden bg-white py-20 sm:py-28"
    >
      {/* Subtle ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-indigo-50/70 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#0606cc]">
            Learning In Action
          </p>
          <h2
            id="gallery-heading"
            className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-slate-950 leading-[1.15]"
          >
            Real moments of clarity and progress.
          </h2>
        </div>

        {/* ASYMMETRIC EDITORIAL COMPOSITION (MAX 3 PHOTOGRAPHS) */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* MAIN VISUAL (~65% width on desktop: 8 / 12 cols) */}
          <motion.figure
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="group relative lg:col-span-8 overflow-hidden rounded-[24px] border border-slate-200/80 bg-slate-100 shadow-lg shadow-slate-900/5 min-h-[320px] sm:min-h-[440px] lg:min-h-[540px]"
          >
            <img
              src={mainMentorshipPhoto}
              alt="Tutor and student engaged in a focused one-to-one learning session at a sunlit desk"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />

            {/* Soft editorial gradient scrim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent"
            />

            {/* Floating Progress Card (Top Right) */}
            <div className="hidden sm:flex absolute right-5 top-5 items-center gap-3 rounded-2xl border border-white/75 bg-white/92 px-4 py-3 shadow-lg shadow-slate-900/10 backdrop-blur-md">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0606cc] to-indigo-500 text-white shadow-xs">
                <BookOpen size={17} aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-950 leading-tight">
                  Concept Clarity
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  Personal 1-on-1 pace
                </p>
              </div>
            </div>

            {/* Minimal Bottom Caption */}
            <figcaption className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7 flex items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/55 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                  <Sparkles size={12} className="text-amber-300" aria-hidden="true" />
                  <span>One-to-One Mentorship</span>
                </span>
                <p className="mt-2 text-base sm:text-lg font-medium text-white/95 max-w-md">
                  Focused guidance where questions turn into understanding.
                </p>
              </div>
            </figcaption>
          </motion.figure>

          {/* SUPPORTING VISUALS (~35% width on desktop: 4 / 12 cols, exactly 2 photographs) */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {/* Supporting Visual 1: Parent-Child Learning */}
            <motion.figure
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col overflow-hidden rounded-[22px] border border-slate-200/80 bg-slate-50/70 p-2.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[16/10] bg-slate-100">
                <img
                  src={parentChildPhoto}
                  alt="Parent and child reading and practicing together at a home table"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent"
                />
                <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/75 bg-white/92 px-2.5 py-1 text-[11px] font-semibold text-slate-900 shadow-xs backdrop-blur-md">
                  <CheckCircle2 size={12} className="text-emerald-600" aria-hidden="true" />
                  <span>Daily Confidence</span>
                </div>
              </div>
              <figcaption className="px-2 pt-3 pb-1.5">
                <p className="text-sm font-semibold text-slate-950">
                  Supportive Home Environment
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Parents stay reassured as learning habits grow stronger.
                </p>
              </figcaption>
            </motion.figure>

            {/* Supporting Visual 2: Teacher Helping Student */}
            <motion.figure
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex flex-col overflow-hidden rounded-[22px] border border-slate-200/80 bg-slate-50/70 p-2.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[16/10] bg-slate-100">
                <img
                  src={teacherSupportPhoto}
                  alt="Teacher leaning in to guide a student with coursework at a desk"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent"
                />
                <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/75 bg-white/92 px-2.5 py-1 text-[11px] font-semibold text-slate-900 shadow-xs backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#0606cc]" aria-hidden="true" />
                  <span>Guided Practice</span>
                </div>
              </div>
              <figcaption className="px-2 pt-3 pb-1.5">
                <p className="text-sm font-semibold text-slate-950">
                  Dedicated Educator Guidance
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Attentive mentoring that helps every learner stay engaged.
                </p>
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </div>
    </section>
  );
}
