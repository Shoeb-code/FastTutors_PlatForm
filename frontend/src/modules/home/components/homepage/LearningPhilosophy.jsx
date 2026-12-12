import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ShieldCheck, Sparkles, GraduationCap, MapPin, ArrowUpRight } from "lucide-react";

const PHILOSOPHY_CARDS = [
  {
    audience: "For Parents",
    title: "Built for confidence and peace of mind.",
    description:
      "Review tutor profiles, subjects, teaching modes, and pricing transparently before choosing the right mentor for your child.",
    icon: ShieldCheck,
    accent: "bg-amber-50 text-amber-700 border-amber-200/70",
    linkText: "Explore Tutors",
    linkTo: "/find-tutors",
  },
  {
    audience: "For Students",
    title: "Learning tailored to how you understand.",
    description:
      "Move beyond crowded classrooms with focused one-to-one sessions—whether at home or online—around subjects that matter to you.",
    icon: Sparkles,
    accent: "bg-indigo-50 text-[#0606cc] border-indigo-200/70",
    linkText: "Post a Tuition",
    linkTo: "/post-tuition",
  },
  {
    audience: "For Educators",
    title: "Teaching that respects your expertise.",
    description:
      "Create a clear educator profile, browse active tuition requests in your city, and connect directly with committed families.",
    icon: GraduationCap,
    accent: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
    linkText: "Browse Tuition Requests",
    linkTo: "/recent-tuitions",
  },
];

const POPULAR_CITIES = ["Delhi", "Mumbai", "Bengaluru", "Hyderabad", "Pune", "Jaipur"];

export default function LearningPhilosophy() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="philosophy-heading"
      className="bg-slate-50/80 py-18 sm:py-24 border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#0606cc]">
            The FastTutors Experience
          </p>
          <h2
            id="philosophy-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950"
          >
            Designed around real learning relationships.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Every interaction on FastTutors is built to help families and educators connect with clarity.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PHILOSOPHY_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.audience}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${card.accent}`}
                    >
                      {card.audience}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50 text-slate-800">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-950 leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {card.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  <Link
                    to={card.linkTo}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0606cc] hover:text-[#0505a8]"
                  >
                    <span>{card.linkText}</span>
                    <ArrowUpRight
                      size={15}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Clean City Discovery Bar (SEO internal linking) */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white px-5 py-4 shadow-2xs">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-900">
            <MapPin size={16} className="text-[#0606cc]" aria-hidden="true" />
            <span>Explore tutors by city:</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {POPULAR_CITIES.map((city) => (
              <Link
                key={city}
                to={`/tutors/city/${encodeURIComponent(city.toLowerCase())}`}
                className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-[#0606cc] transition-colors"
              >
                {city}
              </Link>
            ))}
            <Link
              to="/tutors/city"
              className="rounded-lg px-3 py-1.5 text-xs font-semibold text-[#0606cc] hover:underline"
            >
              All Cities →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
