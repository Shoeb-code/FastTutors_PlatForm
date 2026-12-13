import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowDown, UserCheck } from "lucide-react";

export default function BecomeTutorHero({ content, isTutorUser = false }) {
  const shouldReduceMotion = useReducedMotion();
  if (!content) return null;

  const primaryHref = isTutorUser
    ? content.primaryCta?.authTutorHref || "/tutor/edit-profile"
    : content.primaryCta?.href || "/tutor-register";

  const scrollToProcess = (e) => {
    if (content.secondaryCta?.href === "#how-it-works") {
      e.preventDefault();
      const target = document.getElementById("how-it-works");
      if (target) {
        target.scrollIntoView({
          behavior: shouldReduceMotion ? "auto" : "smooth",
        });
      }
    }
  };

  return (
    <section
      aria-labelledby="become-tutor-hero-heading"
      className="border-b border-[#E6E2DA] bg-white"
    >
      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 sm:py-18 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,52fr)_minmax(0,48fr)] lg:gap-14">
          {/* LEFT (~52%): EDITORIAL CONTENT & CONVERSION CTAs */}
          <div className="min-w-0">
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

            <h1
              id="become-tutor-hero-heading"
              className="mt-5 max-w-[540px] text-[34px] leading-[1.12] font-semibold tracking-[-0.028em] text-[#192B3A] sm:text-[42px] lg:text-[46px] xl:text-[50px]"
            >
              {content.title}{" "}
              {content.titleHighlight && (
                <span className="text-[#B9684D]">{content.titleHighlight}</span>
              )}
            </h1>

            {content.description && (
              <p className="mt-5 max-w-[490px] text-base leading-[1.68] text-[#65717C] sm:text-[17px]">
                {content.description}
              </p>
            )}

            {/* Primary & Secondary CTA Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5">
              <Link
                to={primaryHref}
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#192B3A] px-6 text-sm font-semibold text-[#F7F5F0] shadow-xs transition-colors duration-200 hover:bg-[#111F2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 sm:w-auto sm:text-[15px]"
              >
                <span>
                  {isTutorUser
                    ? "Edit Your Tutor Profile"
                    : content.primaryCta?.label || "Start Teaching"}
                </span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </Link>

              <a
                href={content.secondaryCta?.href || "#how-it-works"}
                onClick={scrollToProcess}
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/70 px-5 text-sm font-medium text-[#192B3A] transition-colors duration-200 hover:border-[#192B3A]/40 hover:bg-[#F7F5F0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 sm:w-auto sm:text-[15px]"
              >
                <span>
                  {content.secondaryCta?.label || "Explore How It Works"}
                </span>
                <ArrowDown
                  size={14}
                  aria-hidden="true"
                  className="text-[#65717C] transition-transform duration-150 group-hover:translate-y-0.5 motion-reduce:transform-none"
                />
              </a>
            </div>

            {/* Compact Trust Statement */}
            <div className="mt-9 border-t border-[#E6E2DA] pt-5">
              <p className="inline-flex items-center gap-2.5 text-xs font-medium text-[#65717C] sm:text-[13px]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B9684D]"
                />
                <span>
                  {content.trustStatement ||
                    "Built for educators who want to make a difference."}
                </span>
              </p>
            </div>
          </div>

          {/* RIGHT (~48%): EXISTING TUTOR PHOTOGRAPH + SUBTLE SUPPORTING CUES */}
          <div className="lg:ml-auto lg:w-full lg:max-w-[560px]">
            <div className="relative">
              {/* Subtle warm-ivory architectural backing frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute top-3 -right-3 -bottom-3 left-3 rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0]"
              />

              {/* Crisp Rectangular / Softly Rounded Photograph */}
              <div className="relative overflow-hidden rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] shadow-[0_20px_50px_-24px_rgba(25,43,58,0.2)] aspect-[4/3]">
                <img
                  src={content.image}
                  alt={content.imageAlt}
                  width={1248}
                  height={832}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />

                {/* Supporting Element 1: Subtle Top-Right Teaching Mode Tag */}
                {content.modeTag && (
                  <div className="hidden sm:inline-flex absolute top-3.5 right-3.5 items-center rounded-lg border border-[#E6E2DA] bg-white px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#192B3A] shadow-xs">
                    {content.modeTag}
                  </div>
                )}
              </div>

              {/* Supporting Element 2: Compact Tutor Profile Preview Strip (anchored cleanly at bottom edge) */}
              {content.profileBadge && (
                <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-[#E6E2DA] bg-white px-4 py-3 shadow-[0_12px_28px_-16px_rgba(25,43,58,0.14)] sm:absolute sm:-bottom-4 sm:left-4 sm:mt-0 sm:min-w-[250px]">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#192B3A] text-[#F7F5F0]">
                      <UserCheck size={15} aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-[#192B3A]">
                        {content.profileBadge.title}
                      </p>
                      <p className="truncate text-[11px] text-[#65717C]">
                        {content.profileBadge.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
