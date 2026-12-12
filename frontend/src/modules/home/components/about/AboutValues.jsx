import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, BookOpen, ShieldCheck, TrendingUp } from "lucide-react";

const VALUES = [
  {
    title: "Student First",
    description: "Every learning journey matters.",
    icon: GraduationCap,
    pedestal: "from-[#0606cc] to-indigo-500",
  },
  {
    title: "Quality Education",
    description: "Make understanding the priority.",
    icon: BookOpen,
    pedestal: "from-sky-600 to-blue-600",
  },
  {
    title: "Trusted Connections",
    description: "Bring learners and educators together.",
    icon: ShieldCheck,
    pedestal: "from-amber-500 to-orange-500",
  },
  {
    title: "Continuous Growth",
    description: "Celebrate every step forward.",
    icon: TrendingUp,
    pedestal: "from-emerald-600 to-teal-500",
  },
];

export default function AboutValues() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="values-heading"
      className="bg-slate-50/80 py-16 sm:py-24 border-t border-slate-200/70"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.09em] text-[#0606cc]">
            Our Values
          </p>
          <h2
            id="values-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-tight text-slate-950"
          >
            Principles that guide every session.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((val, idx) => {
            const Icon = val.icon;
            return (
              <motion.div
                key={val.title}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group rounded-3xl border border-slate-200/90 bg-white p-6 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-slate-300"
              >
                {/* Layered 3D-style icon pedestal */}
                <div className="relative inline-flex">
                  <div
                    aria-hidden="true"
                    className={`absolute inset-0 translate-x-1 translate-y-1 rounded-2xl bg-gradient-to-br ${val.pedestal} opacity-20 blur-[2px]`}
                  />
                  <div
                    className={`relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${val.pedestal} text-white shadow-md transition-transform duration-300 group-hover:scale-105`}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </div>
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-950">
                  {val.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {val.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
