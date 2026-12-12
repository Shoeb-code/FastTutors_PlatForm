import { BookOpen, Award, User, Wallet, MessageSquare } from "lucide-react";
import TrustShield3D from "./TrustShield3D";

const PILLAR_STYLES = {
  expertise: {
    icon: BookOpen,
    badgeClass: "bg-indigo-50 text-indigo-600 border-indigo-200/70",
  },
  experience: {
    icon: Award,
    badgeClass: "bg-amber-50 text-amber-600 border-amber-200/70",
  },
  identity: {
    icon: User,
    badgeClass: "bg-sky-50 text-sky-600 border-sky-200/70",
  },
  pricing: {
    icon: Wallet,
    badgeClass: "bg-emerald-50 text-emerald-600 border-emerald-200/70",
  },
  feedback: {
    icon: MessageSquare,
    badgeClass: "bg-violet-50 text-violet-600 border-violet-200/70",
  },
};

export default function TrustCredibility({ content }) {
  if (!content) return null;
  const featured = content.featured;
  const pillars = content.pillars || [];

  return (
    <section
      aria-labelledby="trust-credibility-heading"
      className="bg-white py-18 sm:py-24 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {content.eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0606cc]">
              {content.eyebrow}
            </p>
          )}
          <h2
            id="trust-credibility-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-950"
          >
            {content.title}
          </h2>
          {content.subtitle && (
            <p className="mt-3 text-base text-slate-600">{content.subtitle}</p>
          )}
        </div>

        {/* ASYMMETRIC EDITORIAL LAYOUT: 1 FEATURED 3D PANEL + 5 COMPACT PILLARS */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12 items-stretch">
          {/* Featured Principle Panel (5 cols) */}
          {featured && (
            <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/50 via-white to-slate-50/70 p-7 sm:p-9 shadow-xs">
              <div>
                <TrustShield3D className="h-20 w-20 drop-shadow-xs" />
                <span className="mt-6 inline-block text-[11px] font-bold uppercase tracking-widest text-[#0606cc]">
                  Core Principle
                </span>
                <h3 className="mt-2 text-2xl font-bold text-slate-950">
                  {featured.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {featured.detail}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-indigo-100/80 text-xs font-medium text-slate-500">
                Complete profiles help parents evaluate qualifications and fit faster.
              </div>
            </div>
          )}

          {/* Remaining 5 Principles in Balanced 2-Column Grid (7 cols) */}
          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
            {pillars.map((pillar, idx) => {
              const style = PILLAR_STYLES[pillar.key] || PILLAR_STYLES.expertise;
              const Icon = style.icon;
              const isLastOdd = idx === pillars.length - 1 && pillars.length % 2 === 1;

              return (
                <div
                  key={pillar.title}
                  className={`rounded-2xl border border-slate-200/85 bg-white p-5 sm:p-6 transition-colors hover:border-slate-300 ${
                    isLastOdd ? "sm:col-span-2" : ""
                  }`}
                >
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${style.badgeClass}`}
                  >
                    <Icon size={18} strokeWidth={2} aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-slate-950">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {pillar.detail}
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
