import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap } from "lucide-react";
import defaultStartTodayArt from "../../../../assets/becomeTutor/start-today-3d.jpg";

export default function BecomeTutorCTA({ content, isTutorUser = false }) {
  if (!content) return null;

  const primaryHref = isTutorUser
    ? content.primaryCta?.authTutorHref || "/tutor/edit-profile"
    : content.primaryCta?.href || "/tutor-register";

  const secondaryHref = content.secondaryCta?.href || "/find-tutors";
  const isHashLink = secondaryHref.startsWith("#");

  const handleHashScroll = (e) => {
    if (!isHashLink) return;
    e.preventDefault();
    const target = document.getElementById(secondaryHref.slice(1));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const artworkSrc = content.image || defaultStartTodayArt;
  const artworkAlt =
    content.imageAlt ||
    "3D illustration of an open book beneath a graduation cap and warm knowledge bulb";

  return (
    <section
      aria-labelledby="become-cta-heading"
      className="border-t border-[#E6E2DA] bg-[#F7F5F0]/65 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-10 lg:gap-14">
          {/* Left Editorial Column */}
          <div className="md:col-span-6 lg:col-span-6">
            {content.eyebrow && (
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[2px] w-5 bg-[#B9684D]" aria-hidden="true" />
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B9684D]">
                  {content.eyebrow}
                </p>
              </div>
            )}

            <h2
              id="become-cta-heading"
              className="mt-3.5 max-w-[16ch] text-3xl font-bold leading-[1.1] tracking-[-0.028em] text-[#192B3A] sm:text-4xl lg:text-[2.75rem]"
            >
              {content.titlePrefix ? (
                <>
                  {content.titlePrefix}
                  <span className="text-[#B9684D]">{content.titleHighlight}</span>
                </>
              ) : (
                content.title || (
                  <>
                    Start today.{" "}
                    <span className="text-[#B9684D]">Inspire someone tomorrow.</span>
                  </>
                )
              )}
            </h2>

            {content.description && (
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#65717C] sm:text-base">
                {content.description}
              </p>
            )}

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:gap-3.5">
              <Link
                to={primaryHref}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#192B3A] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_-10px_rgba(25,43,58,0.45)] transition-colors hover:bg-[#B9684D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#192B3A]"
              >
                <span>
                  {isTutorUser
                    ? "Edit Your Tutor Profile"
                    : content.primaryCta?.label || "Start Teaching"}
                </span>
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="motion-safe:transition-transform motion-safe:duration-200 group-hover:motion-safe:translate-x-0.5"
                />
              </Link>

              {isHashLink ? (
                <a
                  href={secondaryHref}
                  onClick={handleHashScroll}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#E6E2DA] bg-white px-6 py-3 text-sm font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A]"
                >
                  {content.secondaryCta?.label || "Explore Tutors"}
                </a>
              ) : (
                <Link
                  to={secondaryHref}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#E6E2DA] bg-white px-6 py-3 text-sm font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A]"
                >
                  {content.secondaryCta?.label || "Explore Tutors"}
                </Link>
              )}
            </div>
          </div>

          {/* Right Layered 3D Educational Composition */}
          <div className="md:col-span-6 lg:col-span-6">
            <div className="relative mx-auto max-w-lg md:max-w-none">
              {/* Subtle Back Depth Plate */}
              <div
                className="pointer-events-none absolute -right-2 -top-2 hidden h-full w-full rounded-[28px] border border-[#DDE5DC] bg-[#DDE5DC]/45 sm:block lg:-right-3 lg:-top-3"
                aria-hidden="true"
              />

              {/* Main White Layered Showcase Container */}
              <div className="relative overflow-hidden rounded-[26px] border border-[#E6E2DA] bg-white p-3 shadow-[0_24px_54px_-24px_rgba(25,43,58,0.18)] sm:p-4">
                <div className="overflow-hidden rounded-[18px] border border-[#E6E2DA]/70 bg-[#F7F5F0]">
                  <img
                    src={artworkSrc}
                    alt={artworkAlt}
                    width={960}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover motion-safe:transition-transform motion-safe:duration-500 hover:motion-safe:scale-[1.02]"
                  />
                </div>

                {/* Mobile Inline Profile Card (prevents overlap/overflow at 360-640px) */}
                <div className="mt-3 flex items-center gap-3 rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/75 px-3.5 py-2.5 sm:hidden">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#192B3A] text-white"
                    aria-hidden="true"
                  >
                    <GraduationCap size={18} strokeWidth={1.9} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#192B3A]">
                      Your tutor journey
                    </p>
                    <p className="truncate text-[11px] text-[#65717C]">
                      Start sharing your expertise
                    </p>
                  </div>
                </div>
              </div>

              {/* Tablet/Desktop Floating Layered Profile Element */}
              <div className="relative z-10 hidden sm:mt-[-26px] sm:ml-5 sm:inline-flex sm:items-center sm:gap-3 sm:rounded-2xl sm:border sm:border-[#E6E2DA] sm:bg-white sm:px-4 sm:py-3 sm:shadow-[0_14px_30px_-14px_rgba(25,43,58,0.18)]">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#192B3A] text-white"
                  aria-hidden="true"
                >
                  <GraduationCap size={18} strokeWidth={1.9} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#192B3A]">
                    Your tutor journey
                  </p>
                  <p className="text-[11px] text-[#65717C]">
                    Start sharing your expertise
                  </p>
                </div>
                <span
                  className="ml-2 h-2.5 w-2.5 rounded-full bg-[#B9684D]"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
