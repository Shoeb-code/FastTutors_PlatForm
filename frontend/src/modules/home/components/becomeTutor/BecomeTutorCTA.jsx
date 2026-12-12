import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, UserCheck } from "lucide-react";

export default function BecomeTutorCTA({ content, isTutorUser = false }) {
  if (!content) return null;

  const primaryHref = isTutorUser
    ? content.primaryCta?.authTutorHref || "/tutor/edit-profile"
    : content.primaryCta?.href || "/tutor-register";

  const scrollToProcess = (e) => {
    if (content.secondaryCta?.href === "#how-it-works") {
      e.preventDefault();
      const target = document.getElementById("how-it-works");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      aria-labelledby="become-cta-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#070b24] via-[#0d1546] to-[#0606cc]/90 py-18 sm:py-24 text-white"
    >
      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: CONVERSION COPY */}
          <div className="lg:col-span-7">
            {content.eyebrow && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-200">
                {content.eyebrow}
              </p>
            )}
            <h2
              id="become-cta-heading"
              className="mt-3 text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.03em] text-white leading-[1.08]"
            >
              {content.title}
            </h2>
            {content.description && (
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl">
                {content.description}
              </p>
            )}

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                to={primaryHref}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-slate-950 shadow-lg hover:bg-slate-100 transition-colors"
              >
                <span>
                  {isTutorUser ? "Edit Your Tutor Profile" : content.primaryCta?.label}
                </span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>

              <a
                href={content.secondaryCta?.href || "#how-it-works"}
                onClick={scrollToProcess}
                className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white hover:bg-white/15 transition-colors"
              >
                {content.secondaryCta?.label || "Explore How It Works"}
              </a>
            </div>
          </div>

          {/* RIGHT: REFINED 3D CONNECTION VISUAL */}
          <div className="lg:col-span-5 [perspective:1200px]">
            <div className="rounded-3xl border border-white/15 bg-white/8 p-5 sm:p-6 shadow-2xl backdrop-blur-md">
              <div className="rounded-2xl border border-white/15 bg-slate-950/70 p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0606cc] text-white">
                    <UserCheck size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">
                      Your Tutor Profile
                    </p>
                    <p className="text-xs text-slate-300">
                      Subjects · Experience · Fee
                    </p>
                  </div>
                </div>

                <div className="my-4 flex items-center gap-2">
                  <div className="h-px flex-1 bg-white/15" />
                  <span className="rounded-full border border-indigo-400/30 bg-indigo-500/20 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-indigo-200">
                    Connects to
                  </span>
                  <div className="h-px flex-1 bg-white/15" />
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300">
                    <BookOpen size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Students &amp; Parents Searching
                    </p>
                    <p className="text-[11px] text-slate-300">
                      Directory discovery &amp; tuition requests
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
