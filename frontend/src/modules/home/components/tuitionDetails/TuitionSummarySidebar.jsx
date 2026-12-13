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
    amount: "Flexible",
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
    modeLabel && {
      icon: Monitor,
      label: "Mode",
      value: modeLabel,
    },
    locationText && {
      icon: MapPin,
      label: "Location",
      value: locationText,
    },
    scheduleText && {
      icon: CalendarDays,
      label: "Schedule",
      value: scheduleText,
    },
  ].filter(Boolean);

  return (
    <aside aria-label="Opportunity summary" className="lg:sticky lg:top-24">
      <div className="overflow-hidden rounded-[20px] border border-[#E6E2DA] bg-white shadow-[0_14px_34px_-18px_rgba(25,43,58,0.14)]">
        {/* Highlighted Budget Header */}
        <div className="border-b border-[#E6E2DA] bg-[#F7F5F0]/75 px-6 py-5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#B9684D]">
              Opportunity Budget
            </p>
            {budget.negotiable && (
              <span className="rounded-full border border-[#DDE5DC] bg-[#DDE5DC]/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#192B3A]">
                Negotiable
              </span>
            )}
          </div>

          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold leading-none tracking-tight text-[#192B3A] tabular-nums">
              {budget.amount}
            </span>
            {budget.unit && (
              <span className="text-sm font-medium text-[#65717C]">
                {budget.unit}
              </span>
            )}
          </div>
        </div>

        <div className="p-6">
          {summaryItems.length > 0 && (
            <dl className="space-y-3.5">
              {summaryItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 text-[13.5px]"
                  >
                    <dt className="flex items-center gap-2.5 text-[#65717C]">
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F7F5F0] text-[#192B3A]"
                        aria-hidden="true"
                      >
                        <Icon className="h-3.5 w-3.5" strokeWidth={1.9} />
                      </span>
                      <span>{item.label}</span>
                    </dt>
                    <dd className="max-w-[185px] truncate text-right font-semibold text-[#192B3A]">
                      {item.value}
                    </dd>
                  </div>
                );
              })}
            </dl>
          )}

          <div className="mt-6 border-t border-[#E6E2DA] pt-5">
            {Number(tuition?.fastCoins || 0) > 0 && !contactUnlocked && (
              <div className="mb-4 flex items-center justify-between rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/70 px-3.5 py-2.5 text-xs">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#65717C]">
                  <Coins
                    className="h-4 w-4 text-[#B9684D]"
                    strokeWidth={1.9}
                    aria-hidden="true"
                  />
                  <span>Unlock Cost</span>
                </span>
                <span className="font-bold text-[#192B3A]">
                  {tuition.fastCoins} FastCoins
                </span>
              </div>
            )}

            <button
              type="button"
              disabled={unlocking || contactUnlocked}
              onClick={onExpressInterest}
              className={`flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 ${
                contactUnlocked
                  ? "cursor-default border border-[#DDE5DC] bg-[#DDE5DC]/65 text-[#192B3A]"
                  : "bg-[#192B3A] text-white hover:bg-[#B9684D] disabled:opacity-70 cursor-pointer"
              }`}
            >
              {unlocking ? (
                <span>Unlocking Contact...</span>
              ) : contactUnlocked ? (
                <>
                  <CheckCircle2 className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  <span>Contact Details Unlocked</span>
                </>
              ) : (
                <>
                  <span>Express Interest</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </>
              )}
            </button>

            <p className="mt-3 text-xs leading-relaxed text-[#65717C]">
              {contactUnlocked
                ? "Parent contact information is now available in the Parent Contact Details section."
                : Number(tuition?.fastCoins || 0) > 0
                ? `Requires a signed-in FastTutors tutor account and ${tuition.fastCoins} FastCoins to reveal parent contact details.`
                : "Requires a signed-in FastTutors tutor account to reveal parent contact details."}
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
