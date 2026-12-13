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
      className="relative overflow-hidden border-b border-slate-200/80 bg-[#FAFAFC] py-20 sm:py-28"
    >
      {/* Subtle ambient background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 h-72 w-72 rounded-full bg-indigo-100/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 bottom-0 h-72 w-72 rounded-full bg-violet-100/35 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          {content.eyebrow && (
            <p className="inline-flex items-center rounded-full border border-indigo-200/80 bg-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#0606cc] uppercase shadow-2xs">
              {content.eyebrow}
            </p>
          )}
          <h2
            id="home-how-heading"
            className="mt-4 text-3xl font-bold tracking-[-0.025em] text-slate-950 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            {content.title}
          </h2>
          {content.subtitle && (
            <p className="mt-3.5 text-base leading-relaxed text-slate-600 sm:text-lg">
              {content.subtitle}
            </p>
          )}
        </div>

        {/* CONNECTED 3D JOURNEY */}
        <div className="relative mt-16 lg:mt-20">
          {/* Desktop: Flowing Curved SVG Connector */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 120"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-10 right-[11%] left-[11%] hidden h-24 w-[78%] lg:block"
          >
            <path
              d="M 10 62 C 160 14, 240 14, 400 62 C 560 110, 640 110, 800 62 C 960 14, 1040 14, 1190 62"
              stroke="#E2E8F0"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
            <motion.path
              d="M 10 62 C 160 14, 240 14, 400 62 C 560 110, 640 110, 800 62 C 960 14, 1040 14, 1190 62"
              stroke="url(#how-journey-grad)"
              strokeWidth="3"
              strokeLinecap="round"
              initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 1.1, ease: "easeInOut" }}
            />
            <defs>
              <linearGradient
                id="how-journey-grad"
                x1="0"
                y1="0"
                x2="1200"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#4F46E5" />
                <stop offset="0.35" stopColor="#7C3AED" />
                <stop offset="0.7" stopColor="#2563EB" />
                <stop offset="1" stopColor="#F59E0B" />
              </linearGradient>
            </defs>
          </svg>

          {/* Mobile: Vertical Connected Timeline Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 bottom-10 left-[44px] w-0.5 bg-gradient-to-b from-indigo-300 via-violet-300 to-amber-300 md:hidden"
          />

          {/* Responsive Grid: 1 col vertical mobile, 2x2 tablet, 4-col horizontal desktop */}
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-10 md:gap-y-12 lg:grid-cols-4 lg:gap-8">
            {steps.map((step) => {
              return (
                <div
                  key={step.number}
                  className="group relative flex items-start gap-5 md:flex-col md:items-center md:gap-0 md:text-center"
                >
                  {/* 3D Illustration Stage */}
                  <div className="relative z-10 shrink-0">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-2 rounded-full bg-indigo-400/15 opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <div
                      className={`relative flex h-[88px] w-[88px] items-center justify-center rounded-3xl bg-white/80 p-1 shadow-[0_14px_32px_-12px_rgba(30,27,75,0.12)] ring-1 ring-slate-200/70 md:h-32 md:w-32 md:bg-transparent md:p-0 md:shadow-none md:ring-0 ${
                        shouldReduceMotion
                          ? ""
                          : "transition-transform duration-300 group-hover:-translate-y-2 group-hover:[transform:perspective(600px)_rotateX(5deg)_rotateY(-5deg)]"
                      }`}
                    >
                      <ProcessIcon
                        stepKey={step.key}
                        className="h-20 w-20 md:h-28 md:w-28 lg:h-[118px] lg:w-[118px]"
                      />
                    </div>
                  </div>

                  {/* Step Number, Heading & Description */}
                  <div className="min-w-0 flex-1 pt-0.5 md:mt-5 md:pt-0">
                    <div className="flex items-baseline gap-2.5 md:justify-center">
                      <span className="font-mono text-2xl font-bold tracking-tight text-indigo-200 transition-colors duration-300 group-hover:text-indigo-500 sm:text-3xl">
                        {step.number}
                      </span>
                      <h3 className="text-lg font-bold tracking-tight text-slate-950 transition-colors duration-200 group-hover:text-[#0606cc] sm:text-xl">
                        {step.title}
                      </h3>
                    </div>

                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600 md:mx-auto">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
