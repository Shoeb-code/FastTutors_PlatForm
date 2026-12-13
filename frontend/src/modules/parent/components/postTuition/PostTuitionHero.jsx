import PostTuition3DIcon from "./PostTuition3DIcons";

export default function PostTuitionHero() {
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

          {/* RIGHT: SUBTLE 3D EDUCATIONAL COMPOSITION (DESKTOP) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="ml-auto flex max-w-[420px] items-center gap-4 rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] p-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-[#E6E2DA] bg-white p-1.5 shadow-[0_10px_24px_-12px_rgba(25,43,58,0.16)]">
                <PostTuition3DIcon iconKey="hero" className="h-16 w-16" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-semibold tracking-[0.12em] text-[#B9684D] uppercase">
                  Custom Tuition Request
                </p>
                <p className="mt-1 text-sm font-semibold text-[#192B3A]">
                  Tailored to your academic goals
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#65717C]">
                  Specify subjects, location, teaching mode, and monthly budget
                  in one structured flow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
