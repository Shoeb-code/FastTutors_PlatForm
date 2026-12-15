import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import heroStudy3D from "../../../../assets/about/hero-3d-study.jpg";

export default function AboutHero({ content }) {
  const eyebrow = content?.eyebrow || "Learning Made Personal";
  const title = content?.title || "Every learner deserves a";
  const titleHighlight = content?.titleHighlight || "chance to shine.";
  const description =
    content?.description ||
    "Connecting curious minds with passionate educators to make learning more personal, meaningful, and rewarding.";
  const primaryLabel = content?.primaryLabel || "Explore Learning";
  const primaryHref = content?.primaryHref || "/find-tutors";
  const secondaryLabel = content?.secondaryLabel || "Become a Tutor";
  const secondaryHref = content?.secondaryHref || "/become-tutor";

  return (
    <section
      aria-labelledby="about-hero-heading"
      className="border-b border-[#E6E2DA] bg-[#F7F5F0]"
    >
      <div className="mx-auto max-w-[1300px] px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT: EDITORIAL MESSAGING */}
          <div className="min-w-0 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[2px] w-7 bg-[#B9684D]"
              />
              <p className="text-[11px] font-semibold tracking-[0.16em] text-[#65717C] uppercase">
                {eyebrow}
              </p>
            </div>

            <h1
              id="about-hero-heading"
              className="mt-5 max-w-[520px] text-[34px] leading-[1.13] font-semibold tracking-[-0.028em] text-[#192B3A] sm:text-[42px] lg:text-[46px]"
            >
              {title}{" "}
              <span className="text-[#B9684D]">{titleHighlight}</span>
            </h1>

            <p className="mt-5 max-w-[470px] text-base leading-[1.68] text-[#65717C] sm:text-[17px]">
              {description}
            </p>

            {/* Primary CTA (dominant) + Secondary CTA (understated outline) */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5">
              <Link
                to={primaryHref}
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#192B3A] px-6 text-sm font-semibold text-[#F7F5F0] shadow-xs transition-colors duration-200 hover:bg-[#111F2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0] sm:w-auto sm:text-[15px]"
              >
                <span>{primaryLabel}</span>
                <ArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                />
              </Link>

              <Link
                to={secondaryHref}
                className="inline-flex h-12 w-full items-center justify-center gap-1.5 rounded-xl border border-[#D8D2C7] bg-white/85 px-5 text-sm font-medium text-[#192B3A] transition-colors duration-200 hover:border-[#192B3A]/40 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F5F0] sm:w-auto sm:text-[15px]"
              >
                <span>{secondaryLabel}</span>
                <ArrowUpRight
                  size={15}
                  aria-hidden="true"
                  className="text-[#65717C]"
                />
              </Link>
            </div>

            {/* Quiet audience anchors */}
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-[#E6E2DA] pt-5 text-xs font-medium text-[#65717C]">
              <span className="inline-flex items-center gap-2 text-[#192B3A]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#B9684D]"
                />
                Trusted by Parents
              </span>
              <span aria-hidden="true" className="text-[#D4CFC5]">
                /
              </span>
              <span className="inline-flex items-center gap-2 text-[#192B3A]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#192B3A]"
                />
                Engaging for Students
              </span>
              <span aria-hidden="true" className="text-[#D4CFC5]">
                /
              </span>
              <span className="inline-flex items-center gap-2 text-[#192B3A]">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#7A947B]"
                />
                Empowering for Tutors
              </span>
            </div>
          </div>

          {/* RIGHT: ART-DIRECTED EXISTING HERO IMAGE */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[560px] lg:ml-auto lg:mr-0">
              {/* Restrained offset sage backing surface */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute top-4 -right-3 -bottom-3 left-4 rounded-[26px] border border-[#E6E2DA] bg-[#DDE5DC]/65"
              />

              {/* Delicate terracotta framing accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -top-2 left-8 h-[3px] w-14 rounded-full bg-[#B9684D]"
              />

              {/* Crisp editorial image container (no overlapping badges) */}
              <div className="relative rounded-[24px] border border-[#E6E2DA] bg-white p-2.5 shadow-[0_22px_54px_-20px_rgba(25,43,58,0.16)] sm:p-3">
                <div className="overflow-hidden rounded-2xl border border-[#E6E2DA]/70 bg-[#F7F5F0] aspect-[4/3]">
                  <img
                    src={heroStudy3D}
                    alt="3D illustration of a student studying at a modern desk with a laptop, floating books, and educational symbols"
                    width={1152}
                    height={864}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
