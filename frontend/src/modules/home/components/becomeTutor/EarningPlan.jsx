import { useState } from "react";
import { Info } from "lucide-react";

const FEE_PRESETS = [300, 500, 800, 1200];

export default function EarningPlan({ content }) {
  const minFee = content?.minHourlyFee ?? 200;
  const maxFee = content?.maxHourlyFee ?? 2500;
  const stepFee = content?.stepHourlyFee ?? 50;
  const minHours = content?.minWeeklyHours ?? 2;
  const maxHours = content?.maxWeeklyHours ?? 35;

  const [hourlyFee, setHourlyFee] = useState(content?.defaultHourlyFee ?? 500);
  const [weeklyHours, setWeeklyHours] = useState(content?.defaultWeeklyHours ?? 10);

  if (!content) return null;

  const weeklyEstimate = hourlyFee * weeklyHours;
  const monthlyEstimate = weeklyEstimate * 4;

  // Normalized heights for illustrative 4-week projection bars
  const maxPossibleMonthly = maxFee * maxHours * 4;
  const ratio = Math.min(1, Math.max(0.15, monthlyEstimate / (maxPossibleMonthly * 0.45)));

  const formatINR = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <section
      aria-labelledby="earnings-planner-heading"
      className="bg-slate-50/70 py-16 sm:py-24 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: CONTROLS */}
          <div className="lg:col-span-6">
            {content.eyebrow && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0606cc]">
                {content.eyebrow}
              </p>
            )}
            <h2
              id="earnings-planner-heading"
              className="mt-2.5 text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-slate-950"
            >
              {content.title}
            </h2>
            {content.description && (
              <p className="mt-3 text-base text-slate-600 max-w-lg">
                {content.description}
              </p>
            )}

            <div className="mt-8 space-y-6 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs">
              {/* Hourly Fee Slider */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="hourly-fee-slider"
                    className="text-sm font-semibold text-slate-900"
                  >
                    Your hourly teaching fee
                  </label>
                  <span className="text-base font-bold text-[#0606cc] tabular-nums">
                    {formatINR(hourlyFee)} / hr
                  </span>
                </div>
                <input
                  id="hourly-fee-slider"
                  type="range"
                  min={minFee}
                  max={maxFee}
                  step={stepFee}
                  value={hourlyFee}
                  onChange={(e) => setHourlyFee(Number(e.target.value))}
                  className="mt-3 w-full accent-[#0606cc] cursor-pointer"
                />
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {FEE_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setHourlyFee(preset)}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                        hourlyFee === preset
                          ? "border-[#0606cc] bg-indigo-50 text-[#0606cc]"
                          : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      ₹{preset}/hr
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-100" />

              {/* Weekly Teaching Hours Slider */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="weekly-hours-slider"
                    className="text-sm font-semibold text-slate-900"
                  >
                    Teaching hours per week
                  </label>
                  <span className="text-base font-bold text-slate-950 tabular-nums">
                    {weeklyHours} hrs / week
                  </span>
                </div>
                <input
                  id="weekly-hours-slider"
                  type="range"
                  min={minHours}
                  max={maxHours}
                  step={1}
                  value={weeklyHours}
                  onChange={(e) => setWeeklyHours(Number(e.target.value))}
                  className="mt-3 w-full accent-[#0606cc] cursor-pointer"
                />
                <div className="mt-1.5 flex justify-between text-[11px] text-slate-400">
                  <span>{minHours} hrs</span>
                  <span>{maxHours} hrs</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: ILLUSTRATIVE EARNINGS OUTPUT + 3D BAR GRAPHIC */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.08)]">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Illustrative Gross Estimate
                </span>
                <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
                  0% Lesson Commission
                </span>
              </div>

              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5">
                  <p className="text-xs font-medium text-slate-500">
                    Estimated weekly earnings
                  </p>
                  <p className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-950 tabular-nums transition-all duration-150">
                    {formatINR(weeklyEstimate)}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    {formatINR(hourlyFee)} × {weeklyHours} hrs
                  </p>
                </div>

                <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/40 p-5">
                  <p className="text-xs font-medium text-[#0606cc]">
                    Estimated monthly earnings
                  </p>
                  <p className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#0606cc] tabular-nums transition-all duration-150">
                    {formatINR(monthlyEstimate)}
                  </p>
                  <p className="mt-1 text-[11px] text-indigo-700/75">
                    Weekly estimate × 4 weeks
                  </p>
                </div>
              </div>

              {/* Clean 3D-Styled Illustrative 4-Week Progression Chart */}
              <div className="mt-6 rounded-2xl border border-slate-200/70 bg-slate-50/50 p-5">
                <div className="flex items-end justify-between gap-3 h-28">
                  {[0.35, 0.58, 0.8, 1].map((mult, idx) => {
                    const heightPct = Math.round(Math.max(18, ratio * mult * 100));
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                        <div
                          style={{ height: `${heightPct}%` }}
                          className={`w-full max-w-[54px] rounded-t-xl transition-all duration-200 ${
                            idx === 3
                              ? "bg-gradient-to-t from-[#0606cc] to-indigo-500 shadow-sm"
                              : "bg-gradient-to-t from-slate-300 to-slate-200"
                          }`}
                        />
                        <span className="text-[11px] font-medium text-slate-500">
                          Wk {idx + 1}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2 text-xs text-slate-500 leading-relaxed">
                <Info size={14} className="shrink-0 mt-0.5 text-slate-400" aria-hidden="true" />
                <p>{content.disclaimer}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
