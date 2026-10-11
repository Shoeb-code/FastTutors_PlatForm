import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Clock3,
  ShoppingCart,
  Check,
  Phone,
  CalendarDays,
  Sparkles,
  ShieldCheck,
  Zap,
} from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "../../../../context/AuthContext.jsx";
import ParentLoginModal from "../../../../shared/components/ParentLoginModal.jsx";
import { isTutorSaved, addTutorToCart, removeTutorFromCart } from "../../../../shared/utils/cartManager.js";

export default function TutorSidebar({ tutor }) {
  const { isAuthenticated } = useAuth();
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const tutorId = tutor?._id || tutor?.id;
  const tutorName = tutor?.userId?.name || tutor?.name || "Tutor";
  const hourlyRate = tutor?.pricing?.hourlyRate;
  const monthlyRate = tutor?.pricing?.monthlyRate;
  const freeDemo = tutor?.pricing?.freeDemoClass;

  useEffect(() => {
    if (tutorId) {
      setSaved(isTutorSaved(tutorId));
    }
  }, [tutorId]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      setLoginModalOpen(true);
      return;
    }

    if (saved) {
      await removeTutorFromCart(tutorId, true);
      setSaved(false);
      toast.success(`${tutorName} removed from your cart`);
    } else {
      await addTutorToCart(tutor, true);
      setSaved(true);
      toast.success(`🎉 ${tutorName} added to your shortlisted cart!`);
    }
  };

  const handleLoginSuccess = async () => {
    await addTutorToCart(tutor, true);
    setSaved(true);
    toast.success(`🎉 ${tutorName} has been added to your shortlisted cart!`);
  };

  return (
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
              {hourlyRate ? `₹${Number(hourlyRate).toLocaleString("en-IN")}` : monthlyRate ? `₹${Number(monthlyRate).toLocaleString("en-IN")}` : "Flexible"}
            </span>
            <span className="text-sm font-medium text-slate-500">
              {hourlyRate ? "/ hour" : monthlyRate ? "/ month" : ""}
            </span>
          </div>

          {freeDemo && (
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">
              <Sparkles size={14} className="text-emerald-600" />
              <span>Free 30-min trial session included</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-5 space-y-3">
          {/* Add to Cart Button */}
          <button
            type="button"
            onClick={handleAddToCart}
            className={`flex h-12 w-full items-center justify-center gap-2 rounded-2xl font-bold transition shadow-xs ${
              saved
                ? "border border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                : "bg-indigo-600 text-white hover:bg-indigo-700 hover:shadow-md"
            }`}
          >
            {saved ? (
              <>
                <Check size={18} className="stroke-[3]" />
                <span>Shortlisted in Cart</span>
              </>
            ) : (
              <>
                <ShoppingCart size={18} />
                <span>Add to Cart</span>
              </>
            )}
          </button>

          {/* Book Free Demo Button */}
          <button
            type="button"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white text-sm font-bold text-slate-800 transition hover:bg-slate-50"
          >
            <CalendarDays size={17} />
            <span>Book Free Demo</span>
          </button>

          {/* Contact Tutor Button */}
          <button
            type="button"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-slate-900 text-sm font-bold text-white transition hover:bg-slate-800"
          >
            <Phone size={17} />
            <span>Contact Tutor</span>
          </button>
        </div>

        {/* Quick Highlights */}
        <div className="mt-6 space-y-2.5 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Clock3 size={14} className="text-slate-400" />
              <span>Response Time</span>
            </span>
            <span className="font-bold text-slate-800">Within 1 Hour</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-emerald-500" />
              <span>Background Verified</span>
            </span>
            <span className="font-bold text-emerald-700">100% Secure</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Zap size={14} className="text-amber-500" />
              <span>Direct Connect</span>
            </span>
            <span className="font-bold text-slate-800">Instant Access</span>
          </div>
        </div>

      </div>

      {/* Parent Login Modal if needed */}
      <ParentLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSuccess={handleLoginSuccess}
        tutorName={tutorName}
      />
    </motion.aside>
  );
}