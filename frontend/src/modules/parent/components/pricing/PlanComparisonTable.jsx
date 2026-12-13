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
            <span className="font-semibold text-[#192B3A] tabular-nums">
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
            <span className="font-medium text-[#65717C] tabular-nums">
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
      className="border-b border-[#E6E2DA] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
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
            id="compare-plans-heading"
            className="mt-4 text-2xl font-semibold tracking-[-0.025em] text-[#192B3A] sm:text-3xl"
          >
            {content.title}
          </h2>
          {content.subtitle && (
            <p className="mt-2 text-sm leading-relaxed text-[#65717C] sm:text-base">
              {content.subtitle}
            </p>
          )}
        </div>

        {/* Responsive Comparison Table */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-[#E6E2DA] bg-white">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E6E2DA] bg-[#F7F5F0]">
                <th className="w-[38%] px-5 py-4 text-xs font-semibold tracking-wider text-[#65717C] uppercase">
                  Feature
                </th>
                {plans.map((plan) => (
                  <th
                    key={plan.id || plan._id}
                    className={`px-5 py-4 text-center ${
                      plan.highlighted ? "bg-[#EFECE5]" : ""
                    }`}
                  >
                    <p className="text-sm font-semibold text-[#192B3A]">
                      {plan.name}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[#B9684D] tabular-nums">
                      ₹{plan.priceFormatted ?? Math.round((plan.price || 0) / 100)}
                    </p>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E6E2DA]/70 text-sm">
              {featureGroups.map((grp) => (
                <Fragment key={grp.group}>
                  <tr className="bg-[#F7F5F0]/55">
                    <td
                      colSpan={plans.length + 1}
                      className="px-5 py-2.5 text-[11px] font-semibold tracking-[0.12em] text-[#65717C] uppercase"
                    >
                      {grp.group}
                    </td>
                  </tr>
                  {grp.rows.map((row) => (
                    <tr key={row.label} className="hover:bg-[#F7F5F0]/40">
                      <td className="px-5 py-3.5 font-medium text-[#192B3A]">
                        {row.label}
                      </td>
                      {plans.map((plan) => (
                        <td
                          key={plan.id || plan._id}
                          className={`px-5 py-3.5 text-center text-xs sm:text-sm ${
                            plan.highlighted ? "bg-[#F7F5F0]/45" : ""
                          }`}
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
      className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#DDE5DC] text-[#192B3A]"
    >
      <Check size={12} strokeWidth={2.5} aria-hidden="true" />
    </span>
  );
}

function MinusIcon() {
  return (
    <span
      aria-label="Not included"
      className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#F7F5F0] text-[#65717C]/70"
    >
      <Minus size={12} aria-hidden="true" />
    </span>
  );
}
