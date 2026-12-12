import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ShieldCheck, Sparkles, Award } from "lucide-react";
import parentsImg from "../../../../assets/about/audience-parents.jpg";
import studentsImg from "../../../../assets/about/audience-students.jpg";
import teachersImg from "../../../../assets/about/audience-teachers.jpg";

const AUDIENCES = [
  {
    id: "parents",
    eyebrow: "For Parents",
    headline: "Confidence in every step.",
    description:
      "Find the right learning support and help your child grow with confidence.",
    ctaLabel: "Find Learning Support",
    ctaTo: "/find-tutors",
    image: parentsImg,
    imageAlt: "Parent supporting their child while studying together at a home desk",
    badgeText: "Trusted Support",
    badgeIcon: ShieldCheck,
    accentClass: "text-amber-700 bg-amber-50 border-amber-200/80",
    glowClass: "hover:border-amber-300/80 hover:shadow-amber-900/5",
    buttonClass: "bg-slate-950 text-white hover:bg-slate-800",
  },
  {
    id: "students",
    eyebrow: "For Students",
    headline: "Make learning exciting.",
    description:
      "Discover better ways to understand concepts, explore ideas, and achieve your goals.",
    ctaLabel: "Start Learning",
    ctaTo: "/post-tuition",
    image: studentsImg,
    imageAlt: "Happy student learning with a laptop and open notebook at a bright study desk",
    badgeText: "Concept Clarity",
    badgeIcon: Sparkles,
    accentClass: "text-[#0606cc] bg-indigo-50 border-indigo-200/80",
    glowClass: "hover:border-indigo-300/80 hover:shadow-indigo-900/5",
    buttonClass: "bg-[#0606cc] text-white hover:bg-[#0505a8]",
  },
  {
    id: "teachers",
    eyebrow: "For Teachers",
    headline: "Your knowledge creates impact.",
    description:
      "Share your expertise, inspire learners, and make a difference through teaching.",
    ctaLabel: "Become a Tutor",
    ctaTo: "/become-tutor",
    image: teachersImg,
    imageAlt: "Professional educator explaining a concept to an attentive student",
    badgeText: "Meaningful Impact",
    badgeIcon: Award,
    accentClass: "text-emerald-700 bg-emerald-50 border-emerald-200/80",
    glowClass: "hover:border-emerald-300/80 hover:shadow-emerald-900/5",
    buttonClass: "bg-slate-950 text-white hover:bg-slate-800",
  },
];

export default function AudiencePerspectives() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="audiences-heading" className="py-16 sm:py-24 bg-slate-50/70">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#0606cc]">
            Built Around People
          </p>
          <h2
            id="audiences-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950"
          >
            Three perspectives. One shared journey.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3 lg:gap-8">
          {AUDIENCES.map((item, idx) => {
            const BadgeIcon = item.badgeIcon;
            return (
              <motion.article
                key={item.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`group flex flex-col rounded-3xl border border-slate-200/90 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${item.glowClass}`}
              >
                {/* Visual Image Frame */}
                <div className="relative overflow-hidden rounded-2xl bg-slate-100 aspect-[4/3]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent" />

                  {/* Floating glass badge */}
                  <div className="absolute left-3 bottom-3 inline-flex items-center gap-1.5 rounded-xl border border-white/70 bg-white/92 px-3 py-1.5 text-xs font-semibold text-slate-900 shadow-md backdrop-blur-md">
                    <BadgeIcon size={14} className="text-[#0606cc]" aria-hidden="true" />
                    <span>{item.badgeText}</span>
                  </div>
                </div>

                {/* Card Copy & Action */}
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider ${item.accentClass}`}
                    >
                      {item.eyebrow}
                    </span>
                    <h3 className="mt-3 text-xl sm:text-2xl font-bold tracking-tight text-slate-950">
                      {item.headline}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-2">
                    <Link
                      to={item.ctaTo}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all active:scale-[0.98] ${item.buttonClass}`}
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowRight
                        size={15}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
