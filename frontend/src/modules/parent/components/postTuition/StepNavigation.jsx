import { ArrowLeft, ArrowRight, Loader2, ShieldCheck } from "lucide-react";

export default function StepNavigation({
  currentStep,
  totalSteps,
  nextStep,
  prevStep,
  isLoading = false,
}) {
  const isOtpTriggerStep = currentStep === 5;
  const isLastStep = currentStep === totalSteps;

  const primaryLabel = isLastStep
    ? "Verify & Post Tuition"
    : isOtpTriggerStep
    ? "Send Verification OTP"
    : "Continue";

  return (
    <div className="border-t border-[#E6E2DA] bg-[#F7F5F0]/75 px-4 py-4 sm:px-7 sm:py-5">
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Back Button */}
        <button
          type="button"
          disabled={currentStep === 1 || isLoading}
          onClick={prevStep}
          className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border px-5 text-sm font-medium transition-colors sm:w-auto ${
            currentStep === 1 || isLoading
              ? "cursor-not-allowed border-[#E6E2DA] bg-white/60 text-[#65717C]/50"
              : "cursor-pointer border-[#E6E2DA] bg-white text-[#192B3A] hover:border-[#192B3A]/40"
          }`}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          <span>Back</span>
        </button>

        {/* Step Readout (Desktop) */}
        <p className="hidden text-xs font-medium text-[#65717C] md:block">
          Step {currentStep} of {totalSteps}
        </p>

        {/* Primary Action Button */}
        <button
          type="button"
          disabled={isLoading}
          onClick={nextStep}
          className="group inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#192B3A] px-6 text-sm font-semibold text-[#F7F5F0] shadow-xs transition-colors duration-200 hover:bg-[#111F2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
        >
          {isLoading ? (
            <>
              <Loader2
                size={16}
                className="animate-spin motion-reduce:animate-none"
                aria-hidden="true"
              />
              <span>
                {isLastStep
                  ? "Verifying..."
                  : isOtpTriggerStep
                  ? "Sending OTP..."
                  : "Processing..."}
              </span>
            </>
          ) : isLastStep ? (
            <>
              <ShieldCheck
                size={16}
                className="text-[#DDE5DC]"
                aria-hidden="true"
              />
              <span>{primaryLabel}</span>
            </>
          ) : (
            <>
              <span>{primaryLabel}</span>
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
