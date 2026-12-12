import {
  Check,
  Minus,
  Crown,
  ArrowRight,
  Loader2,
  LayoutDashboard,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
import { Link } from "react-router-dom";

function PricingCardsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="flex flex-col justify-between rounded-[20px] border border-slate-200/90 bg-white p-6 sm:p-8 min-h-[440px]"
        >
          <div>
            <div className="h-6 w-32 rounded bg-slate-200/70" />
            <div className="mt-2 h-8 w-full rounded bg-slate-100" />
            <div className="mt-6 h-10 w-28 rounded bg-slate-200/70" />
            <div className="mt-6 space-y-3 border-t border-slate-100 pt-6">
              {[1, 2, 3, 4].map((row) => (
                <div key={row} className="h-4 w-4/5 rounded bg-slate-100" />
              ))}
            </div>
          </div>
          <div className="mt-8 h-12 w-full rounded-xl bg-slate-200/70" />
        </div>
      ))}
    </div>
  );
}

export default function PricingPlansGrid({
  plans = [],
  activeSub,
  loading,
  error,
  subscribingId,
  onSubscribe,
  onRetry,
}) {
  return (
    <section
      id="pricing-plans"
      aria-labelledby="plans-heading"
      className="bg-[#f8fafc] py-12 sm:py-16 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <h2 id="plans-heading" className="sr-only">
          Subscription Plans
        </h2>

        {/* ACTIVE SUBSCRIPTION BANNER */}
        {activeSub && (
          <div className="mb-8 rounded-2xl border border-indigo-200 bg-white p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0606cc] text-white">
                  <Crown size={20} aria-hidden="true" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0606cc]">
                      Current Active Plan
                    </span>
                    <span className="rounded-md bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                      Active
                    </span>
                  </div>
                  <p className="text-base sm:text-lg font-bold text-slate-950 mt-0.5">
                    {activeSub.planName} · {activeSub.contactsRemaining} Contacts Remaining
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Valid for {activeSub.daysRemaining || 30} more days (expires{" "}
                    {new Date(activeSub.endDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                    )
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  to="/parent/subscription"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0606cc] transition-colors"
                >
                  <LayoutDashboard size={14} aria-hidden="true" />
                  <span>Subscription Dashboard</span>
                </Link>
                <Link
                  to="/find-tutors"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  <span>Browse Tutors</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* LOADING, ERROR, OR PLANS */}
        {loading ? (
          <PricingCardsSkeleton />
        ) : error ? (
          <div
            role="alert"
            className="flex min-h-[260px] flex-col items-center justify-center rounded-[20px] border border-rose-200 bg-white p-8 text-center"
          >
            <AlertCircle size={24} className="text-rose-600" aria-hidden="true" />
            <h3 className="mt-3 text-base font-bold text-slate-950">
              Unable to load pricing plans
            </h3>
            <p className="mt-1 text-sm text-slate-600 max-w-sm">
              We couldn&apos;t retrieve subscription plans from the server.
            </p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0606cc] cursor-pointer"
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Retry</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {plans.map((plan) => {
              const planId = plan.id || plan._id;
              const isSubscribing = subscribingId === planId;
              const isCurrentPlan = activeSub && activeSub.planName === plan.name;
              const isPopular =
                Boolean(plan.highlighted) ||
                plan.slug === "parent-standard" ||
                plan.badge === "Most Popular";

              const displayPrice =
                plan.priceFormatted ?? Math.round((plan.price || 0) / 100);
              const perContact =
                plan.contactLimit > 0
                  ? Math.round(displayPrice / plan.contactLimit)
                  : null;
              const hasPrioritySupport =
                plan.slug !== "parent-basic" &&
                (plan.features || []).some((f) =>
                  f.toLowerCase().includes("priority")
                );

              return (
                <article
                  key={planId}
                  className={`relative flex flex-col justify-between rounded-[20px] bg-white p-6 sm:p-8 transition-all duration-200 ${
                    isPopular
                      ? "border-2 border-[#0606cc] shadow-[0_20px_50px_-15px_rgba(6,6,204,0.16)]"
                      : "border border-slate-200/90 shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:border-slate-300 hover:shadow-[0_12px_30px_-10px_rgba(15,23,42,0.08)]"
                  }`}
                >
                  {/* Top Badge */}
                  {plan.badge && (
                    <div className="absolute -top-3 left-6">
                      <span
                        className={`inline-flex rounded-full px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                          isPopular
                            ? "bg-[#0606cc] text-white"
                            : "border border-slate-200 bg-white text-slate-800 shadow-2xs"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    </div>
                  )}

                  <div>
                    {/* TOP: PLAN NAME & DESCRIPTION */}
                    <div className="border-b border-slate-100 pb-6">
                      <h3 className="text-xl font-bold text-slate-950">
                        {plan.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-600 leading-relaxed min-h-[42px]">
                        {plan.description}
                      </p>

                      {/* PRICE */}
                      <div className="mt-5 flex items-baseline gap-1.5">
                        <span className="text-4xl font-extrabold tracking-tight text-slate-950 tabular-nums">
                          ₹{displayPrice}
                        </span>
                        <span className="text-xs font-semibold text-slate-500">
                          / {plan.durationDays || 30} days
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center rounded-lg border border-indigo-200/70 bg-indigo-50/70 px-2.5 py-1 text-xs font-semibold text-[#0606cc]">
                          {plan.contactLimit} Tutor Contacts
                        </span>
                        {perContact && (
                          <span className="text-xs text-slate-500 tabular-nums">
                            ~₹{perContact} per contact
                          </span>
                        )}
                      </div>
                    </div>

                    {/* FEATURES CHECKLIST */}
                    <div className="py-6">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Included in this plan
                      </p>
                      <ul className="mt-4 space-y-3 text-sm text-slate-700">
                        {(plan.features || []).map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-[#0606cc]">
                              <Check size={11} strokeWidth={2.75} aria-hidden="true" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                        {!hasPrioritySupport && (
                          <li className="flex items-start gap-2.5 text-slate-400">
                            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                              <Minus size={11} aria-hidden="true" />
                            </span>
                            <span>Priority customer assistance</span>
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      disabled={isSubscribing || isCurrentPlan}
                      onClick={() => onSubscribe(plan)}
                      className={`flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-colors cursor-pointer disabled:opacity-60 ${
                        isCurrentPlan
                          ? "border border-emerald-300 bg-emerald-50 text-emerald-800 cursor-default"
                          : isPopular
                          ? "bg-[#0606cc] text-white hover:bg-[#0505a8]"
                          : "bg-slate-950 text-white hover:bg-[#0606cc]"
                      }`}
                    >
                      {isSubscribing ? (
                        <>
                          <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                          <span>Activating...</span>
                        </>
                      ) : isCurrentPlan ? (
                        <>
                          <CheckCircle2 size={16} aria-hidden="true" />
                          <span>Current Active Plan</span>
                        </>
                      ) : (
                        <>
                          <span>Choose {plan.name}</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </>
                      )}
                    </button>
                    <p className="mt-2.5 text-center text-[11px] text-slate-400">
                      Demo Mode activation · No real money charged
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
