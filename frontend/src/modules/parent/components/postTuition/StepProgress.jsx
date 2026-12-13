import { Check } from "lucide-react";
import PostTuition3DIcon from "./PostTuition3DIcons";

export default function StepProgress({
  currentStep,
  totalSteps,
  stepTitles,
  onStepSelect,
}) {
  const denominator = Math.max(1, totalSteps - 1);
  const progress = Math.round(
    (Math.max(0, currentStep - 1) / denominator) * 100
  );

  return (
    <section
      aria-label="Requirement Progress"
      className="rounded-2xl border border-[#E6E2DA] bg-white p-5 shadow-[0_14px_38px_-24px_rgba(25,43,58,0.14)] sm:p-6"
    >
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E2DA]/80 pb-4">
        <div>
          <h2 className="text-base font-semibold tracking-tight text-[#192B3A] sm:text-lg">
            Requirement Progress
          </h2>
          <p className="mt-0.5 text-xs text-[#65717C] sm:text-[13px]">
            Guided 6-step requirement setup
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <span className="rounded-full border border-[#E6E2DA] bg-[#F7F5F0] px-3 py-1 text-xs font-semibold text-[#192B3A] tabular-nums">
            Step {currentStep} of {totalSteps}
          </span>
        </div>
      </div>

      {/* DESKTOP & TABLET: CONNECTED 3D HORIZONTAL JOURNEY */}
      <nav aria-label="Tuition posting steps" className="mt-6 hidden md:block">
        <div className="relative">
          {/* Background Track & Animated Progress Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[26px] right-[8%] left-[8%] h-[3px] rounded-full bg-[#EFECE5]"
          >
            <div
              style={{ width: `${progress}%` }}
              className="h-full rounded-full bg-gradient-to-r from-[#192B3A] via-[#B9684D] to-[#B9684D] transition-all duration-300 ease-out motion-reduce:transition-none"
            />
          </div>

          <ol className="relative z-10 grid grid-cols-6 gap-2 lg:gap-3">
            {stepTitles.map((step, idx) => {
              const stepNum = idx + 1;
              const isActive = stepNum === currentStep;
              const isCompleted = stepNum < currentStep;
              const canJump = isCompleted && typeof onStepSelect === "function";

              return (
                <li key={step.title} className="min-w-0">
                  <button
                    type="button"
                    disabled={!canJump}
                    onClick={() => canJump && onStepSelect(stepNum)}
                    aria-current={isActive ? "step" : undefined}
                    className={`group flex w-full flex-col items-center rounded-2xl px-1.5 py-1 text-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] ${
                      canJump ? "cursor-pointer" : "cursor-default"
                    }`}
                  >
                    {/* 3D Step Pedestal */}
                    <div className="relative">
                      <div
                        className={`flex h-13 w-13 items-center justify-center rounded-2xl border p-1 transition-all duration-200 motion-reduce:transition-none ${
                          isActive
                            ? "-translate-y-1 border-[#B9684D] bg-[#F7F5F0] shadow-[0_14px_26px_-12px_rgba(185,104,77,0.45)] ring-4 ring-[#F7F5F0]"
                            : isCompleted
                            ? "border-[#DDE5DC] bg-white shadow-[0_8px_18px_-10px_rgba(25,43,58,0.16)] group-hover:-translate-y-0.5"
                            : "border-[#E6E2DA] bg-[#F7F5F0]/75 opacity-70"
                        }`}
                      >
                        <PostTuition3DIcon
                          iconKey={step.iconKey}
                          className={`h-10 w-10 transition-transform duration-200 motion-reduce:transform-none ${
                            isActive ? "scale-105" : ""
                          }`}
                        />
                      </div>

                      {/* Status Badge Corner */}
                      {isCompleted && (
                        <span
                          aria-hidden="true"
                          className="absolute -right-1.5 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#192B3A] text-white shadow-xs"
                        >
                          <Check size={10} strokeWidth={3} />
                        </span>
                      )}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute -right-1.5 -bottom-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#B9684D] text-[9px] font-bold text-white shadow-xs"
                        >
                          {stepNum}
                        </span>
                      )}
                    </div>

                    {/* Step Title */}
                    <span
                      className={`mt-2.5 line-clamp-2 text-[11.5px] leading-tight lg:text-xs ${
                        isActive
                          ? "font-semibold text-[#192B3A]"
                          : isCompleted
                          ? "font-medium text-[#192B3A]"
                          : "font-medium text-[#65717C]"
                      }`}
                    >
                      {step.shortTitle || step.title}
                    </span>

                    <span
                      className={`mt-0.5 text-[10px] font-medium ${
                        isActive
                          ? "text-[#B9684D]"
                          : isCompleted
                          ? "text-[#4D8B6F]"
                          : "text-[#65717C]/75"
                      }`}
                    >
                      {isActive
                        ? "In progress"
                        : isCompleted
                        ? "Completed"
                        : `Step ${stepNum}`}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </nav>

      {/* MOBILE: VERTICAL CONNECTED 3D TIMELINE */}
      <nav aria-label="Tuition posting steps" className="mt-5 md:hidden">
        <ol className="relative space-y-3">
          {/* Vertical Connecting Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 bottom-5 left-5 w-[2px] bg-[#E6E2DA]"
          >
            <div
              style={{ height: `${progress}%` }}
              className="w-full bg-[#B9684D] transition-all duration-300 motion-reduce:transition-none"
            />
          </div>

          {stepTitles.map((step, idx) => {
            const stepNum = idx + 1;
            const isActive = stepNum === currentStep;
            const isCompleted = stepNum < currentStep;
            const canJump = isCompleted && typeof onStepSelect === "function";

            return (
              <li key={step.title} className="relative">
                <button
                  type="button"
                  disabled={!canJump}
                  onClick={() => canJump && onStepSelect(stepNum)}
                  aria-current={isActive ? "step" : undefined}
                  className={`flex w-full items-center gap-3.5 rounded-xl border p-2.5 text-left transition-colors ${
                    isActive
                      ? "border-[#B9684D]/60 bg-[#F7F5F0]"
                      : isCompleted
                      ? "cursor-pointer border-[#DDE5DC] bg-white hover:border-[#192B3A]/30"
                      : "cursor-default border-[#E6E2DA]/70 bg-white/60 opacity-75"
                  }`}
                >
                  <div className="relative z-10 shrink-0">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border bg-white p-0.5 shadow-xs ${
                        isActive
                          ? "border-[#B9684D]"
                          : isCompleted
                          ? "border-[#192B3A]/25"
                          : "border-[#E6E2DA]"
                      }`}
                    >
                      <PostTuition3DIcon
                        iconKey={step.iconKey}
                        className="h-8 w-8"
                      />
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[10.5px] font-semibold tracking-wider text-[#65717C] uppercase">
                      Step {String(stepNum).padStart(2, "0")}
                    </p>
                    <p className="truncate text-sm font-semibold text-[#192B3A]">
                      {step.title}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${
                      isActive
                        ? "bg-[#B9684D] text-white"
                        : isCompleted
                        ? "bg-[#DDE5DC] text-[#192B3A]"
                        : "bg-[#F7F5F0] text-[#65717C]"
                    }`}
                  >
                    {isActive ? "Active" : isCompleted ? "Done" : "Next"}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>
    </section>
  );
}
