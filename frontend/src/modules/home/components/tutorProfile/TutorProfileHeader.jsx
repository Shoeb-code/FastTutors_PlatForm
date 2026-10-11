import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Share2,
  Heart,
  ShoppingCart,
  Star,
  MapPin,
  BadgeCheck,
  Phone,
  CalendarDays,
  UserCheck,
  BookOpen,
  Globe,
  Briefcase,
  Check,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../../../../context/AuthContext.jsx";
import ShareModal from "../../../../shared/components/ShareModal.jsx";
import ParentLoginModal from "../../../../shared/components/ParentLoginModal.jsx";
import { isTutorSaved, addTutorToCart, removeTutorFromCart } from "../../../../shared/utils/cartManager.js";

export default function TutorProfileHeader({ tutor = {} }) {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const [shareOpen, setShareOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const tutorId = tutor?._id || tutor?.id;
  const tutorName = tutor?.userId?.name || tutor?.name || "Tutor";

  useEffect(() => {
    if (tutorId) {
      setSaved(isTutorSaved(tutorId));
    }
  }, [tutorId]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${tutorName} - FastTutors`,
        text: `Check out ${tutorName}'s verified tutor profile on FastTutors`,
        url: window.location.href,
      }).catch(() => {
        setShareOpen(true);
      });
    } else {
      setShareOpen(true);
    }
  };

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

  const handleLoginSuccess = async (parentUser) => {
    await addTutorToCart(tutor, true);
    setSaved(true);
    toast.success(`🎉 ${tutorName} has been added to your shortlisted cart!`);
  };

  // Parse languages safely (handles array or string formats)
  const languageList = Array.isArray(tutor?.languages)
    ? tutor.languages
    : typeof tutor?.languages === "string"
    ? tutor.languages.split(",").map((l) => l.trim())
    : [];

  const locationString = [tutor?.location?.city, tutor?.location?.state]
    .filter(Boolean)
    .join(", ");

  return (
    <>
      <ShareModal
        isOpen={shareOpen}
        onClose={() => setShareOpen(false)}
        tutorName={tutorName}
        profileUrl={window.location.href}
      />

      <ParentLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSuccess={handleLoginSuccess}
        tutorName={tutorName}
      />

      <motion.section
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm"
      >
        {/* --- TOP ACTION BAR --- */}
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4 sm:px-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="flex items-center gap-3">
            {/* Share Profile Button */}
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-4 py-2 text-sm font-bold text-slate-700 transition hover:bg-slate-50 hover:text-indigo-600 hover:border-indigo-200"
            >
              <Share2 size={18} />
              <span className="hidden sm:inline">Share</span>
            </button>

            {/* Add to Cart / Save Button */}
            <button
              type="button"
              onClick={handleAddToCart}
              className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition shadow-xs ${
                saved
                  ? "border border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                  : "border border-slate-900 bg-slate-900 text-white hover:bg-indigo-600 hover:border-indigo-600"
              }`}
            >
              {saved ? (
                <>
                  <Check size={18} className="text-emerald-600 stroke-[3]" />
                  <span>In Cart</span>
                </>
              ) : (
                <>
                  <ShoppingCart size={18} />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>
        </div>

      {/* --- MAIN HEADER BODY --- */}
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
        
        {/* LEFT/CENTER CONTENT SECTION */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start lg:col-span-8">
          
          {/* Avatar Image */}
          <div className="relative mx-auto shrink-0 sm:mx-0">
            <img
              src={
                tutor?.profilePhoto ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  tutor?.userId?.name || "Tutor"
                )}&background=4f46e5&color=fff&size=200`
              }
              alt={tutor?.userId?.name || "Tutor"}
              className="h-40 w-40 rounded-3xl object-cover shadow-md sm:h-48 sm:w-48 lg:h-56 lg:w-56"
            />
            {tutor?.isAvailable && (
              <span className="absolute bottom-2 right-2 flex items-center gap-1.5 rounded-full border-2 border-white bg-emerald-500 px-3 py-1 text-xs font-bold text-white shadow-sm">
                <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                Available
              </span>
            )}
          </div>

          {/* Core Info */}
          <div className="flex-1 space-y-4 text-center sm:text-left">
            {/* Name & Verification */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
              <h1 className="text-[28px] sm:text-[34px] lg:text-[40px] font-bold tracking-[-0.025em] text-slate-900 leading-tight">
                {tutor?.userId?.name || "Tutor Profile"}
              </h1>

              {tutor?.isVerified && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[12px] font-medium text-blue-700">
                  <BadgeCheck size={16} className="text-blue-600" />
                  Verified
                </span>
              )}
            </div>

            {/* Headline */}
            {tutor?.headline && (
              <p className="text-[16px] sm:text-[18px] font-normal leading-[1.6] text-slate-700">
                {tutor.headline}
              </p>
            )}

            {/* Location & Reviews */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-[14px] font-medium text-slate-600 sm:justify-start">
              {locationString && (
                <div className="flex items-center gap-1.5">
                  <MapPin size={16} className="text-indigo-600" />
                  <span>{locationString}</span>
                </div>
              )}

              <div className="flex items-center gap-1.5">
                <Star size={16} className="fill-amber-400 text-amber-400" />
                <span className="font-bold text-slate-900">
                  {Number(tutor?.averageRating || 0).toFixed(1)}
                </span>
                <span className="text-slate-500">
                  ({tutor?.totalReviews || 0} reviews)
                </span>
              </div>
            </div>

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-2 gap-2.5 pt-1 sm:flex sm:flex-wrap">
              {tutor?.totalStudents !== undefined && (
                <div className="flex items-center justify-center gap-2 rounded-xl bg-slate-100/80 px-3.5 py-2 text-[13px] sm:text-[14px] font-medium text-slate-800">
                  <UserCheck size={16} className="text-indigo-600" />
                  {tutor.totalStudents} Students
                </div>
              )}

              {tutor?.totalClasses !== undefined && (
                <div className="flex items-center justify-center gap-2 rounded-xl bg-slate-100/80 px-3.5 py-2 text-[13px] sm:text-[14px] font-medium text-slate-800">
                  <BookOpen size={16} className="text-indigo-600" />
                  {tutor.totalClasses} Classes
                </div>
              )}

              {tutor?.experience !== undefined && (
                <div className="flex items-center justify-center gap-2 rounded-xl bg-slate-100/80 px-3.5 py-2 text-[13px] sm:text-[14px] font-medium text-slate-800">
                  <Briefcase size={16} className="text-indigo-600" />
                  {tutor.experience}+ Yrs Exp.
                </div>
              )}

              {languageList.length > 0 && (
                <div className="flex items-center justify-center gap-2 rounded-xl bg-slate-100/80 px-3.5 py-2 text-[13px] sm:text-[14px] font-medium text-slate-800">
                  <Globe size={16} className="text-indigo-600" />
                  {languageList.length} Languages
                </div>
              )}
            </div>

            {/* Subjects */}
            {tutor?.subjects?.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2 pt-1 sm:justify-start">
                {tutor.subjects.slice(0, 5).map((subject) => (
                  <span
                    key={subject}
                    className="rounded-xl border border-indigo-100 bg-indigo-50/70 px-3.5 py-1.5 text-xs font-bold text-indigo-900 sm:text-sm"
                  >
                    {subject}
                  </span>
                ))}
                {tutor.subjects.length > 5 && (
                  <span className="rounded-xl border border-slate-200 bg-slate-100 px-3.5 py-1.5 text-xs font-bold text-slate-700 sm:text-sm">
                    +{tutor.subjects.length - 5} More
                  </span>
                )}
              </div>
            )}

            {/* Teaching Modes & Free Demo Badge */}
            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              {tutor?.teachingModes?.map((mode) => (
                <span
                  key={mode}
                  className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 sm:text-sm"
                >
                  {mode}
                </span>
              ))}

              {tutor?.pricing?.freeDemoClass && (
                <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 sm:text-sm">
                  🎁 Free Demo Offered
                </span>
              )}
            </div>
          </div>
        </div>

        {/* --- RIGHT SIDE PRICING & ACTION CARD --- */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-slate-50/70 p-6 lg:col-span-4">
          <div>
            {/* Price Header */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Starting Rate
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="text-4xl font-black tracking-tight text-slate-900">
                  ₹{tutor?.pricing?.hourlyRate || 0}
                </span>
                <span className="text-base font-bold text-slate-500">/ hour</span>
              </div>

              {tutor?.pricing?.monthlyRate > 0 && (
                <div className="mt-4 rounded-2xl border border-slate-200/60 bg-white p-4">
                  <div className="flex items-center justify-between text-sm sm:text-base">
                    <span className="font-semibold text-slate-600">Monthly Plan</span>
                    <span className="font-black text-slate-900">
                      ₹{tutor.pricing.monthlyRate}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Free Demo Promo */}
            {tutor?.pricing?.freeDemoClass && (
              <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50/80 p-3.5 text-center">
                <span className="text-sm font-bold text-emerald-900">
                  🎉 Free 30-min trial session included
                </span>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-6 space-y-3">
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-slate-900 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-indigo-600"
            >
              <Phone size={18} />
              Contact Tutor
            </motion.button>

            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="flex w-full items-center justify-center gap-2.5 rounded-2xl border border-slate-300 bg-white py-3.5 text-base font-bold text-slate-800 transition hover:bg-slate-100"
            >
              <CalendarDays size={18} />
              Book Free Demo
            </motion.button>
          </div>

          {/* Response & Status Info */}
          <div className="mt-6 border-t border-slate-200/60 pt-4 text-xs font-semibold text-slate-600 sm:text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Response Time</span>
              <span className="font-bold text-slate-800">Within 1 hour</span>
            </div>
          </div>
        </div>

      </div>
      </motion.section>
    </>
  );
}