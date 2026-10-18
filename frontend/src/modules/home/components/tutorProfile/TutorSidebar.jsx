import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Clock,
  ShoppingCart,
  Check,
  Phone,
  Sparkles,
  ShieldCheck,
  Zap,
} from "lucide-react";
import toast from "react-hot-toast";

import { useAuth } from "../../../../context/AuthContext.jsx";
import ParentLoginModal from "../../../../shared/components/ParentLoginModal.jsx";
import UnlockTutorContactModal from "../../../parent/components/UnlockTutorContactModal.jsx";
import { isTutorSaved, addTutorToCart, removeTutorFromCart } from "../../../../shared/utils/cartManager.js";

export default function TutorSidebar({ tutor = {} }) {
  const { user, isAuthenticated } = useAuth();
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [unlockModalOpen, setUnlockModalOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const tutorId = tutor?._id || tutor?.id;
  const tutorName = tutor?.userId?.name || tutor?.name || "Tutor";
  const hourlyRate = tutor?.pricing?.hourlyRate;
  const monthlyRate = tutor?.pricing?.monthlyRate;
  const freeDemo = Boolean(tutor?.pricing?.freeDemoClass);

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
    setUnlockModalOpen(true);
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

        {/* Secure Unlock Tutor Contact Modal */}
        <UnlockTutorContactModal
          isOpen={unlockModalOpen}
          onClose={() => setUnlockModalOpen(false)}
          tutor={tutor}
        />
      </motion.aside>
    </>
  );
}