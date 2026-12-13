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
      className="bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] p-7 sm:p-10 lg:p-12">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              {content.eyebrow && (
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-[2px] w-7 bg-[#B9684D]"
                  />
                  <p className="text-[11px] font-semibold tracking-[0.16em] text-[#65717C] uppercase">
                    {content.eyebrow}
                  </p>
                </div>
              )}

              <h2
                id="pricing-cta-heading"
                className="mt-4 text-3xl leading-[1.13] font-semibold tracking-[-0.025em] text-[#192B3A] sm:text-4xl lg:text-[42px]"
              >
                {content.title}
              </h2>

              {content.description && (
                <p className="mt-3.5 max-w-xl text-base leading-relaxed text-[#65717C]">
                  {content.description}
                </p>
              )}

              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <a
                  href={content.ctaHref || "#pricing-plans"}
                  onClick={scrollToPlans}
                  className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#192B3A] px-6 text-sm font-semibold text-[#F7F5F0] transition-colors duration-200 hover:bg-[#111F2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0] sm:text-[15px]"
                >
                  <span>{content.ctaLabel || "Explore Plans"}</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  />
                </a>

                {content.secondaryHref && (
                  <Link
                    to={content.secondaryHref}
                    className="inline-flex h-12 items-center justify-center rounded-xl border border-[#D8D2C7] bg-white px-6 text-sm font-semibold text-[#192B3A] transition-colors duration-200 hover:border-[#192B3A]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0] sm:text-[15px]"
                  >
                    {content.secondaryLabel || "Browse Tutors"}
                  </Link>
                )}
              </div>
            </div>

            {/* RIGHT: CLEAN PLAN GUARANTEE SUMMARY */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#E6E2DA] bg-white p-6 space-y-3.5">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-[#B9684D] uppercase">
                  Included Across All Parent Plans
                </p>
                {[
                  "Direct phone & WhatsApp contact unlocks",
                  "30-day access & usage dashboard",
                  "Zero middleman commission on tutor fees",
                ].map((line) => (
                  <div
                    key={line}
                    className="flex items-center gap-2.5 text-sm text-[#192B3A]"
                  >
                    <CheckCircle2
                      size={16}
                      className="shrink-0 text-[#B9684D]"
                      aria-hidden="true"
                    />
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
