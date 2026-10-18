import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Crown,
  Sparkles,
  Phone,
  MessageCircle,
  ExternalLink,
  Calendar,
  Zap,
  Users,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Star,
  MapPin,
  RefreshCw,
  Loader2,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../../../context/AuthContext.jsx";
import {
  getActiveSubscriptionApi,
  getUnlockedTutorsApi,
  getPaymentHistoryApi,
} from "../services/subscriptionApi.js";

export default function ParentSubscriptionDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [subscription, setSubscription] = useState(null);
  const [unlockedTutors, setUnlockedTutors] = useState([]);
  const [paymentHistory, setPaymentHistory] = useState([]);
  const [activeTab, setActiveTab] = useState("tutors"); // "tutors" | "history"

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [subRes, tutorsRes, historyRes] = await Promise.all([
        getActiveSubscriptionApi().catch(() => ({ data: { hasSubscription: false } })),
        getUnlockedTutorsApi().catch(() => ({ data: [] })),
        getPaymentHistoryApi().catch(() => ({ data: [] })),
      ]);

      setSubscription(subRes?.data?.subscription || null);
      setUnlockedTutors(tutorsRes?.data || []);
      setPaymentHistory(historyRes?.data || []);
    } catch (error) {
      console.error("[ParentSubscriptionDashboard] Load error:", error);
      toast.error("Failed to load subscription dashboard details.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center p-6">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={36} className="animate-spin text-indigo-600" />
          <p className="text-xs font-semibold text-slate-500">Loading your subscription dashboard...</p>
        </div>
      </div>
    );
  }

  const hasSub = Boolean(subscription && subscription.status === "active");
  const totalAllowance = subscription?.totalAllowance || 0;
  const contactsUsed = subscription?.contactsUsed || 0;
  const contactsRemaining = subscription?.contactsRemaining || 0;
  const percentUsed = totalAllowance > 0 ? Math.min(100, Math.round((contactsUsed / totalAllowance) * 100)) : 0;

  return (
    <div className="space-y-6 sm:space-y-8 p-4 sm:p-6 md:p-8 max-w-7xl mx-auto">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Parent Subscription
            </h1>
            <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-bold text-indigo-700 border border-indigo-200">
              Demo Suite
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Manage your contact unlocks, active allowance, and directly reach your saved tutors.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <Link
            to="/find-tutors"
            className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition shadow-2xs"
          >
            <Users size={14} />
            <span>Find Tutors</span>
          </Link>
          <Link
            to="/parent/subscription/plans"
            className="inline-flex items-center gap-1.5 rounded-2xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700 transition"
          >
            <Crown size={14} />
            <span>{hasSub ? "Change / Upgrade Plan" : "Choose a Plan"}</span>
          </Link>
        </div>
      </div>

      {/* 1. SUBSCRIPTION STATUS HERO CARD */}
      {hasSub ? (
        <div className="overflow-hidden rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 text-white p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            
            {/* Left: Plan Name & Expiry */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300">
                  <Crown size={20} />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                    Active Subscription
                  </span>
                  <h2 className="text-2xl font-black text-white tracking-tight">
                    {subscription.planName}
                  </h2>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-xs text-indigo-200 font-medium">
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} className="text-indigo-400" />
                  <span>
                    Expires on{" "}
                    {new Date(subscription.endDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </span>
                <span className="rounded-full bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300">
                  {subscription.daysRemaining} days remaining
                </span>
              </div>
            </div>

            {/* Right: Contact Allowance Progress */}
            <div className="w-full lg:max-w-md rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-200">
                  Tutor Contacts Allowance
                </span>
                <span className="text-sm font-black text-white">
                  {contactsRemaining} Available
                </span>
              </div>

              {/* Progress Bar */}
              <div className="h-3 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-300 transition-all duration-500"
                  style={{ width: `${percentUsed}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-indigo-200 font-medium">
                <span>{contactsUsed} used</span>
                <span>{totalAllowance} total limit</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* NO ACTIVE SUBSCRIPTION BANNER */
        <div className="rounded-3xl border border-amber-200 bg-amber-50/70 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-500 text-white shadow-md shadow-amber-500/25">
                <AlertCircle size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900">
                  No Active Subscription
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-0.5 max-w-xl">
                  You currently don't have an active parent subscription. Pick a plan to unlock verified tutor contact numbers and direct WhatsApp access.
                </p>
              </div>
            </div>

            <Link
              to="/parent/subscription/plans"
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-slate-900 px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-indigo-600 transition shrink-0"
            >
              <span>Explore Plans (Demo)</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      )}

      {/* 2. TAB CONTROLS */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        <button
          type="button"
          onClick={() => setActiveTab("tutors")}
          className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition ${
            activeTab === "tutors"
              ? "bg-slate-900 text-white shadow-2xs"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <Users size={16} />
          <span>Unlocked Tutors ({unlockedTutors.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("history")}
          className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition ${
            activeTab === "history"
              ? "bg-slate-900 text-white shadow-2xs"
              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          }`}
        >
          <CreditCard size={16} />
          <span>Billing History</span>
        </button>
      </div>

      {/* 3. TAB CONTENT */}
      {activeTab === "tutors" ? (
        <div>
          {unlockedTutors.length === 0 ? (
            <div className="text-center py-16 rounded-3xl border border-dashed border-slate-200 bg-white p-8">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 mb-3">
                <Users size={28} />
              </div>
              <h3 className="text-base font-bold text-slate-900">No Tutors Unlocked Yet</h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm mx-auto">
                When you unlock a tutor's contact information, their direct phone number and WhatsApp link will appear here for easy reference.
              </p>
              <div className="mt-5">
                <Link
                  to="/find-tutors"
                  className="inline-flex items-center gap-1.5 rounded-2xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 transition"
                >
                  <span>Browse Tutors Directory</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {unlockedTutors.map((item) => {
                const tutor = item.tutor || {};
                const unlockDate = new Date(item.unlockedAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                });

                return (
                  <motion.div
                    key={item.unlockId}
                    whileHover={{ y: -3 }}
                    className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-5 shadow-xs hover:border-slate-300 hover:shadow-md transition-all"
                  >
                    <div>
                      {/* Top Row: Avatar & Verified */}
                      <div className="flex items-start gap-3.5">
                        <img
                          src={
                            tutor.profilePhoto ||
                            `https://ui-avatars.com/api/?name=${encodeURIComponent(
                              tutor.name || "Tutor"
                            )}&background=4f46e5&color=fff&size=80`
                          }
                          alt={tutor.name}
                          className="h-13 w-13 rounded-2xl object-cover ring-2 ring-slate-100 bg-slate-100"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1">
                            <h4 className="text-base font-bold text-slate-900 truncate">
                              {tutor.name}
                            </h4>
                            {tutor.isVerified && (
                              <ShieldCheck size={15} className="text-emerald-600 shrink-0" />
                            )}
                          </div>
                          <p className="text-xs text-slate-500 truncate mt-0.5">
                            {tutor.headline || "Verified Educator"}
                          </p>
                          <div className="mt-1 flex items-center gap-2 text-[11px] text-slate-400">
                            <span className="flex items-center gap-0.5">
                              <MapPin size={11} /> {tutor.city || "Available Online"}
                            </span>
                            <span>•</span>
                            <span>Unlocked {unlockDate}</span>
                          </div>
                        </div>
                      </div>

                      {/* Phone Display Box */}
                      <div className="mt-4 rounded-2xl border border-slate-100 bg-slate-50 p-3 flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                          Mobile
                        </span>
                        <strong className="text-sm font-black text-slate-900 font-mono">
                          {tutor.phone || "Number Available"}
                        </strong>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center gap-2">
                      {tutor.telLink && (
                        <a
                          href={tutor.telLink}
                          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 py-2.5 text-xs font-bold text-white hover:bg-indigo-600 transition"
                        >
                          <Phone size={13} />
                          <span>Call</span>
                        </a>
                      )}

                      {tutor.whatsappLink && (
                        <a
                          href={tutor.whatsappLink}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white hover:bg-emerald-700 transition"
                        >
                          <MessageCircle size={14} />
                          <span>WhatsApp</span>
                        </a>
                      )}

                      <Link
                        to={`/tutors/${tutor.id || tutor._id}`}
                        title="View Full Profile"
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 transition shrink-0"
                      >
                        <ExternalLink size={14} />
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* BILLING HISTORY TAB */
        <div className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-xs">
          {paymentHistory.length === 0 ? (
            <div className="p-8 text-center text-xs sm:text-sm text-slate-500">
              No transactions recorded yet.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="py-3 px-4 sm:px-6">Plan</th>
                    <th className="py-3 px-4">Amount</th>
                    <th className="py-3 px-4">Order ID</th>
                    <th className="py-3 px-4">Date</th>
                    <th className="py-3 px-4 sm:px-6">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                  {paymentHistory.map((tx) => (
                    <tr key={tx.id} className="hover:bg-slate-50/70 transition">
                      <td className="py-3.5 px-4 sm:px-6 font-bold text-slate-900">
                        {tx.planName}
                      </td>
                      <td className="py-3.5 px-4 font-mono font-bold text-slate-800">
                        ₹{tx.amountFormatted || Math.round(tx.amount / 100)}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-400">
                        {tx.orderId}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-500">
                        {new Date(tx.verifiedAt || tx.createdAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </td>
                      <td className="py-3.5 px-4 sm:px-6">
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                          <CheckCircle2 size={12} />
                          <span>Active / Paid</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
