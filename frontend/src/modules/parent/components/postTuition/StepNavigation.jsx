import { motion } from "framer-motion";
import {ArrowLeft,ArrowRight, ShieldCheck,} from "lucide-react";

export default function StepNavigation({currentStep,totalSteps,nextStep,prevStep,isLoading = false,}) {

  const isLastStep = currentStep === totalSteps;
  return (
    <>
      {/* DESKTOP */}
      <div className="hidden items-center justify-between border-t border-slate-100 bg-slate-50 p-6 md:flex">

        {/* BACK */}
        <motion.button
          whileHover={{y: -2,}}
          whileTap={{scale: 0.97,}}
          disabled={currentStep === 1}

          onClick={prevStep}
          className={`inline-flex items-center gap-2 rounded-[22px] px-6 py-3 font-semibold transition-all duration-300

          ${
            currentStep === 1
              ? "cursor-not-allowed bg-slate-100 text-slate-400"
              : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
          }
          `}
        >
          <ArrowLeft size={18} />

          Back
        </motion.button>

        {/* STEP COUNT */}
        <div className="text-center">

          <p className="text-sm font-medium text-slate-500">
            Step{" "} {currentStep}{" "} of{" "} {totalSteps}
          </p>

          <div className="mt-2 flex gap-2">

            {Array.from({length:totalSteps,}).map((_, index) => (
                <motion.div
                  key={index}
                  animate={{ width:currentStep === index + 1? 30: 10,}}
                  className={`h-2 rounded-full transition-all duration-300
                  ${ currentStep > index ? "bg-slate-900" : "bg-slate-200"}
                  `}
                />
              )
            )}
          </div>
        </div>

        {/* NEXT / SUBMIT */}
        <motion.button
          whileHover={{y: -2, scale: 1.01,}}
          whileTap={{scale: 0.98,}}
          disabled={isLoading}
          onClick={nextStep }

          className="group inline-flex items-center gap-2 rounded-[22px] bg-slate-900 px-7 py-4 font-semibold text-white shadow-lg transition duration-300 hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
        >

          {isLoading ? (
            <>
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Processing...
            </>
          ) : isLastStep ? (
            <>
              Verify & Submit
              <ShieldCheck size={18} />
            </>
          ) : (
            <>
              Continue
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </>
          )}
        </motion.button>
      </div>

      {/* MOBILE STICKY */}
      <div className="sticky bottom-0 z-40 border-t border-slate-200 bg-white/90 p-4 backdrop-blur-xl md:hidden">

        <div className="flex items-center gap-3">

          {/* BACK */}
          <motion.button
            whileTap={{scale: 0.96,}}
            disabled={ currentStep === 1}
            onClick={prevStep}
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-[20px] transition

            ${
              currentStep === 1
                ? "bg-slate-100 text-slate-400"
                : "border border-slate-200 bg-white text-slate-700"
            }
            `}
          >
            <ArrowLeft size={20} />
          </motion.button>

          {/* MAIN BUTTON */}
          <motion.button
            whileTap={{ scale: 0.98,}}
            disabled={ isLoading }
            onClick={ nextStep }
            className="flex h-14 flex-1 items-center justify-center gap-2 rounded-[20px] bg-slate-900 px-5 font-semibold text-white shadow-lg transition hover:bg-black disabled:opacity-60"
          >

            {isLoading ? (
              <>
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Processing
              </>
            ) : isLastStep ? (
              <>
                Submit
                <ShieldCheck size={18} />
              </>
            ) : (
              <>
                Continue
                <ArrowRight size={18} />
              </>
            )}
          </motion.button>
        </div>
      </div>
    </>
  );
}