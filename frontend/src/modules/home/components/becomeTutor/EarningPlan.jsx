import { useState } from "react";
import { Info } from "lucide-react";

const FEE_PRESETS = [300, 500, 800, 1200];
const HOUR_PRESETS = [5, 10, 15, 25];

export default function EarningPlan({ content }) {
  const minFee = content?.minHourlyFee ?? 200;
  const maxFee = content?.maxHourlyFee ?? 2500;
  const stepFee = content?.stepHourlyFee ?? 50;
  const minHours = content?.minWeeklyHours ?? 2;
  const maxHours = content?.maxWeeklyHours ?? 35;

  const [hourlyFee, setHourlyFee] = useState(content?.defaultHourlyFee ?? 500);
  const [weeklyHours, setWeeklyHours] = useState(
    content?.defaultWeeklyHours ?? 10
  );

  if (!content) return null;

  const weeklyEstimate = hourlyFee * weeklyHours;
  const monthlyEstimate = weeklyEstimate * 4;

  // Scale overall bar envelope against upper range while keeping Week 1 -> 4 proportional
  const referenceMonthly = maxFee * maxHours * 4 * 0.45;
  const envelopeRatio = Math.min(
    1,
    Math.max(0.28, monthlyEstimate / referenceMonthly)
  );

  const feePercent = Math.round(
    ((hourlyFee - minFee) / Math.max(1, maxFee - minFee)) * 100
  );
  const hoursPercent = Math.round(
    ((weeklyHours - minHours) / Math.max(1, maxHours - minHours)) * 100
  );

  const formatINR = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <section
      aria-labelledby="earnings-planner-heading"
      className="border-b border-[#E6E2DA] bg-[#F7F5F0] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: EDITORIAL COPY & INTERACTIVE CONTROLS */}
          <div className="lg:col-span-6">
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
              id="earnings-planner-heading"
              className="mt-4 text-3xl leading-[1.13] font-semibold tracking-[-0.028em] text-[#192B3A] sm:text-4xl lg:text-[42px]"
            >
              {content.title}
            </h2>

            {content.description && (
              <p className="mt-3.5 max-w-lg text-base leading-[1.68] text-[#65717C]">
                {content.description}
              </p>
            )}

            {/* Interactive Slider Panel */}
            <div className="mt-8 space-y-7 rounded-2xl border border-[#E6E2DA] bg-white p-6 shadow-[0_14px_38px_-18px_rgba(25,43,58,0.1)] sm:p-7">
              {/* Hourly Fee Slider */}
              <div>
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="hourly-fee-slider"
                    className="text-sm font-semibold text-[#192B3A]"
                  >
                    Your hourly teaching fee
                  </label>
                  <span className="rounded-lg border border-[#E6E2DA] bg-[#F7F5F0] px-3 py-1 text-sm font-semibold text-[#192B3A] tabular-nums">
                    {formatINR(hourlyFee)} / hr
                  </span>
                </div>

                <div className="relative mt-4">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none h-2 w-full overflow-hidden rounded-full bg-[#EFECE5]"
                  >
                    <div
                      style={{ width: `${feePercent}%` }}
                      className="h-full rounded-full bg-[#B9684D] transition-all duration-75"
                    />
                  </div>
                  <input
                    id="hourly-fee-slider"
                    type="range"
                    min={minFee}
                    max={maxFee}
                    step={stepFee}
                    value={hourlyFee}
                    onChange={(e) => setHourlyFee(Number(e.target.value))}
                    className="absolute inset-0 h-2 w-full cursor-pointer opacity-0"
                  />
                  <div
                    aria-hidden="true"
                    style={{ left: `calc(${feePercent}% - 9px)` }}
                    className="pointer-events-none absolute -top-1.5 h-5 w-5 rounded-full border-2 border-[#B9684D] bg-white shadow-sm transition-all duration-75"
                  />
                </div>

                <div className="mt-2.5 flex justify-between text-[11px] font-medium text-[#65717C] tabular-nums">
                  <span>{formatINR(minFee)}</span>
                  <span>{formatINR(maxFee)}</span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {FEE_PRESETS.map((preset) => {
                    const active = hourlyFee === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setHourlyFee(preset)}
                        className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                          active
                            ? "border-[#192B3A] bg-[#192B3A] text-[#F7F5F0]"
                            : "border-[#E6E2DA] bg-[#F7F5F0]/70 text-[#192B3A] hover:border-[#192B3A]/40 hover:bg-[#F7F5F0]"
                        }`}
                      >
                        {formatINR(preset)}/hr
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-[#E6E2DA]" />

              {/* Weekly Hours Slider */}
              <div>
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="weekly-hours-slider"
                    className="text-sm font-semibold text-[#192B3A]"
                  >
                    Teaching hours per week
                  </label>
                  <span className="rounded-lg border border-[#E6E2DA] bg-[#F7F5F0] px-3 py-1 text-sm font-semibold text-[#192B3A] tabular-nums">
                    {weeklyHours} hrs / week
                  </span>
                </div>

                <div className="relative mt-4">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none h-2 w-full overflow-hidden rounded-full bg-[#EFECE5]"
                  >
                    <div
                      style={{ width: `${hoursPercent}%` }}
                      className="h-full rounded-full bg-[#192B3A] transition-all duration-75"
                    />
                  </div>
                  <input
                    id="weekly-hours-slider"
                    type="range"
                    min={minHours}
                    max={maxHours}
                    step={1}
                    value={weeklyHours}
                    onChange={(e) => setWeeklyHours(Number(e.target.value))}
                    className="absolute inset-0 h-2 w-full cursor-pointer opacity-0"
                  />
                  <div
                    aria-hidden="true"
                    style={{ left: `calc(${hoursPercent}% - 9px)` }}
                    className="pointer-events-none absolute -top-1.5 h-5 w-5 rounded-full border-2 border-[#192B3A] bg-white shadow-sm transition-all duration-75"
                  />
                </div>

                <div className="mt-2.5 flex justify-between text-[11px] font-medium text-[#65717C] tabular-nums">
                  <span>{minHours} hrs</span>
                  <span>{maxHours} hrs</span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {HOUR_PRESETS.map((preset) => {
                    const active = weeklyHours === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setWeeklyHours(preset)}
                        className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                          active
                            ? "border-[#192B3A] bg-[#192B3A] text-[#F7F5F0]"
                            : "border-[#E6E2DA] bg-[#F7F5F0]/70 text-[#192B3A] hover:border-[#192B3A]/40 hover:bg-[#F7F5F0]"
                        }`}
                      >
                        {preset} hrs/wk
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: DEEP-INK ARCHITECTURAL PROJECTION SURFACE */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-[#192B3A] bg-[#192B3A] p-6 text-[#F7F5F0] shadow-[0_24px_54px_-22px_rgba(25,43,58,0.34)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <span className="text-[11px] font-semibold tracking-[0.14em] text-[#DDE5DC] uppercase">
                  Illustrative Gross Estimate
                </span>
                <span className="rounded-md border border-[#DDE5DC]/25 bg-[#DDE5DC]/10 px-2.5 py-1 text-[11px] font-medium text-[#DDE5DC]">
                  0% Lesson Commission
                </span>
              </div>

              {/* Primary Monthly + Weekly Telemetry */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="rounded-xl border border-white/12 bg-[#13222F] p-5 sm:col-span-7">
                  <p className="text-[11px] font-semibold tracking-[0.1em] text-[#DF8C6E] uppercase">
                    Estimated monthly earnings
                  </p>
                  <p className="mt-2 text-3xl font-semibold tracking-[-0.03em] text-white tabular-nums sm:text-[40px] sm:leading-none">
                    {formatINR(monthlyEstimate)}
                  </p>
                  <p className="mt-2.5 text-xs text-[#9AA6B2]">
                    {formatINR(weeklyEstimate)}/wk × 4 weeks
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#13222F]/70 p-5 sm:col-span-5">
                  <p className="text-[11px] font-semibold tracking-[0.1em] text-[#C7D0D8] uppercase">
                    Weekly pace
                  </p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-[#F7F5F0] tabular-nums sm:text-[26px]">
                    {formatINR(weeklyEstimate)}
                  </p>
                  <p className="mt-2.5 text-xs text-[#9AA6B2] tabular-nums">
                    {formatINR(hourlyFee)} × {weeklyHours} hrs
                  </p>
                </div>
              </div>

              {/* Cumulative 4-Week Ledger Progression */}
              <div className="mt-5 rounded-xl border border-white/10 bg-[#13222F] p-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#C7D0D8]">
                    4-Week Cumulative Pace
                  </span>
                  <span className="font-semibold text-[#DDE5DC] tabular-nums">
                    {weeklyHours * 4} total teaching hrs
                  </span>
                </div>

                <div className="mt-5 grid h-32 grid-cols-4 items-end gap-3 sm:gap-4">
                  {[1, 2, 3, 4].map((weekNum) => {
                    const cumulativeAmount = weeklyEstimate * weekNum;
                    const heightPct = Math.round(
                      Math.max(18, envelopeRatio * (weekNum / 4) * 100)
                    );
                    const isFinalWeek = weekNum === 4;

                    return (
                      <div
                        key={weekNum}
                        className="flex h-full flex-col items-center justify-end gap-2"
                      >
                        <span
                          className={`text-[10.5px] font-medium tabular-nums ${
                            isFinalWeek ? "text-[#DF8C6E]" : "text-[#9AA6B2]"
                          }`}
                        >
                          {formatINR(cumulativeAmount)}
                        </span>
                        <div className="flex w-full flex-1 items-end justify-center">
                          <div
                            style={{ height: `${heightPct}%` }}
                            className={`w-full max-w-[56px] rounded-t-lg transition-all duration-200 motion-reduce:transition-none ${
                              isFinalWeek
                                ? "bg-[#B9684D]"
                                : "bg-[#DDE5DC]/25"
                            }`}
                          />
                        </div>
                        <span className="text-[11px] font-medium text-[#C7D0D8]">
                          Wk {weekNum}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Transparent Disclaimer */}
              <div className="mt-5 flex items-start gap-2.5 text-xs leading-relaxed text-[#9AA6B2]">
                <Info
                  size={14}
                  className="mt-0.5 shrink-0 text-[#B9684D]"
                  aria-hidden="true"
                />
                <p>{content.disclaimer}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
