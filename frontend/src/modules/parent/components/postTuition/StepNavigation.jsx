import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";

export default function StepNavigation({
  currentStep,
  totalSteps,
  nextStep,
  prevStep,
  isLoading = false,
}) {
  const isLastStep = currentStep === totalSteps;

  return (
    <>
      {/* DESKTOP DESPATCH FLOW */}
      <div className="hidden items-center justify-between border-t border-slate-100 bg-slate-50 p-5 md:flex">
        
        {/* BACK ACTION */}
        <motion.button
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          disabled={currentStep === 1}
          onClick={prevStep}
          className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition-all duration-200 ${
            currentStep === 1
              ? "cursor-not-allowed bg-slate-100 text-slate-400"
              : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          <ArrowLeft size={14} />
          Back
        </motion.button>

        {/* STEP DOTS INDICATOR CONTAINER */}
        <div className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Step {currentStep} of {totalSteps}
          </p>
          <div className="mt-2 flex gap-1.5 justify-center">
            {Array.from({ length: totalSteps }).map((_, index) => (
              <motion.div
                key={index}
                animate={{ width: currentStep === index + 1 ? 24 : 8 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className={`h-1.5 rounded-full ${
                  currentStep > index ? "bg-slate-900" : "bg-slate-200"
                }`}
              />
            ))}
          </div>
        </div>

        {/* ADVANCE SUBMIT MATRIX */}
        <motion.button
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          disabled={isLoading}
          onClick={nextStep}
          className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? (
            <>
              <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              <span>Processing...</span>
            </>
          ) : isLastStep ? (
            <>
              <span>Verify & Submit</span>
              <ShieldCheck size={14} className="text-emerald-400" />
            </>
          ) : (
            <>
              <span>Continue</span>
              <ArrowRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </>
          )}
        </motion.button>
      </div>

      {/* ULTRA-SLIM HIGH DENSITY MOBILE STICKY VIEWPORT */}
      <div className="sticky bottom-0 z-40 border-t border-slate-200 bg-white/80 p-3 backdrop-blur-md md:hidden">
        <div className="flex items-center gap-2">
          
          {/* MOBILE BACK ACTION */}
          <motion.button
            whileTap={{ scale: 0.97 }}
            disabled={currentStep === 1}
            onClick={prevStep}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all duration-200 ${
              currentStep === 1
                ? "bg-slate-100 text-slate-300"
                : "border border-slate-200 bg-white text-slate-600 active:bg-slate-50"
            }`}
          >
            <ArrowLeft size={16} />
          </motion.button>

          {/* MOBILE PRIMARY INTERACTION ACTION */}
          <motion.button
            whileTap={{ scale: 0.98 }}
            disabled={isLoading}
            onClick={nextStep}
            className="flex h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 text-xs font-bold text-white shadow-sm transition-colors active:bg-slate-800 disabled:opacity-60"
          >
            {isLoading ? (
              <>
                <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                <span>Processing</span>
              </>
            ) : isLastStep ? (
              <>
                <span>Submit Requirements</span>
                <ShieldCheck size={15} className="text-emerald-400" />
              </>
            ) : (
              <>
                <span>Continue</span>
                <ArrowRight size={15} />
              </>
            )}
          </motion.button>
          
        </div>
      </div>
    </>
  );
}