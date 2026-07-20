import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function StepProgress({ currentStep, totalSteps, stepTitles }) {
  const activeMobileTabRef = useRef(null);

  // Safeguard division by zero or empty values
  const denominator = Math.max(1, totalSteps - 1);
  const progress = (Math.max(0, currentStep - 1) / denominator) * 100;

  // Auto-scroll the active step into position on mobile viewports
  useEffect(() => {
    if (activeMobileTabRef.current) {
      activeMobileTabRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [currentStep]);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      
      {/* HEADER BLOCK */}
      <div className="border-b border-slate-100 p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] sm:text-[13px] font-semibold uppercase tracking-wider text-blue-600">
              Tuition Setup
            </p>
            <h2 className="mt-0.5 text-lg font-black text-slate-900 sm:text-xl">
              Post Tuition Requirement
            </h2>
          </div>

          <motion.div
            key={currentStep}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="rounded-full  bg-slate-900 px-3 py-1 text-xs font-bold text-white tracking-tight"
          >
            Step {currentStep}  of {totalSteps}
          </motion.div>
        </div>

        {/* PROGRESS METRIC BAR */}
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="h-full rounded-full bg-slate-900"
          />
        </div>
      </div>

      {/* DESKTOP MATRIX FLOW (lg AND ABOVE) */}
      <div className="hidden items-center justify-between px-8 py-6 lg:flex">
        {stepTitles.map((item, index) => {
          const step = index + 1;
          const isActive = currentStep === step;
          const isCompleted = currentStep > step;
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="relative flex flex-1 flex-col items-center"
            >
              {/* Dynamic Connection Bridge Line */}
              {index !== stepTitles.length - 1 && (
                <div 
                  className={`absolute left-[50%] top-6 h-[2px] w-full transition-colors duration-300 ${
                    currentStep > step ? "bg-slate-900" : "bg-slate-200"
                  }`}
                  style={{ width: "100%", transform: "translateX(28px)" }}
                />
              )}

              {/* Circle Graphic Container */}
              <motion.div
                animate={{ scale: isActive ? 1.05 : 1 }}
                transition={{ duration: 0.2 }}
                className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border font-bold transition-all duration-300 ${
                  isCompleted
                    ? "border-slate-900 bg-slate-900 text-white"
                    : isActive
                    ? "border-slate-900 bg-slate-900 text-white shadow-md shadow-slate-900/10"
                    : "border-slate-200 bg-white text-slate-400"
                }`}
              >
                {isCompleted ? <Check size={18} /> : <Icon size={18} />}
              </motion.div>

              {/* Text Label */}
              <div className="mt-3 text-center">
                <p className={`text-xs font-bold ${isActive ? "text-slate-900" : "text-slate-400"}`}>
                  {item.title}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* ULTRA-SLIM HIGH DENSITY MOBILE RESPONSE VIEWPORT */}
      <div className="flex gap-1.5 overflow-x-auto p-3 lg:hidden scrollbar-none snap-x snap-mandatory">
        {stepTitles.map((item, index) => {
          const step = index + 1;
          const isActive = currentStep === step;
          const isCompleted = currentStep > step;
          const Icon = item.icon;

          return (
            <motion.div
              ref={isActive ? activeMobileTabRef : null}
              whileTap={{ scale: 0.98 }}
              key={item.title}
              className={`flex min-w-[140px] flex-1 snap-center items-center gap-2.5 rounded-xl border p-2.5 transition-all duration-300 ${
                isCompleted
                  ? "border-slate-950 bg-slate-950 text-white"
                  : isActive
                  ? "border-slate-900 bg-slate-900 text-white shadow-sm"
                  : "border-slate-100 bg-slate-50 text-slate-500"
              }`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                  isCompleted || isActive ? "bg-white/10 text-white" : "bg-white border border-slate-200 text-slate-400"
                }`}
              >
                {isCompleted ? <Check size={14} /> : <Icon size={14} />}
              </div>

              <div className="min-w-0 overflow-hidden">
                <p className="text-[9px] font-semibold uppercase tracking-wider opacity-60">
                  Step 0{step}
                </p>
                <p className="truncate text-xs font-bold tracking-tight">
                  {item.title}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

    </div>
  );
}