import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function PricingCTA({ content }) {
  if (!content) return null;

  const scrollToPlans = (e) => {
    if (content.ctaHref === "#pricing-plans") {
      e.preventDefault();
      const target = document.getElementById("pricing-plans");
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      aria-labelledby="pricing-cta-heading"
      className="relative overflow-hidden bg-gradient-to-br from-[#070b24] via-[#0d1546] to-[#0606cc]/90 py-18 sm:py-24 text-white"
    >
      <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {content.eyebrow && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-200">
                {content.eyebrow}
              </p>
            )}
            <h2
              id="pricing-cta-heading"
              className="mt-3 text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.03em] text-white leading-[1.1]"
            >
              {content.title}
            </h2>
            {content.description && (
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-300 max-w-xl">
                {content.description}
              </p>
            )}

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <a
                href={content.ctaHref || "#pricing-plans"}
                onClick={scrollToPlans}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-slate-950 shadow-lg hover:bg-slate-100 transition-colors"
              >
                <span>{content.ctaLabel || "Explore Plans"}</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </a>

              {content.secondaryHref && (
                <Link
                  to={content.secondaryHref}
                  className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm sm:text-[15px] font-semibold text-white hover:bg-white/15 transition-colors"
                >
                  {content.secondaryLabel || "Browse Tutors"}
                </Link>
              )}
            </div>
          </div>

          {/* RIGHT: SUBTLE LAYERED 3D PLAN PROGRESSION VISUAL */}
          <div className="lg:col-span-5 [perspective:1200px]">
            <div className="rounded-3xl border border-white/15 bg-white/8 p-5 sm:p-6 shadow-2xl backdrop-blur-md">
              <div className="rounded-2xl border border-white/15 bg-slate-950/75 p-5 space-y-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-200">
                  Included Across All Parent Plans
                </p>
                {[
                  "Direct phone & WhatsApp contact unlocks",
                  "30-day access & usage dashboard",
                  "Zero middleman commission on tutor fees",
                ].map((line) => (
                  <div key={line} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 size={15} className="shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
