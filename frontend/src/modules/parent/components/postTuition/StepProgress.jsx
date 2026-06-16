import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function StepProgress({
  currentStep,
  totalSteps,
  stepTitles,
}) {

  const progress =
    ((currentStep - 1) /
      (totalSteps - 1)) *
    100;

  return (
    <div className="overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_15px_50px_rgba(15,23,42,0.06)]">

      {/* TOP */}
      <div className="border-b border-slate-100 p-5 md:p-7">

        <div className="flex items-center justify-between">

          <div>
            <p className="text-sm font-medium text-slate-500">
              Tuition Setup
            </p>

            <h2 className="mt-1 text-xl font-black text-slate-900 md:text-2xl">
              Post Tuition
            </h2>
          </div>

          <motion.div
            key={currentStep}
            initial={{
              scale: 0.9,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
          >
            Step{" "}
            {currentStep} /{" "}
            {totalSteps}
          </motion.div>
        </div>

        {/* PROGRESS */}
        <div className="mt-6 h-3 overflow-hidden rounded-full bg-slate-100">

          <motion.div
            initial={{
              width: 0,
            }}
            animate={{
              width: `${progress}%`,
            }}
            transition={{
              duration: 0.5,
              ease:
                "easeInOut",
            }}
            className="h-full rounded-full bg-gradient-to-r from-slate-900 via-slate-700 to-slate-500"
          />
        </div>
      </div>

      {/* DESKTOP */}
      <div className="hidden items-center justify-between px-6 py-7 lg:flex">

        {stepTitles.map(
          (
            item,
            index
          ) => {

            const step =
              index + 1;

            const isActive =
              currentStep ===
              step;

            const isCompleted =
              currentStep >
              step;

            const Icon =
              item.icon;

            return (
              <div
                key={
                  item.title
                }
                className="relative flex flex-1 flex-col items-center"
              >

                {/* Line */}
                {index !==
                  stepTitles.length -
                    1 && (
                  <div className="absolute left-[60%] top-7 h-[2px] w-full bg-slate-200" />
                )}

                {/* Circle */}
                <motion.div
                  animate={{
                    scale:
                      isActive
                        ? 1.08
                        : 1,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                  className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-[20px] border transition-all duration-300

                  ${
                    isCompleted
                      ? "border-slate-900 bg-slate-900 text-white"

                      : isActive
                      ? "border-slate-900 bg-slate-900 text-white shadow-lg"

                      : "border-slate-200 bg-white text-slate-500"
                  }
                  `}
                >

                  {isCompleted ? (
                    <Check
                      size={
                        22
                      }
                    />
                  ) : (
                    <Icon
                      size={
                        22
                      }
                    />
                  )}
                </motion.div>

                {/* Text */}
                <div className="mt-4 text-center">

                  <p
                    className={`text-sm font-bold

                    ${
                      isActive
                        ? "text-slate-900"

                        : "text-slate-500"
                    }
                    `}
                  >
                    {item.title}
                  </p>
                </div>
              </div>
            );
          }
        )}
      </div>

      {/* MOBILE */}
      <div className="flex gap-2 overflow-x-auto p-4 lg:hidden scrollbar-hide">

        {stepTitles.map(
          (
            item,
            index
          ) => {

            const step =
              index + 1;

            const isActive =
              currentStep ===
              step;

            const isCompleted =
              currentStep >
              step;

            const Icon =
              item.icon;

            return (
              <motion.div
                whileTap={{
                  scale: 0.97,
                }}
                key={
                  item.title
                }
                className={`min-w-fit rounded-[22px] border px-4 py-3 transition-all duration-300

                ${
                  isCompleted
                    ? "border-slate-900 bg-slate-900 text-white"

                    : isActive
                    ? "border-slate-900 bg-slate-900 text-white"

                    : "border-slate-200 bg-white text-slate-600"
                }
                `}
              >

                <div className="flex items-center gap-3">

                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-[14px]

                    ${
                      isCompleted ||
                      isActive
                        ? "bg-white/10"

                        : "bg-slate-100"
                    }
                    `}
                  >
                    {isCompleted ? (
                      <Check
                        size={
                          18
                        }
                      />
                    ) : (
                      <Icon
                        size={
                          18
                        }
                      />
                    )}
                  </div>

                  <div>
                    <p className="text-xs font-medium opacity-70">
                      Step {step}
                    </p>

                    <p className="text-sm font-bold whitespace-nowrap">
                      {
                        item.title
                      }
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          }
        )}
      </div>
    </div>
  );
}