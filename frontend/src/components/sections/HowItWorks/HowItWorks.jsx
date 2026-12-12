import { motion, useReducedMotion } from "framer-motion";
import ProcessIcon from "./ProcessIcons";

export default function HowItWorks({ id, content }) {
  const shouldReduceMotion = useReducedMotion();
  if (!content) return null;
  const steps = content.steps || [];

  return (
    <section
      id={id}
      aria-labelledby="home-how-heading"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50/80 via-white to-slate-50/70 py-18 sm:py-26 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          {content.eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0606cc]">
              {content.eyebrow}
            </p>
          )}
          <h2
            id="home-how-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-950"
          >
            {content.title}
          </h2>
          {content.subtitle && (
            <p className="mt-3 text-base text-slate-600">{content.subtitle}</p>
          )}
        </div>

        {/* DESKTOP: HORIZONTAL CONNECTED 3D JOURNEY */}
        <div className="relative mt-16">
          {/* Flowing Curved SVG Connecting Line (Desktop) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 100"
            fill="none"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute top-7 left-[10%] w-[80%] h-20"
          >
            <path
              d="M 20 50 Q 210 10, 400 50 T 780 50 T 1180 50"
              stroke="#E2E8F0"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
            <motion.path
              d="M 20 50 Q 210 10, 400 50 T 780 50 T 1180 50"
              stroke="url(#journey-line-grad)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 1.15, ease: "easeInOut" }}
            />
            <defs>
              <linearGradient id="journey-line-grad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0606CC" />
                <stop offset="0.5" stopColor="#4F46E5" />
                <stop offset="1" stopColor="#10B981" />
              </linearGradient>
            </defs>
          </svg>

          {/* MOBILE/TABLET: VERTICAL CONNECTING LINE */}
          <div
            aria-hidden="true"
            className="lg:hidden absolute left-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-[#0606cc]/40 via-indigo-300 to-emerald-400/50"
          />

          <div className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {steps.map((step, idx) => {
              const delay = shouldReduceMotion ? 0 : idx * 0.22;

              return (
                <motion.div
                  key={step.number}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative flex lg:flex-col items-start lg:items-center text-left lg:text-center gap-5 lg:gap-0 pl-2 lg:pl-0"
                >
                  {/* 3D Icon Pedestal + Glowing Connection Node */}
                  <div className="relative shrink-0">
                    {/* Ambient hover light glow */}
                    <div
                      aria-hidden="true"
                      className="absolute -inset-2 rounded-3xl bg-indigo-400/15 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <div className="relative rounded-2xl border border-slate-200/80 bg-white p-2 shadow-[0_12px_30px_-8px_rgba(15,23,42,0.1)] transition-transform duration-300 group-hover:-translate-y-1.5">
                      <ProcessIcon stepKey={step.key} className="h-14 w-14 sm:h-16 sm:w-16" />
                    </div>

                    {/* Glowing node dot */}
                    <span
                      aria-hidden="true"
                      className="hidden lg:flex absolute -bottom-2 left-1/2 -translate-x-1/2 h-3.5 w-3.5 items-center justify-center rounded-full bg-white ring-2 ring-[#0606cc]/30"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#0606cc]" />
                    </span>
                  </div>

                  {/* Step Text */}
                  <div className="lg:mt-7">
                    <span className="inline-block text-[11px] font-bold tracking-[0.14em] text-[#0606cc] tabular-nums">
                      STEP {step.number}
                    </span>
                    <h3 className="mt-1.5 text-lg sm:text-xl font-bold text-slate-950 transition-colors group-hover:text-[#0606cc]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 max-w-xs lg:mx-auto">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
