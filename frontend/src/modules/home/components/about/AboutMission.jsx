import { motion, useReducedMotion } from "framer-motion";
import { Compass, HeartHandshake, TrendingUp, CheckCircle2 } from "lucide-react";
import missionPhoto from "../../../../assets/about/mission-learning.jpg";

const PRINCIPLES = [
  {
    title: "Personalized learning.",
    icon: Compass,
  },
  {
    title: "Meaningful connections.",
    icon: HeartHandshake,
  },
  {
    title: "Growth through guidance.",
    icon: TrendingUp,
  },
];

export default function AboutMission() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="mission-heading"
      className="bg-white py-16 sm:py-24 border-y border-slate-200/70"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: 3D LAYERED PHOTOGRAPH */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="relative lg:col-span-6 [perspective:1200px]"
          >
            {/* Soft layered backdrop */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-indigo-100/80 via-slate-100 to-amber-50/70 -rotate-2"
            />
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/8">
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3]">
                <img
                  src={missionPhoto}
                  alt="Tutor and student engaged in a one-to-one discussion over books and a laptop"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Floating mini info card 1 */}
              <div className="hidden sm:flex absolute left-5 bottom-5 items-center gap-2.5 rounded-2xl border border-white/80 bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-md">
                <CheckCircle2 size={17} className="text-[#0606cc]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-slate-900">1-on-1 Mentorship</p>
                  <p className="text-[11px] text-slate-500">Tailored to every pace</p>
                </div>
              </div>

              {/* Floating mini info card 2 */}
              <div className="hidden sm:flex absolute right-5 top-5 items-center gap-2 rounded-xl border border-white/80 bg-slate-950/90 px-3 py-1.5 text-xs font-medium text-white shadow-lg backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>Direct Tutor Access</span>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: MISSION STORYTELLING */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#0606cc]">
              Our Mission
            </p>
            <h2
              id="mission-heading"
              className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] text-slate-950 leading-[1.15]"
            >
              Education should open doors, not create barriers.
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-slate-600 max-w-xl">
              We believe every student deserves access to the right guidance and every passionate teacher deserves an opportunity to make a difference.
            </p>

            <div className="mt-8 space-y-3.5">
              {PRINCIPLES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-4 py-3.5 transition-colors hover:border-indigo-200 hover:bg-indigo-50/30"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200 text-[#0606cc] shadow-2xs">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <span className="text-base font-semibold text-slate-900">
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
