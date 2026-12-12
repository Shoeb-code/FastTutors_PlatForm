import {
  UserCheck,
  Search,
  BookOpen,
  Laptop,
  Award,
  Sliders,
} from "lucide-react";

const BENEFIT_ICONS = {
  identity: UserCheck,
  reach: Search,
  showcase: BookOpen,
  flexible: Laptop,
  journey: Award,
  management: Sliders,
};

export default function TutorBenefits({ content }) {
  if (!content) return null;
  const items = content.items || [];
  const featured = items.filter((i) => i.featured);
  const compact = items.filter((i) => !i.featured);

  return (
    <section
      aria-labelledby="tutor-benefits-heading"
      className="bg-white py-16 sm:py-24 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          {content.eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0606cc]">
              {content.eyebrow}
            </p>
          )}
          <h2
            id="tutor-benefits-heading"
            className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-950"
          >
            {content.title}
          </h2>
        </div>

        {/* 2 Featured Panels + 4 Compact Architectural Rows (avoids 6 identical cards) */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6 grid sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {featured.map((item) => {
              const Icon = BENEFIT_ICONS[item.id] || UserCheck;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200/90 bg-slate-50/60 p-6 sm:p-7 transition-colors hover:border-slate-300"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0606cc] text-white shadow-xs">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-slate-950">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-slate-200/90 bg-white divide-y divide-slate-100">
            {compact.map((item) => {
              const Icon = BENEFIT_ICONS[item.id] || BookOpen;
              return (
                <div
                  key={item.id}
                  className="flex items-start gap-4 p-5 sm:p-6 transition-colors hover:bg-slate-50/60"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-800">
                    <Icon size={18} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-950">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {item.description}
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
