import { Link } from "react-router-dom";
import {
  Search,
  UserCheck,
  LayoutDashboard,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

const VALUE_ICONS = {
  discovery: Search,
  profiles: UserCheck,
  dashboard: LayoutDashboard,
  opportunities: GraduationCap,
};

export default function PricingValueSection({ content }) {
  if (!content) return null;
  const items = content.items || [];

  return (
    <section
      aria-labelledby="pricing-value-heading"
      className="border-b border-[#E6E2DA] bg-white py-16 sm:py-22"
    >
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: EDITORIAL SUMMARY + TUTOR BRIDGE */}
          <div className="lg:col-span-5">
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
              id="pricing-value-heading"
              className="mt-4 text-3xl leading-[1.13] font-semibold tracking-[-0.025em] text-[#192B3A] sm:text-4xl"
            >
              {content.title}
            </h2>
            {content.description && (
              <p className="mt-4 text-base leading-[1.68] text-[#65717C]">
                {content.description}
              </p>
            )}

            {content.tutorLinkHref && (
              <div className="mt-8 rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] p-5">
                <p className="text-xs font-medium text-[#65717C]">
                  {content.tutorNote}
                </p>
                <Link
                  to={content.tutorLinkHref}
                  className="group mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-[#192B3A] underline decoration-[#B9684D]/60 underline-offset-4 transition-colors hover:text-[#B9684D]"
                >
                  <span>{content.tutorLinkLabel}</span>
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  />
                </Link>
              </div>
            )}
          </div>

          {/* RIGHT: CLEAN DIVIDED CAPABILITY GRID */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {items.map((item) => {
              const Icon = VALUE_ICONS[item.key] || Search;
              return (
                <div
                  key={item.key}
                  className="flex flex-col justify-between rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0]/55 p-6"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6E2DA] bg-white text-[#192B3A]">
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-[#192B3A]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-2 border-t border-[#E6E2DA]/70 pt-3 text-sm leading-relaxed text-[#65717C]">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
