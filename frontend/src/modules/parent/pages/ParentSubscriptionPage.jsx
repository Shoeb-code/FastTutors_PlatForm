import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Crown,
  Sparkles,
  ShieldCheck,
  Zap,
  Phone,
  MessageCircle,
  ArrowRight,
  Loader2,
  Clock,
  LayoutDashboard,
  CheckCircle2,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../../../context/AuthContext.jsx";
import ParentLoginModal from "../../../shared/components/ParentLoginModal.jsx";
import {
  getSubscriptionPlansApi,
  getActiveSubscriptionApi,
  subscribePlanDemoApi,
} from "../services/subscriptionApi.js";

export default function ParentSubscriptionPage() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [plans, setPlans] = useState([]);
  const [activeSub, setActiveSub] = useState(null);
  const [loading, setLoading] = useState(true);
  const [subscribingId, setSubscribingId] = useState(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const fetchPlansAndStatus = async () => {
    try {
      setLoading(true);
      const plansRes = await getSubscriptionPlansApi();
      setPlans(plansRes?.data || []);

      if (isAuthenticated && user?.role === "parent") {
        const subRes = await getActiveSubscriptionApi().catch(() => null);
        if (subRes?.data?.hasSubscription) {
          setActiveSub(subRes.data.subscription);
        } else {
          setActiveSub(null);
        }
      }
    } catch (error) {
      console.error("[ParentSubscriptionPage] Load error:", error);
      toast.error("Failed to load subscription plans. Please refresh.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlansAndStatus();
  }, [isAuthenticated, user]);

  const handleSubscribe = async (plan) => {
    if (!isAuthenticated) {
      setLoginModalOpen(true);
      return;
    }

    if (user?.role !== "parent") {
      toast.error("Subscriptions are only available for parent accounts.");
      return;
    }

    try {
      setSubscribingId(plan.id || plan._id);
      const res = await subscribePlanDemoApi(plan.id || plan._id);

      toast.success(res?.message || `🎉 Successfully subscribed to ${plan.name}!`);
      
      // Update active subscription
      setActiveSub(res?.data?.subscription || res?.subscription);

      // Smooth delay then redirect to Subscription Dashboard
      setTimeout(() => {
        navigate("/parent/subscription");
      }, 1200);
    } catch (error) {
      const msg = error.response?.data?.message || error.message || "Failed to activate plan";
      toast.error(msg);
    } finally {
      setSubscribingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={36} className="animate-spin text-indigo-600" />
          <p className="text-xs font-semibold text-slate-500">Loading subscription plans...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/70 pb-28 pt-8 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* HEADER HERO */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-bold text-indigo-900 shadow-2xs">
            <Sparkles size={14} className="text-indigo-600" />
            <span>Direct Parent-to-Tutor Access • Zero Middlemen</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Find the Perfect Tutor, <span className="bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">Connect Instantly</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Subscribe to unlock verified mobile numbers and WhatsApp directly with top-rated tutors in your area. No commission, no hidden agency charges.
          </p>
        </div>

        {/* ACTIVE SUBSCRIPTION BANNER (IF ANY) */}
        {activeSub && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 rounded-3xl border border-indigo-200 bg-gradient-to-r from-indigo-50 via-white to-blue-50 p-5 sm:p-6 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-500/25">
                  <Crown size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                      Your Current Plan
                    </span>
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                      Active
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-slate-900 mt-0.5">
                    {activeSub.planName} • {activeSub.contactsRemaining} Contacts Remaining
                  </h3>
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

              <div className="flex items-center gap-3">
                <Link
                  to="/parent/subscription"
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-600 transition"
                >
                  <LayoutDashboard size={14} />
                  <span>View Dashboard</span>
                </Link>
                <Link
                  to="/find-tutors"
                  className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
                >
                  <span>Browse Tutors</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        {/* PRICING CARDS GRID */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan) => {
            const isSubscribing = subscribingId === (plan.id || plan._id);
            const isCurrentPlan = activeSub && activeSub.planName === plan.name;
            const isPopular = plan.slug === "parent-standard" || plan.badge === "Most Popular";

            return (
              <motion.div
                key={plan.id || plan._id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                className={`relative flex flex-col justify-between rounded-3xl p-6 sm:p-8 transition-all duration-300 ${
                  isPopular
                    ? "border-2 border-indigo-600 bg-white shadow-xl shadow-indigo-600/10 ring-4 ring-indigo-500/10"
                    : "border border-slate-200 bg-white shadow-sm hover:border-slate-300 hover:shadow-lg"
                }`}
              >
                {/* Popular / Best Value Badge */}
                {plan.badge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 px-3.5 py-1 text-[11px] font-black uppercase tracking-wider text-white shadow-md shadow-indigo-500/25">
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div>
                  {/* Plan Name & Description */}
                  <div className="border-b border-slate-100 pb-5">
                    <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                    <p className="mt-1 text-xs text-slate-500 leading-relaxed min-h-[36px]">
                      {plan.description}
                    </p>

                    {/* Price */}
                    <div className="mt-4 flex items-baseline gap-1">
                      <span className="text-4xl font-black text-slate-900 tracking-tight">
                        ₹{plan.priceFormatted || Math.round(plan.price / 100)}
                      </span>
                      <span className="text-xs font-bold text-slate-500">
                        / {plan.durationDays || 30} days
                      </span>
                    </div>

                    <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                      <Zap size={13} className="text-amber-500 fill-amber-500" />
                      <span>{plan.contactLimit} Unique Tutor Contacts</span>
                    </div>
                  </div>

                  {/* Feature Checklist */}
                  <div className="py-6 space-y-3">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Plan Inclusions
                    </p>
                    <ul className="space-y-2.5 text-xs font-medium text-slate-600">
                      {(plan.features || []).map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
                            <Check size={11} strokeWidth={3} />
                          </div>
                          <span>{feat}</span>
                        </li>
                      ))}
                      <li className="flex items-start gap-2.5">
                        <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                          <Phone size={10} strokeWidth={2.5} />
                        </div>
                        <span>Direct phone calls & WhatsApp access</span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                          <Clock size={10} strokeWidth={2.5} />
                        </div>
                        <span>Valid for {plan.durationDays || 30} days</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* ACTION BUTTON */}
                <div className="pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    disabled={isSubscribing || isCurrentPlan}
                    onClick={() => handleSubscribe(plan)}
                    className={`flex h-12 w-full items-center justify-center gap-2 rounded-2xl text-xs sm:text-sm font-bold transition-all shadow-sm active:scale-[0.99] disabled:opacity-50 ${
                      isCurrentPlan
                        ? "border border-emerald-300 bg-emerald-50 text-emerald-800 cursor-default"
                        : isPopular
                        ? "bg-indigo-600 text-white shadow-indigo-600/25 hover:bg-indigo-700 hover:shadow-md"
                        : "bg-slate-900 text-white hover:bg-indigo-600 hover:shadow-md"
                    }`}
                  >
                    {isSubscribing ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Activating...</span>
                      </>
                    ) : isCurrentPlan ? (
                      <>
                        <CheckCircle2 size={16} />
                        <span>Current Active Plan</span>
                      </>
                    ) : (
                      <>
                        <span>Select Plan (Demo)</span>
                        <ArrowRight size={15} />
                      </>
                    )}
                  </button>
                  <p className="mt-2 text-center text-[10px] text-slate-400">
                    Instant Demo Activation • No real money charged
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* TRUST BADGES & FAQ */}
        <div className="mt-16 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">100% Verified Tutors</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Identity and qualifications checked before approval.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <MessageCircle size={24} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Direct WhatsApp & Call</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Connect on your terms without agency restrictions.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                <Sparkles size={24} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Zero Commissions</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Tuition fees are negotiated 100% directly with the teacher.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Parent Login Modal */}
      <ParentLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSuccess={() => {
          setLoginModalOpen(false);
          fetchPlansAndStatus();
        }}
        tutorName="Subscription Plans"
      />
    </div>
  );
}
