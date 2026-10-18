import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Lock,
  ArrowRight,
  X,
  Copy,
  Check,
  Loader2,
  Crown,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../../../context/AuthContext.jsx";
import ParentLoginModal from "../../../shared/components/ParentLoginModal.jsx";
import {
  getActiveSubscriptionApi,
  checkTutorUnlockStatusApi,
  unlockTutorContactApi,
} from "../services/subscriptionApi.js";

export default function UnlockTutorContactModal({
  isOpen,
  onClose,
  tutor = {},
  onUnlockedSuccess,
}) {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [unlocking, setUnlocking] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [subscription, setSubscription] = useState(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [contactData, setContactData] = useState(null);
  const [copied, setCopied] = useState(false);

  const tutorId = tutor?._id || tutor?.id;
  const tutorName = tutor?.userId?.name || tutor?.name || tutor?.headline || "Verified Tutor";
  const tutorPhoto =
    tutor?.profilePhoto ||
    tutor?.userId?.profilePhoto ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(tutorName)}&background=4f46e5&color=fff&size=100`;
  const tutorCity = tutor?.location?.city || tutor?.city || "Available Online";
  const subjects = Array.isArray(tutor?.subjects) ? tutor.subjects : [];

  const checkStatus = useCallback(async () => {
    if (!isOpen || !tutorId) return;

    if (!isAuthenticated) {
      setLoading(false);
      return;
    }

    if (user?.role !== "parent") {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const [subRes, unlockRes] = await Promise.all([
        getActiveSubscriptionApi().catch(() => ({ hasSubscription: false, data: null })),
        checkTutorUnlockStatusApi(tutorId).catch(() => ({ data: { isUnlocked: false } })),
      ]);

      const subData = subRes?.data?.subscription || subRes?.subscription || null;
      setSubscription(subData);

      const already = unlockRes?.data?.isUnlocked || false;
      setIsUnlocked(already);

      if (already) {
        // If already unlocked, fetch authorized contact details
        const detailsRes = await unlockTutorContactApi(tutorId).catch(() => null);
        if (detailsRes?.data?.tutor) {
          setContactData(detailsRes.data.tutor);
        }
      }
    } catch (err) {
      console.error("[UnlockModal] Status check failed:", err);
    } finally {
      setLoading(false);
    }
  }, [isOpen, tutorId, isAuthenticated, user]);

  useEffect(() => {
    if (isOpen) {
      setContactData(null);
      setCopied(false);
      checkStatus();
    }
  }, [isOpen, checkStatus]);

  if (!isOpen) return null;

  const handleUnlock = async () => {
    try {
      setUnlocking(true);
      const res = await unlockTutorContactApi(tutorId);
      const unlockedTutor = res?.data?.tutor || {};
      setContactData(unlockedTutor);
      setIsUnlocked(true);

      const remaining = res?.data?.contactsRemaining;
      if (subscription && remaining !== undefined) {
        setSubscription((prev) => ({
          ...prev,
          contactsRemaining: remaining,
          contactsUsed: (prev?.contactsUsed || 0) + 1,
        }));
      }

      toast.success(res?.message || "Tutor contact unlocked successfully!");
      if (onUnlockedSuccess) {
        onUnlockedSuccess(unlockedTutor);
      }
    } catch (error) {
      const msg = error.response?.data?.message || error.message || "Failed to unlock contact";
      toast.error(msg);
    } finally {
      setUnlocking(false);
    }
  };

  const handleCopyPhone = (number) => {
    if (!number) return;
    navigator.clipboard.writeText(number);
    setCopied(true);
    toast.success("Phone number copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const remaining = subscription?.contactsRemaining ?? 0;
  const hasActiveSub = Boolean(subscription && subscription.status === "active");
  const isExhausted = hasActiveSub && remaining <= 0;

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
        >
          {/* HEADER */}
          <div className="flex items-center justify-between border-b border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 px-6 py-5 text-white">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={tutorPhoto}
                  alt={tutorName}
                  className="h-12 w-12 rounded-2xl object-cover ring-2 ring-white/20 bg-slate-800"
                />
                <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500 text-white ring-2 ring-slate-900">
                  <ShieldCheck size={12} strokeWidth={2.5} />
                </div>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white line-clamp-1">
                  {tutorName}
                </h3>
                <p className="text-xs text-indigo-200">
                  {tutorCity} {subjects.length > 0 ? `• ${subjects.slice(0, 2).join(", ")}` : ""}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          {/* BODY */}
          <div className="p-6">
            {loading ? (
              <div className="py-12 flex flex-col items-center justify-center gap-3">
                <Loader2 size={32} className="animate-spin text-indigo-600" />
                <p className="text-xs font-semibold text-slate-500">Checking subscription status...</p>
              </div>
            ) : !isAuthenticated ? (
              /* STATE 1: NOT LOGGED IN */
              <div className="space-y-5 text-center py-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                  <Lock size={26} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">Parent Login Required</h4>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm mx-auto">
                    Sign in with your parent account to unlock verified tutor contact numbers and direct WhatsApp access.
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 rounded-2xl border border-slate-200 py-3 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLoginModalOpen(true);
                    }}
                    className="flex-1 rounded-2xl bg-indigo-600 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700 active:scale-[0.99]"
                  >
                    Login / Sign Up
                  </button>
                </div>
              </div>
            ) : user?.role !== "parent" ? (
              /* STATE 2: LOGGED IN AS TUTOR */
              <div className="space-y-4 text-center py-4">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                  <AlertCircle size={26} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">Tutor Account Detected</h4>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Direct tutor contact unlocking is reserved for parents looking for teachers. As a tutor, you can manage your applications in the Tutor Dashboard.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full rounded-2xl bg-slate-900 py-3 text-xs sm:text-sm font-bold text-white"
                >
                  Close
                </button>
              </div>
            ) : isUnlocked && contactData ? (
              /* STATE 3: ALREADY UNLOCKED (REVEAL CONTACT DETAILS) */
              <div className="space-y-5">
                <div className="flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3.5 text-emerald-900">
                  <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                  <span className="text-xs sm:text-sm font-bold">
                    Tutor Contact Verified & Unlocked
                  </span>
                </div>

                {/* PHONE DETAILS CARD */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Mobile Number
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyPhone(contactData.phone)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                    >
                      {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                      <span>{copied ? "Copied" : "Copy"}</span>
                    </button>
                  </div>
                  <p className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight font-mono">
                    {contactData.phone || "Number Available"}
                  </p>
                  {contactData.email && (
                    <p className="text-xs text-slate-500 font-medium">
                      Email: <span className="text-slate-700">{contactData.email}</span>
                    </p>
                  )}
                </div>

                {/* 1-CLICK CALL & WHATSAPP BUTTONS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {contactData.phone && (
                    <a
                      href={`tel:${contactData.phone.replace(/[^0-9+]/g, "")}`}
                      className="flex items-center justify-center gap-2 rounded-2xl bg-slate-900 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-indigo-600 active:scale-[0.99]"
                    >
                      <Phone size={16} />
                      <span>Call Tutor</span>
                    </a>
                  )}

                  {contactData.whatsappLink ? (
                    <a
                      href={contactData.whatsappLink}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 active:scale-[0.99]"
                    >
                      <MessageCircle size={17} />
                      <span>WhatsApp</span>
                    </a>
                  ) : (
                    <a
                      href={`https://wa.me/${(contactData.phone || "").replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3.5 text-sm font-bold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-700 active:scale-[0.99]"
                    >
                      <MessageCircle size={17} />
                      <span>WhatsApp</span>
                    </a>
                  )}
                </div>

                <div className="pt-2 text-center">
                  <p className="text-xs text-slate-400">
                    Remaining in your plan: <strong className="text-slate-700">{remaining} tutor contacts</strong>
                  </p>
                </div>
              </div>
            ) : !hasActiveSub ? (
              /* STATE 4: NO ACTIVE SUBSCRIPTION */
              <div className="space-y-5 text-center py-2">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                  <Crown size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">Subscription Required</h4>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm mx-auto">
                    Direct tutor contact access requires an active Parent Subscription. Choose a plan starting at ₹199 (Demo mode available) to unlock contacts instantly.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left space-y-2 text-xs font-medium text-slate-600">
                  <div className="flex items-center gap-2 text-slate-800 font-bold">
                    <Sparkles size={14} className="text-amber-500" />
                    <span>Parent Subscription Benefits:</span>
                  </div>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={13} className="text-indigo-600 shrink-0" />
                    Direct verified mobile number & WhatsApp
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={13} className="text-indigo-600 shrink-0" />
                    Zero middlemen or commissions
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle2 size={13} className="text-indigo-600 shrink-0" />
                    Choose between 3, 10, or 25 unique tutor contacts
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 rounded-2xl border border-slate-200 py-3 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate("/parent/subscription/plans");
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-2xl bg-indigo-600 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700 active:scale-[0.99]"
                  >
                    <span>View Plans</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            ) : isExhausted ? (
              /* STATE 5: QUOTA EXHAUSTED */
              <div className="space-y-5 text-center py-2">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
                  <AlertCircle size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">Contact Allowance Exhausted</h4>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-sm mx-auto">
                    You have unlocked all <strong className="text-slate-800">{subscription?.contactLimitSnapshot || 0} tutors</strong> allowed in your current plan. Upgrade or renew to unlock more tutors.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 rounded-2xl border border-slate-200 py-3 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Later
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigate("/parent/subscription/plans");
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-2xl bg-indigo-600 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700 active:scale-[0.99]"
                  >
                    <span>Upgrade Plan</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            ) : (
              /* STATE 6: ACTIVE SUBSCRIPTION WITH QUOTA - CONFIRM UNLOCK */
              <div className="space-y-5">
                <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-indigo-900">
                      Active Plan: {subscription?.planName}
                    </span>
                    <span className="rounded-full bg-indigo-200/80 px-2.5 py-0.5 text-[11px] font-black text-indigo-800">
                      {remaining} Left
                    </span>
                  </div>
                  <p className="text-xs text-indigo-700 leading-relaxed">
                    Unlocking this tutor will use <strong className="font-bold text-indigo-950">1 contact</strong> from your available allowance.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 p-4 space-y-2 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Tutor Name</span>
                    <strong className="text-slate-900">{tutorName}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Location</span>
                    <span className="font-semibold text-slate-800">{tutorCity}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500">Remaining After Unlock</span>
                    <strong className="text-emerald-700 font-bold">{Math.max(0, remaining - 1)} contacts</strong>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <button
                    type="button"
                    disabled={unlocking}
                    onClick={onClose}
                    className="flex-1 rounded-2xl border border-slate-200 py-3 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    disabled={unlocking}
                    onClick={handleUnlock}
                    className="flex-1 flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700 active:scale-[0.99] disabled:opacity-50"
                  >
                    {unlocking ? (
                      <>
                        <Loader2 size={16} className="animate-spin" />
                        <span>Unlocking...</span>
                      </>
                    ) : (
                      <>
                        <Phone size={15} />
                        <span>Confirm & Unlock</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Parent Login Modal Fallback */}
      <ParentLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSuccess={() => {
          setLoginModalOpen(false);
          checkStatus();
        }}
        tutorName={tutorName}
      />
    </>
  );
}
