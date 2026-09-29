import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function StepProgress({
  currentStep,
  totalSteps,
  stepTitles,
}) {
  const activeMobileTabRef = useRef(null);

  const denominator = Math.max(1, totalSteps - 1);

  const progress =
    (Math.max(0, currentStep - 1) / denominator) * 100;

  useEffect(() => {
    if (activeMobileTabRef.current) {
      activeMobileTabRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [currentStep]);

  /*
   * Each step gets its own visual identity.
   * The index cycles through these colors automatically.
   */
  const iconStyles = [
    {
      bg: "bg-blue-50",
      border: "border-blue-100",
      icon: "text-blue-600",
      activeBg: "bg-blue-600",
      activeShadow: "shadow-blue-600/25",
    },
    {
      bg: "bg-violet-50",
      border: "border-violet-100",
      icon: "text-violet-600",
      activeBg: "bg-violet-600",
      activeShadow: "shadow-violet-600/25",
    },
    {
      bg: "bg-amber-50",
      border: "border-amber-100",
      icon: "text-amber-600",
      activeBg: "bg-amber-500",
      activeShadow: "shadow-amber-500/25",
    },
    {
      bg: "bg-emerald-50",
      border: "border-emerald-100",
      icon: "text-emerald-600",
      activeBg: "bg-emerald-600",
      activeShadow: "shadow-emerald-600/25",
    },
    {
      bg: "bg-rose-50",
      border: "border-rose-100",
      icon: "text-rose-600",
      activeBg: "bg-rose-600",
      activeShadow: "shadow-rose-600/25",
    },
    {
      bg: "bg-cyan-50",
      border: "border-cyan-100",
      icon: "text-cyan-600",
      activeBg: "bg-cyan-600",
      activeShadow: "shadow-cyan-600/25",
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.05)]">

      {/* =====================================================
          HEADER
      ====================================================== */}
      <div className="border-b border-slate-100 px-4 py-4 sm:px-6 sm:py-5">
        <div className="flex items-center justify-between gap-4">

          {/* TITLE */}
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />

              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 sm:text-[11px]">
                Tuition Setup
              </p>
            </div>

            <h2 className="mt-1 text-base font-black tracking-tight text-slate-950 sm:text-xl">
              Post Tuition Requirement
            </h2>
          </div>

          {/* STEP COUNTER */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, scale: 0.9, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 shadow-sm"
          >
            <span className="text-[11px] font-bold text-slate-900 sm:text-xs">
              {String(currentStep).padStart(2, "0")}
            </span>

            <span className="text-[10px] font-medium text-slate-400">
              /
            </span>

            <span className="text-[10px] font-semibold text-slate-500 sm:text-xs">
              {String(totalSteps).padStart(2, "0")}
            </span>
          </motion.div>
        </div>

        {/* =====================================================
            PREMIUM PROGRESS BAR
        ====================================================== */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-[10px] font-semibold text-slate-400">
              Progress
            </span>

            <motion.span
              key={Math.round(progress)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[10px] font-bold text-slate-700"
            >
              {Math.round(progress)}%
            </motion.span>
          </div>

          <div className="relative h-1.5 overflow-hidden rounded-full bg-slate-100">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{
                duration: 0.5,
                ease: "easeOut",
              }}
              className="relative h-full rounded-full bg-gradient-to-r from-blue-600 via-violet-600 to-emerald-500"
            >
              {/* Moving highlight */}
              <motion.div
                animate={{
                  x: ["-100%", "300%"],
                }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="absolute inset-y-0 w-16 bg-white/30 blur-sm"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* =====================================================
          DESKTOP STEPPER
      ====================================================== */}
      <div className="hidden px-6 py-7 lg:block">
        <div className="relative flex items-start justify-between">

          {/* BACKGROUND CONNECTION LINE */}
          <div className="absolute left-[7%] right-[7%] top-6 h-px bg-slate-200" />

          {/* ACTIVE CONNECTION LINE */}
          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${Math.max(
                0,
                Math.min(100, progress)
              ) * 0.86}%`,
            }}
            transition={{
              duration: 0.5,
              ease: "easeOut",
            }}
            className="absolute left-[7%] top-6 h-px bg-gradient-to-r from-blue-500 via-violet-500 to-emerald-500"
          />

          {stepTitles.map((item, index) => {
            const step = index + 1;
            const isActive = currentStep === step;
            const isCompleted = currentStep > step;

            const Icon = item?.icon;

            const colors =
              iconStyles[index % iconStyles.length];

            return (
              <div
                key={item.title}
                className="relative z-10 flex flex-1 flex-col items-center"
              >

                {/* ICON */}
                <motion.div
                  initial={false}
                  animate={{
                    scale: isActive ? 1.06 : 1,
                    y: isActive ? -1 : 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 25,
                  }}
                  className={`
                    relative flex h-12 w-12 items-center justify-center
                    rounded-2xl border transition-all duration-300
                    ${
                      isCompleted
                        ? "border-slate-900 bg-slate-900 text-white shadow-lg shadow-slate-900/15"
                        : isActive
                        ? `${colors.activeBg} border-transparent text-white shadow-lg ${colors.activeShadow}`
                        : `${colors.bg} ${colors.border} ${colors.icon}`
                    }
                  `}
                >
                  {/* Active glow */}
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className={`absolute inset-0 rounded-2xl ${colors.activeBg} opacity-20 blur-md`}
                    />
                  )}

                  <div className="relative z-10">
                    {isCompleted ? (
                      <Check size={18} strokeWidth={2.8} />
                    ) : Icon ? (
                      <Icon size={19} strokeWidth={2.2} />
                    ) : (
                      <span className="text-sm font-black">
                        {step}
                      </span>
                    )}
                  </div>
                </motion.div>

                {/* STEP NUMBER */}
                <span
                  className={`
                    mt-3 text-[9px] font-bold uppercase tracking-[0.16em]
                    ${
                      isActive
                        ? "text-slate-900"
                        : isCompleted
                        ? "text-slate-500"
                        : "text-slate-400"
                    }
                  `}
                >
                  Step {String(step).padStart(2, "0")}
                </span>

                {/* TITLE */}
                <p
                  className={`
                    mt-0.5 max-w-[110px] text-center text-xs font-bold
                    ${
                      isActive
                        ? "text-slate-950"
                        : isCompleted
                        ? "text-slate-600"
                        : "text-slate-400"
                    }
                  `}
                >
                  {item.title}
                </p>

                {/* ACTIVE DOT */}
                {isActive && (
                  <motion.div
                    layoutId="activeStepDot"
                    className={`mt-2 h-1 w-1 rounded-full ${colors.activeBg}`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* =====================================================
          MOBILE STEPPER
      ====================================================== */}
      <div className="scrollbar-none flex gap-2 overflow-x-auto px-3 py-3 lg:hidden">

        {stepTitles.map((item, index) => {
          const step = index + 1;
          const isActive = currentStep === step;
          const isCompleted = currentStep > step;

          const Icon = item?.icon;

          const colors =
            iconStyles[index % iconStyles.length];

          return (
            <motion.div
              ref={
                isActive
                  ? activeMobileTabRef
                  : null
              }
              whileTap={{ scale: 0.97 }}
              key={item.title}
              className={`
                relative flex min-w-[145px] shrink-0 items-center
                gap-3 rounded-2xl border p-2.5
                transition-all duration-300
                ${
                  isActive
                    ? "border-slate-900 bg-slate-950 text-white shadow-lg shadow-slate-900/10"
                    : isCompleted
                    ? "border-slate-200 bg-slate-50"
                    : "border-slate-100 bg-white"
                }
              `}
            >

              {/* MOBILE ICON */}
              <div
                className={`
                  flex h-9 w-9 shrink-0 items-center justify-center
                  rounded-xl border transition-all
                  ${
                    isCompleted
                      ? "border-slate-900 bg-slate-900 text-white"
                      : isActive
                      ? `${colors.activeBg} border-transparent text-white`
                      : `${colors.bg} ${colors.border} ${colors.icon}`
                  }
                `}
              >
                {isCompleted ? (
                  <Check size={15} strokeWidth={2.8} />
                ) : Icon ? (
                  <Icon size={16} strokeWidth={2.2} />
                ) : (
                  <span className="text-xs font-black">
                    {step}
                  </span>
                )}
              </div>

              {/* TEXT */}
              <div className="min-w-0">
                <p
                  className={`
                    text-[8px] font-bold uppercase tracking-[0.15em]
                    ${
                      isActive
                        ? "text-white/50"
                        : "text-slate-400"
                    }
                  `}
                >
                  Step {String(step).padStart(2, "0")}
                </p>

                <p
                  className={`
                    mt-0.5 truncate text-xs font-bold
                    ${
                      isActive
                        ? "text-white"
                        : isCompleted
                        ? "text-slate-800"
                        : "text-slate-500"
                    }
                  `}
                >
                  {item.title}
                </p>
              </div>

              {/* ACTIVE INDICATOR */}
              {isActive && (
                <motion.div
                  layoutId="mobileActiveIndicator"
                  className="absolute bottom-1.5 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-white/70"
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}