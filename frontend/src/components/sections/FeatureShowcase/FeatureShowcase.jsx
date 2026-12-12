import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function FeatureShowcase({ id, content }) {
  const tabs = content?.tabs || [];
  const [activeIndex, setActiveIndex] = useState(0);

  if (!content || tabs.length === 0) return null;
  const activeTab = tabs[activeIndex] || tabs[0];

  return (
    <section
      id={id}
      aria-labelledby="feature-showcase-heading"
      className="bg-slate-50/70 py-18 sm:py-24 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          {content.eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
              {content.eyebrow}
            </p>
          )}
          <h2
            id="feature-showcase-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-950"
          >
            {content.title}
          </h2>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 items-start">
          {/* Linear-style left border-rail tabs */}
          <div
            className="lg:col-span-5 border-l border-slate-200"
            role="tablist"
            aria-label="Platform capabilities"
          >
            {tabs.map((tab, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-full text-left pl-6 py-4 -ml-px border-l-2 transition-colors cursor-pointer ${
                    isSelected
                      ? "border-[#0606cc]"
                      : "border-transparent hover:border-slate-300"
                  }`}
                >
                  <p
                    className={`text-xs font-semibold uppercase tracking-wider ${
                      isSelected ? "text-[#0606cc]" : "text-slate-400"
                    }`}
                  >
                    {tab.label}
                  </p>
                  <p
                    className={`mt-1 text-base font-semibold ${
                      isSelected ? "text-slate-950" : "text-slate-600"
                    }`}
                  >
                    {tab.title}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Clean Product Interface Surface */}
          <div
            role="tabpanel"
            className="lg:col-span-7 rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-sm"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              {activeTab.metricsLabel || activeTab.label}
            </p>
            <h3 className="mt-2 text-2xl font-bold text-slate-950">
              {activeTab.title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-slate-600 max-w-xl">
              {activeTab.description}
            </p>

            {Array.isArray(activeTab.items) && (
              <div className="mt-8 grid sm:grid-cols-3 gap-4 border-t border-slate-100 pt-6">
                {activeTab.items.map((item) => (
                  <div
                    key={item}
                    className="rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-xs sm:text-sm font-medium text-slate-800"
                  >
                    {item}
                  </div>
                ))}
              </div>
            )}

            {activeTab.ctaHref && (
              <div className="mt-8">
                <Link
                  to={activeTab.ctaHref}
                  className="group inline-flex items-center gap-2 rounded-lg bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors"
                >
                  <span>{activeTab.ctaLabel}</span>
                  <ArrowRight
                    size={14}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
