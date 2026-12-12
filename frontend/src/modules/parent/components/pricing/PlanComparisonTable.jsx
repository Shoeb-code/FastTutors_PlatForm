import { Fragment } from "react";
import { Check, Minus } from "lucide-react";

export default function PlanComparisonTable({ content, plans = [] }) {
  if (!content || plans.length === 0) return null;

  const featureGroups = [
    {
      group: "Contact Access",
      rows: [
        {
          label: "Tutor contact unlocks",
          render: (p) => (
            <span className="font-semibold text-slate-950 tabular-nums">
              {p.contactLimit} contacts
            </span>
          ),
        },
        {
          label: "Direct phone call access",
          render: () => <CheckIcon />,
        },
        {
          label: "Direct WhatsApp access",
          render: () => <CheckIcon />,
        },
      ],
    },
    {
      group: "Platform Tools",
      rows: [
        {
          label: "Subscription usage dashboard",
          render: () => <CheckIcon />,
        },
        {
          label: "Unlocked tutors history",
          render: () => <CheckIcon />,
        },
        {
          label: "0% commission on tuition fees",
          render: () => <CheckIcon />,
        },
      ],
    },
    {
      group: "Validity & Support",
      rows: [
        {
          label: "Plan validity period",
          render: (p) => (
            <span className="text-slate-700 tabular-nums">
              {p.durationDays || 30} days
            </span>
          ),
        },
        {
          label: "Priority customer assistance",
          render: (p) => {
            const supported = (p.features || []).some((f) =>
              f.toLowerCase().includes("priority")
            );
            return supported ? <CheckIcon /> : <MinusIcon />;
          },
        },
      ],
    },
  ];

  return (
    <section
      aria-labelledby="compare-plans-heading"
      className="bg-white py-16 sm:py-22 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          {content.eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0606cc]">
              {content.eyebrow}
            </p>
          )}
          <h2
            id="compare-plans-heading"
            className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950"
          >
            {content.title}
          </h2>
          {content.subtitle && (
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              {content.subtitle}
            </p>
          )}
        </div>

        {/* Responsive Comparison Table */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200/90 bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70">
                <th className="py-4 px-5 text-xs font-semibold uppercase tracking-wider text-slate-500 w-[38%]">
                  Feature
                </th>
                {plans.map((plan) => (
                  <th
                    key={plan.id || plan._id}
                    className="py-4 px-5 text-center"
                  >
                    <p className="text-sm font-bold text-slate-950">{plan.name}</p>
                    <p className="mt-0.5 text-xs font-semibold text-[#0606cc] tabular-nums">
                      ₹{plan.priceFormatted ?? Math.round((plan.price || 0) / 100)}
                    </p>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 text-sm">
              {featureGroups.map((grp) => (
                <Fragment key={grp.group}>
                  <tr className="bg-slate-50/40">
                    <td
                      colSpan={plans.length + 1}
                      className="py-2.5 px-5 text-[11px] font-bold uppercase tracking-wider text-slate-500"
                    >
                      {grp.group}
                    </td>
                  </tr>
                  {grp.rows.map((row) => (
                    <tr key={row.label} className="hover:bg-slate-50/50">
                      <td className="py-3.5 px-5 text-slate-700 font-medium">
                        {row.label}
                      </td>
                      {plans.map((plan) => (
                        <td
                          key={plan.id || plan._id}
                          className="py-3.5 px-5 text-center text-xs sm:text-sm"
                        >
                          <div className="flex justify-center">
                            {row.render(plan)}
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function CheckIcon() {
  return (
    <span
      aria-label="Included"
      className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-indigo-50 text-[#0606cc]"
    >
      <Check size={12} strokeWidth={2.75} aria-hidden="true" />
    </span>
  );
}

function MinusIcon() {
  return (
    <span
      aria-label="Not included"
      className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-slate-400"
    >
      <Minus size={12} aria-hidden="true" />
    </span>
  );
}
