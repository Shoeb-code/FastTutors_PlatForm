import { Link } from "react-router-dom";
import { Search, UserCheck, LayoutDashboard, GraduationCap, ArrowRight } from "lucide-react";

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
      className="bg-[#f8fafc] py-16 sm:py-24 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          {/* LEFT: EDITORIAL SUMMARY + TUTOR BRIDGE */}
          <div className="lg:col-span-5">
            {content.eyebrow && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0606cc]">
                {content.eyebrow}
              </p>
            )}
            <h2
              id="pricing-value-heading"
              className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-950 leading-[1.12]"
            >
              {content.title}
            </h2>
            {content.description && (
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {content.description}
              </p>
            )}

            {content.tutorLinkHref && (
              <div className="mt-8 rounded-2xl border border-slate-200/90 bg-white p-5">
                <p className="text-xs font-semibold text-slate-500">
                  {content.tutorNote}
                </p>
                <Link
                  to={content.tutorLinkHref}
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#0606cc] hover:underline"
                >
                  <span>{content.tutorLinkLabel}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          {/* RIGHT: ASYMMETRIC CAPABILITY LIST */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {items.map((item) => {
              const Icon = VALUE_ICONS[item.key] || Search;
              return (
                <div
                  key={item.key}
                  className="rounded-2xl border border-slate-200/85 bg-white p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-100 bg-indigo-50/70 text-[#0606cc]">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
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
