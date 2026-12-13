import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Coins,
  GraduationCap,
  MapPin,
  Monitor,
} from "lucide-react";

function getBudgetInfo(tuition) {
  const feeAmount = Number(tuition?.fee || 0);
  if (feeAmount > 0) {
    const unit = tuition?.feeUnit || tuition?.feeType;
    return {
      amount: `₹${feeAmount.toLocaleString("en-IN")}`,
      unit: unit ? `/ ${unit}` : "/ month",
      negotiable: Boolean(tuition?.isNegotiable),
    };
  }
  if (tuition?.isNegotiable) {
    return {
      amount: "Negotiable",
      unit: null,
      negotiable: false,
    };
  }
  return {
    amount: "Not specified",
    unit: null,
    negotiable: false,
  };
}

export default function TuitionSummarySidebar({
  tuition,
  subjects = [],
  locationText,
  unlocking,
  contactUnlocked,
  onExpressInterest,
}) {
  const budget = getBudgetInfo(tuition);
  const modeLabel = tuition?.teachingMode
    ? tuition.teachingMode === "both"
      ? "Online & Offline"
      : tuition.teachingMode.charAt(0).toUpperCase() +
        tuition.teachingMode.slice(1)
    : null;

  const scheduleText = [
    tuition?.classesPerWeek ? `${tuition.classesPerWeek} sessions / wk` : null,
    tuition?.preferredTime || null,
  ]
    .filter(Boolean)
    .join(" · ");

  const formatClass = (cls) => {
    if (!cls) return null;
    const trimmed = String(cls).trim();
    return /^class\b/i.test(trimmed) ? trimmed : `Class ${trimmed}`;
  };

  const summaryItems = [
    subjects.length > 0 && {
      icon: BookOpen,
      label: "Subject",
      value: subjects.join(", "),
    },
    tuition?.studentClass && {
      icon: GraduationCap,
      label: "Class",
      value: formatClass(tuition.studentClass),
    },
    locationText && {
      icon: MapPin,
      label: "Location",
      value: locationText,
    },
    modeLabel && {
      icon: Monitor,
      label: "Teaching Mode",
      value: modeLabel,
    },
    scheduleText && {
      icon: CalendarDays,
      label: "Schedule",
      value: scheduleText,
    },
  ].filter(Boolean);

  return (
    <aside aria-label="Opportunity summary" className="lg:sticky lg:top-24">
      <div className="rounded-[18px] border border-slate-200 bg-white p-6 shadow-[0_8px_28px_rgba(15,23,42,0.06)]">
        <div>
          <p className="text-[12px] font-medium text-slate-500">Budget</p>
          <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-1.5">
              <span className="text-[28px] leading-none font-semibold tracking-tight text-slate-950 tabular-nums">
                {budget.amount}
              </span>
              {budget.unit && (
                <span className="text-[13px] font-normal text-slate-500">
                  {budget.unit}
                </span>
              )}
            </div>

            {budget.negotiable && (
              <span className="rounded-md border border-slate-200 bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700">
                Negotiable
              </span>
            )}
          </div>
        </div>

        {summaryItems.length > 0 && (
          <dl className="my-5 space-y-3 border-t border-slate-200/80 pt-5">
            {summaryItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-4 text-[13.5px]"
                >
                  <dt className="flex items-center gap-2 text-slate-500">
                    <Icon
                      className="h-4 w-4 shrink-0 text-slate-400"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </dt>
                  <dd className="max-w-[180px] truncate text-right font-medium text-slate-900">
                    {item.value}
                  </dd>
                </div>
              );
            })}
          </dl>
        )}

        <div className="border-t border-slate-200/80 pt-5">
          {Number(tuition?.fastCoins || 0) > 0 && !contactUnlocked && (
            <div className="mb-3.5 flex items-center justify-between text-[13px]">
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                <Coins
                  className="h-4 w-4 text-slate-400"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>Unlock Cost</span>
              </span>
              <span className="font-semibold text-slate-900">
                {tuition.fastCoins} FastCoins
              </span>
            </div>
          )}

          <button
            type="button"
            disabled={unlocking || contactUnlocked}
            onClick={onExpressInterest}
            className={`flex h-12 w-full items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 ${
              contactUnlocked
                ? "cursor-default border border-indigo-200 bg-indigo-50 text-indigo-800"
                : "bg-[#1E1B4B] text-white hover:bg-indigo-950 disabled:opacity-70"
            }`}
          >
            {unlocking ? (
              <span>Unlocking Contact...</span>
            ) : contactUnlocked ? (
              <>
                <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Contact Details Unlocked</span>
              </>
            ) : (
              <>
                <span>Express Interest</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </>
            )}
          </button>

          <p className="mt-3 text-[12px] leading-5 text-slate-500">
            {contactUnlocked
              ? "Parent contact information is now available in the Parent Contact Details section."
              : Number(tuition?.fastCoins || 0) > 0
              ? `Requires a signed-in FastTutors tutor account and ${tuition.fastCoins} FastCoins to reveal parent contact details.`
              : "Requires a signed-in FastTutors tutor account to reveal parent contact details."}
          </p>
        </div>
      </div>
    </aside>
  );
}
