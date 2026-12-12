import Category3DIcon from "./Category3DIcons";

const DESKTOP_SPANS = [
  "lg:col-span-5",
  "lg:col-span-3",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-5",
  "lg:col-span-3",
];

export default function WhoCanTeach({ content }) {
  if (!content) return null;
  const items = content.items || [];

  return (
    <section
      aria-labelledby="who-can-teach-heading"
      className="bg-slate-50/70 py-18 sm:py-24 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {content.eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0606cc]">
              {content.eyebrow}
            </p>
          )}
          <h2
            id="who-can-teach-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-950"
          >
            {content.title}
          </h2>
          {content.subtitle && (
            <p className="mt-3 text-base text-slate-600">{content.subtitle}</p>
          )}
        </div>

        {/* Asymmetric 12-Col Desktop / 2-Col Tablet / 1-Col Mobile 3D Category Showcase */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {items.map((cat, idx) => (
            <div
              key={cat.key}
              className={`group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_14px_30px_-10px_rgba(15,23,42,0.09)] ${
                DESKTOP_SPANS[idx] || "lg:col-span-4"
              }`}
            >
              <div className="inline-block w-fit transition-transform duration-200 group-hover:-translate-y-1 group-hover:rotate-2">
                <Category3DIcon categoryKey={cat.key} className="h-14 w-14 drop-shadow-xs" />
              </div>

              <div className="mt-6">
                <h3 className="text-lg font-bold text-slate-950 transition-colors group-hover:text-[#0606cc]">
                  {cat.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {cat.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
