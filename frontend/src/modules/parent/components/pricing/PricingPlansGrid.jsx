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
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          aria-hidden="true"
          className="flex min-h-[468px] flex-col justify-between rounded-2xl border border-[#E6E2DA] bg-white p-6 sm:p-8"
        >
          <div>
            <div className="h-6 w-32 rounded bg-[#EAE6DD]" />
            <div className="mt-3 h-9 w-full rounded bg-[#F2EFE9]" />
            <div className="mt-6 h-11 w-28 rounded bg-[#EAE6DD]" />
            <div className="mt-6 space-y-3 border-t border-[#E6E2DA] pt-6">
              {[1, 2, 3, 4, 5].map((row) => (
                <div key={row} className="h-4 w-4/5 rounded bg-[#F2EFE9]" />
              ))}
            </div>
          </div>
          <div className="mt-8 h-12 w-full rounded-xl bg-[#EAE6DD]" />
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
      className="border-b border-[#E6E2DA] bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1300px] px-4 sm:px-6 lg:px-8">
        <h2 id="plans-heading" className="sr-only">
          Subscription Plans
        </h2>

        {/* ACTIVE SUBSCRIPTION BANNER */}
        {activeSub && (
          <div className="mb-10 rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#192B3A] text-[#F7F5F0]">
                  <Crown size={19} aria-hidden="true" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold tracking-[0.12em] text-[#B9684D] uppercase">
                      Current Active Plan
                    </span>
                    <span className="rounded-md bg-[#DDE5DC] px-2 py-0.5 text-[10.5px] font-semibold text-[#192B3A]">
                      Active
                    </span>
                  </div>
                  <p className="mt-0.5 text-base font-semibold text-[#192B3A] sm:text-lg">
                    {activeSub.planName} · {activeSub.contactsRemaining}{" "}
                    Contacts Remaining
                  </p>
                  <p className="mt-0.5 text-xs text-[#65717C]">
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
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#192B3A] px-4 text-xs font-semibold text-[#F7F5F0] transition-colors hover:bg-[#111F2B]"
                >
                  <LayoutDashboard size={14} aria-hidden="true" />
                  <span>Subscription Dashboard</span>
                </Link>
                <Link
                  to="/find-tutors"
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-[#E6E2DA] bg-white px-4 text-xs font-semibold text-[#192B3A] transition-colors hover:border-[#192B3A]/40"
                >
                  <span>Browse Tutors</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* LOADING, ERROR, EMPTY, OR PLANS */}
        {loading ? (
          <PricingCardsSkeleton />
        ) : error ? (
          <div
            role="alert"
            className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] p-8 text-center"
          >
            <AlertCircle
              size={24}
              className="text-[#B9684D]"
              aria-hidden="true"
            />
            <h3 className="mt-3 text-base font-semibold text-[#192B3A]">
              Unable to load pricing plans
            </h3>
            <p className="mt-1 max-w-sm text-sm text-[#65717C]">
              We couldn&apos;t retrieve subscription plans from the server.
            </p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-5 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-[#192B3A] px-4 text-xs font-semibold text-[#F7F5F0] transition-colors hover:bg-[#111F2B]"
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Retry</span>
            </button>
          </div>
        ) : plans.length === 0 ? (
          <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-[#E6E2DA] bg-[#F7F5F0] p-8 text-center">
            <h3 className="text-base font-semibold text-[#192B3A]">
              No active plans available right now
            </h3>
            <p className="mt-1 max-w-sm text-sm text-[#65717C]">
              Please check back shortly or browse educators directly in our
              tutor directory.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 lg:gap-7">
            {plans.map((plan) => {
              const planId = plan.id || plan._id;
              const isSubscribing = subscribingId === planId;
              const isCurrentPlan =
                activeSub && activeSub.planName === plan.name;
              const isRecommended = Boolean(plan.highlighted);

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
                  className={`flex flex-col justify-between rounded-2xl p-6 transition-colors duration-200 sm:p-8 ${
                    isRecommended
                      ? "border-2 border-[#192B3A] bg-[#F7F5F0] shadow-[0_18px_40px_-20px_rgba(25,43,58,0.18)]"
                      : "border border-[#E6E2DA] bg-white shadow-[0_6px_20px_-14px_rgba(25,43,58,0.08)] hover:border-[#192B3A]/35"
                  }`}
                >
                  <div>
                    {/* HEADER: PLAN NAME & BADGE */}
                    <div className="border-b border-[#E6E2DA] pb-6">
                      <div className="flex min-h-[28px] items-center justify-between gap-2">
                        <h3 className="text-xl font-semibold tracking-tight text-[#192B3A]">
                          {plan.name}
                        </h3>
                        {plan.badge && (
                          <span
                            className={`inline-flex shrink-0 items-center rounded-md px-2.5 py-0.5 text-[10.5px] font-semibold tracking-wide uppercase ${
                              isRecommended
                                ? "bg-[#B9684D] text-white"
                                : "bg-[#DDE5DC] text-[#192B3A]"
                            }`}
                          >
                            {plan.badge}
                          </span>
                        )}
                      </div>

                      <p className="mt-2 min-h-[44px] text-sm leading-relaxed text-[#65717C]">
                        {plan.description}
                      </p>

                      {/* PRICE (STRONGEST VISUAL ELEMENT) */}
                      <div className="mt-5 flex items-baseline gap-2">
                        <span className="text-[42px] leading-none font-semibold tracking-[-0.03em] text-[#192B3A] tabular-nums">
                          ₹{displayPrice}
                        </span>
                        <span className="text-sm font-medium text-[#65717C]">
                          / {plan.durationDays || 30} days
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center rounded-md bg-[#DDE5DC]/75 px-2.5 py-1 text-xs font-semibold text-[#192B3A]">
                          {plan.contactLimit} Tutor Contacts
                        </span>
                        {perContact !== null && (
                          <span className="text-xs font-medium text-[#65717C] tabular-nums">
                            ~₹{perContact} per contact
                          </span>
                        )}
                      </div>
                    </div>

                    {/* FEATURES CHECKLIST */}
                    <div className="py-6">
                      <p className="text-[11px] font-semibold tracking-[0.12em] text-[#65717C] uppercase">
                        Included in this plan
                      </p>
                      <ul className="mt-4 space-y-3 text-sm text-[#192B3A]">
                        {(plan.features || []).map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#DDE5DC] text-[#192B3A]">
                              <Check
                                size={11}
                                strokeWidth={2.5}
                                aria-hidden="true"
                              />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                        {!hasPrioritySupport && (
                          <li className="flex items-start gap-2.5 text-[#65717C]/80">
                            <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#F7F5F0] text-[#65717C]">
                              <Minus size={11} aria-hidden="true" />
                            </span>
                            <span>Priority customer assistance</span>
                          </li>
                        )}
                      </ul>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="border-t border-[#E6E2DA] pt-5">
                    <button
                      type="button"
                      disabled={isSubscribing || isCurrentPlan}
                      onClick={() => onSubscribe(plan)}
                      className={`group flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#192B3A] focus-visible:ring-offset-2 disabled:opacity-65 ${
                        isCurrentPlan
                          ? "cursor-default border border-[#192B3A]/20 bg-[#DDE5DC] text-[#192B3A]"
                          : isRecommended
                          ? "bg-[#192B3A] text-[#F7F5F0] hover:bg-[#111F2B]"
                          : "border border-[#192B3A]/25 bg-[#F7F5F0] text-[#192B3A] hover:border-[#192B3A] hover:bg-[#192B3A] hover:text-[#F7F5F0]"
                      }`}
                    >
                      {isSubscribing ? (
                        <>
                          <Loader2
                            size={16}
                            className="animate-spin motion-reduce:animate-none"
                            aria-hidden="true"
                          />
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
                          <ArrowRight
                            size={15}
                            aria-hidden="true"
                            className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
                          />
                        </>
                      )}
                    </button>
                    <p className="mt-2.5 text-center text-[11px] text-[#65717C]">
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
