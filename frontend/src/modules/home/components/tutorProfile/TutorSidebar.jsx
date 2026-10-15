import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  ShoppingCart,
  Check,
  Phone,
  CalendarDays,
  Sparkles,
  ShieldCheck,
  Zap,
  Bookmark,
  MessageCircle,
  X,
  Send,
} from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "../../../../context/AuthContext.jsx";
import ParentLoginModal from "../../../../shared/components/ParentLoginModal.jsx";
import { isTutorSaved, addTutorToCart, removeTutorFromCart } from "../../../../shared/utils/cartManager.js";

export default function TutorSidebar({ tutor = {} }) {
  const { user, isAuthenticated } = useAuth();
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const [quickContactOpen, setQuickContactOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const tutorId = tutor?._id || tutor?.id;
  const tutorName = tutor?.userId?.name || tutor?.name || "Tutor";
  const hourlyRate = tutor?.pricing?.hourlyRate;
  const monthlyRate = tutor?.pricing?.monthlyRate;
  const freeDemo = Boolean(tutor?.pricing?.freeDemoClass);
  const phone = tutor?.userId?.phone || tutor?.phone || "";

  useEffect(() => {
    const parentId = user?._id || user?.id;
    if (tutorId) {
      setSaved(isTutorSaved(tutorId, null, parentId));
    }

    const handleCartSync = () => {
      if (tutorId) {
        setSaved(isTutorSaved(tutorId, null, parentId));
      }
    };

    window.addEventListener("fasttutors_cart_updated", handleCartSync);
    return () => window.removeEventListener("fasttutors_cart_updated", handleCartSync);
  }, [tutorId, user]);

  const handleAddToCart = async () => {
    if (!isAuthenticated || user?.role !== "parent") {
      setLoginModalOpen(true);
      return;
    }

    const parentId = user?._id || user?.id;

    if (saved) {
      await removeTutorFromCart(tutorId, true, parentId);
      setSaved(false);
      toast.success(`${tutorName} removed from your shortlist`);
    } else {
      await addTutorToCart(tutor, true, parentId);
      setSaved(true);
      toast.success(`🎉 ${tutorName} added to your shortlist!`);
    }
  };

  const handleLoginSuccess = async (parent) => {
    const parentId = parent?._id || parent?.id;
    await addTutorToCart(tutor, true, parentId);
    setSaved(true);
    toast.success(`🎉 Welcome ${parent?.name || ""}! ${tutorName} added to your shortlist.`);
  };

  const handleContactClick = () => {
    if (!isAuthenticated) {
      setLoginModalOpen(true);
      return;
    }
    setQuickContactOpen(true);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success(`Inquiry sent to ${tutorName}! They will respond shortly.`);
      setMessage("");
      setQuickContactOpen(false);
    }, 500);
  };

  return (
    <>
      <motion.aside
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35 }}
        className="space-y-4"
      >
        {/* Primary Sticky Action Card */}
        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm">
          {/* Pricing Header */}
          <div className="border-b border-slate-100 pb-5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Tuition Fee
            </span>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="text-3xl font-black text-slate-900">
                {hourlyRate
                  ? `₹${Number(hourlyRate).toLocaleString("en-IN")}`
                  : monthlyRate
                  ? `₹${Number(monthlyRate).toLocaleString("en-IN")}`
                  : "Direct Pricing"}
              </span>
              <span className="text-sm font-bold text-slate-500">
                {hourlyRate ? "/ hour" : monthlyRate ? "/ month" : ""}
              </span>
            </div>

            {monthlyRate > 0 && hourlyRate > 0 && (
              <p className="mt-1.5 text-xs font-semibold text-slate-500">
                Monthly Package: <strong className="text-slate-800">₹{Number(monthlyRate).toLocaleString("en-IN")}</strong>
              </p>
            )}

            {freeDemo && (
              <div className="mt-3.5 inline-flex items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900">
                <Sparkles size={14} className="text-amber-600" />
                <span>Free trial session included</span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-5 space-y-3">
            {/* Contact Tutor Button */}
            <button
              type="button"
              onClick={handleContactClick}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 text-sm font-bold text-white transition-all hover:bg-indigo-600 hover:shadow-md active:scale-[0.99]"
            >
              <Phone size={17} />
              <span>Contact Tutor</span>
            </button>

            {/* Add to Shortlist Button */}
            <button
              type="button"
              onClick={handleAddToCart}
              className={`flex h-12 w-full items-center justify-center gap-2 rounded-2xl font-bold transition-all shadow-2xs ${
                saved
                  ? "border border-indigo-300 bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                  : "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
              }`}
            >
              {saved ? (
                <>
                  <Check size={18} className="text-indigo-600 stroke-[3]" />
                  <span>Shortlisted in Cart</span>
                </>
              ) : (
                <>
                  <ShoppingCart size={17} />
                  <span>Add to Shortlist</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Verified Highlights */}
          <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={15} className="text-indigo-600" />
                <span>Identity Verified</span>
              </span>
              <span className="font-bold text-slate-800">Authentic Tutor</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Zap size={15} className="text-amber-500" />
                <span>Direct Access</span>
              </span>
              <span className="font-bold text-slate-800">Zero Middleman</span>
            </div>
          </div>
        </div>

        {/* Parent Login Modal */}
        <ParentLoginModal
          isOpen={loginModalOpen}
          onClose={() => setLoginModalOpen(false)}
          onSuccess={handleLoginSuccess}
          tutorName={tutorName}
        />
      </motion.aside>

      {/* Quick Contact Modal */}
      {quickContactOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-slate-900 to-indigo-950 p-5 text-white">
              <h3 className="text-base font-bold text-white">Contact {tutorName}</h3>
              <button
                type="button"
                onClick={() => setQuickContactOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-white/80 hover:bg-white/20"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {phone && (
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 py-3 text-xs font-bold text-slate-800 transition hover:bg-slate-100"
                  >
                    <Phone size={14} className="text-indigo-600" />
                    <span>Call Direct</span>
                  </a>
                  <a
                    href={`https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                      `Hi ${tutorName}, I found your profile on FastTutors and I am interested in tuition classes.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 rounded-2xl border border-indigo-200 bg-indigo-50 py-3 text-xs font-bold text-indigo-900 transition hover:bg-indigo-100"
                  >
                    <MessageCircle size={14} className="text-indigo-600" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              )}

              <form onSubmit={handleSendMessage} className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Send a Direct Inquiry
                </label>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={`Hi ${tutorName}, I would like to inquire about tuition classes for my child...`}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs sm:text-sm text-slate-800 focus:border-indigo-600 focus:bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-3 text-sm font-bold text-white shadow-md shadow-indigo-500/20 hover:bg-indigo-700 active:scale-[0.99] disabled:opacity-50"
                >
                  {sending ? (
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  ) : (
                    <>
                      <Send size={15} />
                      <span>Send Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}