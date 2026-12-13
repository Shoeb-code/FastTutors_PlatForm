import { BookOpen } from "lucide-react";
import TrustShield3D, {
  TrustConnection3D,
  TrustExpertise3D,
} from "./TrustShield3D";
import defaultEducatorPhoto from "../../../../assets/about/action-main-mentorship.jpg";

const PILLAR_ICONS = {
  identity: TrustShield3D,
  expertise: TrustExpertise3D,
  connection: TrustConnection3D,
};

export default function TrustCredibility({ content }) {
  if (!content) return null;

  const pillars = (content.pillars || []).slice(0, 3);
  const educatorPhoto = content.image || defaultEducatorPhoto;
  const educatorAlt =
    content.imageAlt ||
    "Educator guiding a student through a notebook lesson in a sunlit room";

  return (
    <section
      aria-labelledby="trust-credibility-heading"
      className="border-b border-[#E6E2DA] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Left-Aligned Editorial Header */}
        <div className="max-w-2xl">
          {content.eyebrow && (
            <div className="inline-flex items-center gap-2.5">
              <span className="h-[2px] w-5 bg-[#B9684D]" aria-hidden="true" />
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#B9684D]">
                {content.eyebrow}
              </p>
            </div>
          )}

          <h2
            id="trust-credibility-heading"
            className="mt-3 text-3xl font-bold leading-[1.12] tracking-[-0.028em] text-[#192B3A] sm:text-4xl lg:text-[2.5rem]"
          >
            {content.titlePrefix ? (
              <>
                {content.titlePrefix}
                <span className="text-[#B9684D]">{content.titleHighlight}</span>
              </>
            ) : (
              content.title || (
                <>
                  A better teaching experience starts with{" "}
                  <span className="text-[#B9684D]">trust.</span>
                </>
              )
            )}
          </h2>

          {content.subtitle && (
            <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[#65717C] sm:text-base">
              {content.subtitle}
            </p>
          )}
        </div>

        {/* Asymmetric Visual Showcase: Educator Photo (Left) + 3 Trust Highlights (Right) */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 md:mt-12 md:grid-cols-12 md:gap-10 lg:gap-14">
          {/* Left Area: Educator Photograph + Subtle Profile Preview Strip */}
          <div className="md:col-span-6 lg:col-span-6">
            <div className="rounded-[24px] border border-[#E6E2DA] bg-[#F7F5F0] p-3 sm:p-4">
              <div className="overflow-hidden rounded-2xl border border-[#E6E2DA]/80 bg-white">
                <img
                  src={educatorPhoto}
                  alt={educatorAlt}
                  width={1248}
                  height={832}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-center motion-safe:transition-transform motion-safe:duration-500 hover:motion-safe:scale-[1.015]"
                />
              </div>

              {/* Compact Profile Structure Preview */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E6E2DA] bg-white px-4 py-3 shadow-[0_6px_18px_-12px_rgba(25,43,58,0.12)]">
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#192B3A] text-white"
                    aria-hidden="true"
                  >
                    <BookOpen size={18} strokeWidth={1.9} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#B9684D]">
                      Educator Profile
                    </p>
                    <p className="truncate text-xs font-semibold text-[#192B3A] sm:text-sm">
                      Subjects, Qualifications &amp; Teaching Mode
                    </p>
                  </div>
                </div>

                <span className="shrink-0 rounded-full border border-[#DDE5DC] bg-[#DDE5DC]/65 px-2.5 py-1 text-[11px] font-semibold text-[#192B3A]">
                  Illustrative Preview
                </span>
              </div>
            </div>
          </div>

          {/* Right Area: Three Colourful 3D Icon Trust Highlights */}
          <div className="divide-y divide-[#E6E2DA] md:col-span-6 lg:col-span-6">
            {pillars.map((pillar) => {
              const IconComp = PILLAR_ICONS[pillar.key] || TrustShield3D;

              return (
                <div
                  key={pillar.key || pillar.title}
                  className="group flex items-start gap-4 py-6 first:pt-0 last:pb-0 sm:gap-5 sm:py-7"
                >
                  <div className="shrink-0 motion-safe:transition-transform motion-safe:duration-200 group-hover:motion-safe:-translate-y-0.5">
                    <IconComp className="h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16" />
                  </div>

                  <div className="min-w-0 pt-0.5">
                    <h3 className="text-lg font-bold tracking-tight text-[#192B3A] sm:text-xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#65717C] sm:text-[15px]">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
