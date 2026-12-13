import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function TeacherShowcase({ id, content }) {
  if (!content) return null;

  return (
    <section
      id={id}
      aria-labelledby="teacher-showcase-heading"
      className="bg-slate-950 py-18 sm:py-28 text-white"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* LEFT: EDITORIAL MESSAGING & HAIRLINE FEATURE LIST */}
          <div className="lg:col-span-5">
            {content.eyebrow && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                {content.eyebrow}
              </p>
            )}

            <h2
              id="teacher-showcase-heading"
              className="mt-3 text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.03em] text-white leading-[1.12]"
            >
              {content.title}
            </h2>

            {content.description && (
              <p className="mt-4 text-base leading-relaxed text-slate-300 max-w-md">
                {content.description}
              </p>
            )}

            {Array.isArray(content.highlights) && (
              <div className="mt-8 border-t border-white/15 divide-y divide-white/10">
                {content.highlights.map((item) => (
                  <div key={item.title} className="py-4">
                    <h3 className="text-sm font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {content.primaryCta && (
                <Link
                  to={content.primaryCta.href}
                  className="group inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-slate-100"
                >
                  <span>{content.primaryCta.label}</span>
                  <ArrowRight
                    size={15}
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
              )}

              {content.secondaryCta && (
                <Link
                  to={content.secondaryCta.href}
                  className="text-sm font-semibold text-slate-300 hover:text-white transition-colors"
                >
                  {content.secondaryCta.label} →
                </Link>
              )}
            </div>
          </div>

          {/* RIGHT: LARGE EDUCATOR PHOTOGRAPH */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900 aspect-[16/11]">
              <img
                src={content.image}
                alt={content.imageAlt}
                width={1248}
                height={832}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
