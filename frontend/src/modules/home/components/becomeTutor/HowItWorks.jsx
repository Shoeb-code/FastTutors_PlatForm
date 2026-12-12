import { motion, useReducedMotion } from "framer-motion";
import OnboardingIcon from "./OnboardingIcons";

export default function HowItWorks({ content }) {
  const shouldReduceMotion = useReducedMotion();
  if (!content) return null;
  const steps = content.steps || [];

  return (
    <section
      id="how-it-works"
      aria-labelledby="become-how-heading"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50/70 via-white to-slate-50/60 py-18 sm:py-24 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center">
          {content.eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0606cc]">
              {content.eyebrow}
            </p>
          )}
          <h2
            id="become-how-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-950"
          >
            {content.title}
          </h2>
          {content.subtitle && (
            <p className="mt-3 text-base text-slate-600">{content.subtitle}</p>
          )}
        </div>

        <div className="relative mt-16">
          {/* Desktop Curved Flowing 3D Pathway */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 130"
            fill="none"
            preserveAspectRatio="none"
            className="hidden lg:block pointer-events-none absolute top-6 left-[10%] w-[80%] h-28"
          >
            <path
              d="M 20 40 C 170 40, 230 95, 380 95 C 530 95, 620 40, 770 40 C 920 40, 1020 95, 1180 95"
              stroke="#E2E8F0"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
            <motion.path
              d="M 20 40 C 170 40, 230 95, 380 95 C 530 95, 620 40, 770 40 C 920 40, 1020 95, 1180 95"
              stroke="url(#onboard-path-grad)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.15, ease: "easeInOut" }}
            />
            <defs>
              <linearGradient id="onboard-path-grad" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0606CC" />
                <stop offset="0.35" stopColor="#7C3AED" />
                <stop offset="0.7" stopColor="#D97706" />
                <stop offset="1" stopColor="#10B981" />
              </linearGradient>
            </defs>
          </svg>

          {/* Mobile Vertical Connecting Line */}
          <div
            aria-hidden="true"
            className="sm:hidden absolute left-8 top-6 bottom-6 w-0.5 bg-gradient-to-b from-[#0606cc]/50 via-violet-300 to-emerald-400/60"
          />

          {/* Alternating Desktop Journey / 2x2 Tablet / Vertical Mobile */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 items-start">
            {steps.map((step, idx) => {
              const isOffsetDown = idx % 2 === 1;
              const delay = shouldReduceMotion ? 0 : idx * 0.14;

              return (
                <motion.div
                  key={step.number}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative flex sm:flex-col items-start sm:items-center text-left sm:text-center gap-5 sm:gap-0 pl-1 sm:pl-0 ${
                    isOffsetDown ? "lg:mt-14" : ""
                  }`}
                >
                  {/* 3D Icon Pedestal */}
                  <div className="relative shrink-0">
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-2 shadow-[0_14px_30px_-8px_rgba(15,23,42,0.12)] transition-transform duration-200 group-hover:-translate-y-1.5 group-hover:rotate-2">
                      <OnboardingIcon
                        stepKey={step.key}
                        className="h-14 w-14 sm:h-16 sm:w-16"
                      />
                    </div>
                  </div>

                  {/* Step Content */}
                  <div className="sm:mt-6">
                    <span className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-0.5 text-[11px] font-bold tracking-widest text-[#0606cc] tabular-nums">
                      {step.number}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-slate-950 transition-colors group-hover:text-[#0606cc]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 max-w-xs sm:mx-auto">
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
