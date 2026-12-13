import { ArrowRight } from "lucide-react";
import PostTuition3DIcon from "./PostTuition3DIcons";

export default function PostTuitionHero() {
  const handleStartRequest = () => {
    const firstInput = document.getElementById("parent-name-input");
    if (firstInput) {
      firstInput.scrollIntoView({ behavior: "smooth", block: "center" });
      firstInput.focus({ preventScroll: true });
      return;
    }
    window.scrollTo({ top: 320, behavior: "smooth" });
  };

  return (
    <header className="border-b border-[#E6E2DA] bg-white">
      <div className="mx-auto max-w-[1300px] px-4 py-8 sm:px-6 sm:py-11 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: COMPACT EDITORIAL INTRODUCTION */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 bg-[#B9684D]"
              />
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#65717C] uppercase">
                Find Your Right Tutor
              </p>
            </div>

            <h1 className="mt-3.5 max-w-[560px] text-[30px] leading-[1.13] font-semibold tracking-[-0.028em] text-[#192B3A] sm:text-[38px] lg:text-[42px]">
              Tell us what you{" "}
              <span className="text-[#B9684D]">want to learn.</span>
            </h1>

            <p className="mt-3 max-w-[520px] text-sm leading-[1.68] text-[#65717C] sm:text-base">
              Share your learning requirements and connect with tutors who match
              your goals, schedule, and budget.
            </p>
          </div>

          {/* RIGHT: PREMIUM CUSTOM TUITION REQUEST BOX */}
          <div className="lg:col-span-5">
            <div className="ml-auto w-full max-w-[460px] rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] p-5 shadow-[0_14px_34px_-22px_rgba(25,43,58,0.16)] transition-colors duration-200 hover:border-[#192B3A]/25 sm:p-6">
              <div className="flex items-start gap-4 sm:gap-5">
                {/* Prominent Colourful 3D Icon Container */}
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#E6E2DA] bg-white p-1.5 shadow-[0_12px_26px_-14px_rgba(25,43,58,0.2)] sm:h-20 sm:w-20">
                  <PostTuition3DIcon
                    iconKey="hero"
                    className="h-12 w-12 sm:h-16 sm:w-16"
                  />
                </div>

                {/* Heading & Description */}
                <div className="min-w-0 flex-1">
                  <p className="text-[10.5px] font-semibold tracking-[0.14em] text-[#B9684D] uppercase">
                    Tailored to your academic goals
                  </p>
                  <h2 className="mt-1 text-base font-semibold tracking-tight text-[#192B3A] sm:text-lg">
                    Custom Tuition Request
                  </h2>
                  <p className="mt-1.5 max-w-[300px] text-xs leading-relaxed text-[#65717C] sm:text-[13px]">
                    Specify subjects, location, teaching mode, and monthly
                    budget in one structured flow.
                  </p>
                </div>
              </div>

              {/* Refined CTA Bar */}
              <div className="mt-5 border-t border-[#E6E2DA] pt-4">
                <button
                  type="button"
                  onClick={handleStartRequest}
                  className="group inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#192B3A] px-5 py-2.5 text-sm font-semibold text-[#F7F5F0] transition-colors duration-200 hover:bg-[#111F2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0] sm:w-auto"
                >
                  <span>Start Your Request</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
