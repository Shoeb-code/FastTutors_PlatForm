import { motion, useReducedMotion } from "framer-motion";
import { Compass, Users, BookOpenCheck, TrendingUp } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Discover",
    description: "Explore available learning opportunities.",
    icon: Compass,
    gradient: "from-[#0606cc] to-indigo-500",
  },
  {
    number: "02",
    title: "Connect",
    description: "Find the right student or educator.",
    icon: Users,
    gradient: "from-indigo-600 to-violet-500",
  },
  {
    number: "03",
    title: "Learn",
    description: "Build understanding through personalized guidance.",
    icon: BookOpenCheck,
    gradient: "from-sky-600 to-indigo-600",
  },
  {
    number: "04",
    title: "Grow",
    description: "Make progress with consistent learning.",
    icon: TrendingUp,
    gradient: "from-emerald-600 to-teal-500",
  },
];

export default function HomeProcess() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="home-process-heading"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-indigo-50/25 to-white py-18 sm:py-24 border-y border-slate-200/70"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#0606cc]">
            How FastTutors Works
          </p>
          <h2
            id="home-process-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950"
          >
            Learning, made simpler.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            From finding the right match to making meaningful progress.
          </p>
        </div>

        <div className="relative mt-14">
          {/* Desktop horizontal connector */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-gradient-to-r from-indigo-200 via-indigo-400/60 to-emerald-200"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="group relative rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-indigo-200"
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${step.gradient} text-white shadow-md shadow-indigo-900/15 transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-slate-400">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-950">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
