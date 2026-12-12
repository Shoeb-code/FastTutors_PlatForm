import { motion, useReducedMotion } from "framer-motion";
import { Compass, Users, BookOpenCheck, Sprout } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Discover",
    description: "Find learning opportunities and the right educational support.",
    icon: Compass,
    accent: "from-[#0606cc] to-indigo-500",
  },
  {
    number: "02",
    title: "Connect",
    description: "Bring students, parents, and educators together.",
    icon: Users,
    accent: "from-indigo-600 to-violet-500",
  },
  {
    number: "03",
    title: "Learn",
    description: "Make learning more focused and engaging.",
    icon: BookOpenCheck,
    accent: "from-sky-600 to-indigo-600",
  },
  {
    number: "04",
    title: "Grow",
    description: "Build knowledge, confidence, and long-term progress.",
    icon: Sprout,
    accent: "from-emerald-600 to-teal-500",
  },
];

export default function HowFastTutorsWorks() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="process-heading"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-indigo-50/30 to-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#0606cc]">
            How It Works
          </p>
          <h2
            id="process-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950"
          >
            How FastTutors brings people together
          </h2>
        </div>

        <div className="relative mt-14">
          {/* Desktop horizontal connector line */}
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
                  {/* 3D Icon Pedestal + Step Badge */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${step.accent} text-white shadow-md shadow-indigo-900/15 transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <span className="text-xs font-bold tracking-widest text-slate-400">
                      STEP {step.number}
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
