import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Share2,
  Bookmark,
  ShoppingCart,
  MapPin,
  BadgeCheck,
  Phone,
  UserCheck,
  BookOpen,
  Globe,
  Briefcase,
  Check,
  Sparkles,
  ShieldCheck,
  Laptop,
  Layers,
  Award,
  X,
  Send,
  MessageCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import { useAuth } from "../../../../context/AuthContext.jsx";
import ShareModal from "../../../../shared/components/ShareModal.jsx";
import ParentLoginModal from "../../../../shared/components/ParentLoginModal.jsx";
import { isTutorSaved, addTutorToCart, removeTutorFromCart } from "../../../../shared/utils/cartManager.js";
import UnlockTutorContactModal from "../../../parent/components/UnlockTutorContactModal.jsx";

// Modal for Direct Tutor Contact & Inquiry
function ContactModal({ isOpen, onClose, tutor, tutorName }) {
  const [inquiryType, setInquiryType] = useState("classes");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const phone = tutor?.userId?.phone || tutor?.phone || "";

  const handleSend = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success(`Inquiry sent to ${tutorName}! You will be contacted shortly.`);
      setMessage("");
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-slate-900 to-indigo-950 px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <img
              src={
                tutor?.profilePhoto ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  tutorName
                )}&background=4f46e5&color=fff&size=100`
              }
              alt={tutorName}
              className="h-12 w-12 rounded-2xl object-cover ring-2 ring-white/30"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="text-lg font-bold text-white">{tutorName}</h3>
                {tutor?.isVerified && (
                  <BadgeCheck size={16} className="text-sky-400" />
                )}
              </div>
              <p className="text-xs text-indigo-200">
                {tutor?.headline || "Tutor Profile"}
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

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Direct Phone / WhatsApp if available in database */}
          {phone && (
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Direct Contact
              </span>
              <div className="mt-2.5 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 py-3 text-sm font-bold text-slate-800 transition hover:bg-slate-100 hover:border-slate-300"
                >
                  <Phone size={16} className="text-indigo-600" />
                  <span>Call Tutor</span>
                </a>
                <a
                  href={`https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                    `Hi ${tutorName}, I found your profile on FastTutors and I am interested in tuition classes.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-indigo-200 bg-indigo-50 py-3 text-sm font-bold text-indigo-900 transition hover:bg-indigo-100"
                >
                  <MessageCircle size={16} className="text-indigo-600" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          )}

          {/* Quick Message Form */}
          <form onSubmit={handleSend} className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Inquiry Topic
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {[
                  { id: "classes", label: "Tuition Classes" },
                  { id: "demo", label: "Schedule Demo" },
                  { id: "timing", label: "Timings & Batches" },
                  { id: "fee", label: "Fee Discussion" },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setInquiryType(item.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                      inquiryType === item.id
                        ? "bg-slate-900 text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Message to {tutorName}
              </label>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Hi ${tutorName}, I am interested in tuition classes. Please share your availability.`}
                className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm text-slate-800 transition focus:border-indigo-600 focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-500/20 transition hover:bg-indigo-700 active:scale-[0.99] disabled:opacity-50"
            >
              {submitting ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
              ) : (
                <>
                  <Send size={16} />
                  <span>Send Inquiry</span>
                </>
              )}
            </button>
          </form>

          {/* Secure Note */}
          <div className="rounded-2xl bg-slate-50 p-3 text-center text-xs text-slate-500">
            🔒 FastTutors Verified: Your inquiry is sent directly to the tutor.
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function TutorProfileHeader({ tutor = {} }) {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [shareOpen, setShareOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [saved, setSaved] = useState(false);

  const tutorId = tutor?._id || tutor?.id;
  const tutorName = tutor?.userId?.name || tutor?.name || "Tutor Profile";
  const headline = tutor?.headline;
  const hourlyRate = tutor?.pricing?.hourlyRate;
  const monthlyRate = tutor?.pricing?.monthlyRate;
  const freeDemo = Boolean(tutor?.pricing?.freeDemoClass);
  const isVerified = Boolean(tutor?.isVerified);
  const isAvailable = Boolean(tutor?.isAvailable);
  const experience = tutor?.experience;
  const subjects = Array.isArray(tutor?.subjects) ? tutor.subjects : [];
  const teachingModes = Array.isArray(tutor?.teachingModes) ? tutor.teachingModes : [];
  const classes = Array.isArray(tutor?.classes) ? tutor.classes : [];
  const totalStudents = Number(tutor?.totalStudents || 0);
  const totalClasses = Number(tutor?.totalClasses || 0);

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

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: `${tutorName} - FastTutors`,
          text: `Check out ${tutorName}'s verified tutor profile on FastTutors`,
          url: window.location.href,
        })
        .catch(() => {
          setShareOpen(true);
        });
    } else {
      setShareOpen(true);
    }
  };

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
    setContactModalOpen(true);
  };

  // Parse languages safely from real tutor record
  const languageList = Array.isArray(tutor?.languages)
    ? tutor.languages.filter(Boolean)
    : typeof tutor?.languages === "string"
    ? tutor.languages.split(",").map((l) => l.trim()).filter(Boolean)
    : [];

  // Build proper, complete address including pincode
  const addressParts = [];
  if (Array.isArray(tutor?.location?.areas) && tutor.location.areas.length > 0) {
    const validAreas = tutor.location.areas.filter(Boolean).join(", ");
    if (validAreas) addressParts.push(validAreas);
  }
  if (tutor?.location?.city) addressParts.push(tutor.location.city);
  if (tutor?.location?.state) addressParts.push(tutor.location.state);
  if (tutor?.location?.country) addressParts.push(tutor.location.country);

  const baseAddress = addressParts.join(", ");
  const pincode =
    tutor?.location?.pincode ||
    (Array.isArray(tutor?.location?.pincodes) && tutor.location.pincodes.find(Boolean)) ||
    "";

  const fullAddress = baseAddress
    ? pincode
      ? `${baseAddress} - ${pincode}`
      : baseAddress
    : pincode
    ? `Pincode: ${pincode}`
    : "";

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

      <UnlockTutorContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        tutor={tutor}
      />

      <motion.section
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm"
      >
        {/* ================= COMPACT COVER BANNER (REDUCED HEIGHT) ================= */}
        <div className="relative h-24 sm:h-28 lg:h-32 w-full overflow-hidden bg-slate-950">
          {/* Cover Photo or Sleek Dark Gradient (No breadcrumb line) */}
          {tutor?.coverPhoto ? (
            <img
              src={tutor.coverPhoto}
              alt="Cover"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950">
              <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-indigo-500/15 blur-2xl" />
              <div className="absolute -right-16 -bottom-16 h-48 w-48 rounded-full bg-violet-500/15 blur-2xl" />
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:20px_20px] opacity-60" />
            </div>
          )}

          {/* Clean Top Action Bar */}
          <div className="relative z-10 flex h-full items-center justify-end px-4 sm:px-6 lg:px-8">
            {/* Right Action Pills */}
            <div className="flex items-center gap-2.5">
              {/* Share Button */}
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white backdrop-blur-md border border-white/20 transition-all hover:bg-white/20 hover:border-white/30"
              >
                <Share2 size={16} />
                <span className="hidden sm:inline">Share</span>
              </button>

              {/* Shortlist Button (NO GREEN) */}
              <button
                type="button"
                onClick={handleAddToCart}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all backdrop-blur-md ${
                  saved
                    ? "bg-indigo-600 text-white border border-indigo-400/50 shadow-md shadow-indigo-500/20"
                    : "bg-white/15 text-white border border-white/25 hover:bg-white/25 hover:border-white/35"
                }`}
              >
                {saved ? (
                  <>
                    <Check size={16} className="stroke-[3]" />
                    <span>Shortlisted</span>
                  </>
                ) : (
                  <>
                    <Bookmark size={16} />
                    <span className="hidden sm:inline">Shortlist</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* ================= MAIN PROFILE CONTENT ================= */}
        <div className="px-6 pb-8 pt-0 sm:px-8 sm:pb-10 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            
            {/* LEFT / CENTER DETAILS (8 cols) */}
            <div className="lg:col-span-8">
              
              {/* Avatar and Primary Identity */}
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end">
                {/* LARGER AVATAR (Increased Size, Solid Dark Status, NO BLINKING DOT, NO GREEN) */}
                <div className="relative -mt-14 sm:-mt-16 lg:-mt-20 shrink-0 mx-auto sm:mx-0">
                  <div className="relative inline-block">
                    <img
                      src={
                        tutor?.profilePhoto ||
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(
                          tutorName
                        )}&background=4f46e5&color=fff&size=300`
                      }
                      alt={tutorName}
                      className="h-48 w-48 sm:h-56 sm:w-56 lg:h-64 lg:w-64 rounded-3xl object-cover ring-4 ring-white shadow-2xl shadow-slate-900/15 border border-slate-100 bg-white"
                    />
                    
                    {/* Status Badge: Solid Dark Obsidian Pill, Zero Blinking, Zero Green */}
                    {isAvailable && (
                      <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-slate-950/90 px-3.5 py-1 text-[11px] font-semibold text-white shadow-md backdrop-blur-md border border-slate-700/60 flex items-center gap-1.5">
                        <Sparkles size={12} className="text-amber-400" />
                        <span>Available for Tuition</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Name, Badges, Headline, Address with Pincode */}
                <div className="flex-1 text-center sm:text-left pt-2 sm:pt-0">
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900">
                      {tutorName}
                    </h1>

                    {isVerified && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-blue-50/80 px-2.5 py-0.5 text-xs font-bold text-blue-700 shadow-2xs">
                        <BadgeCheck size={14} className="text-blue-600" />
                        Verified
                      </span>
                    )}

                    {experience > 0 && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-200/80 bg-amber-50/70 px-2.5 py-0.5 text-xs font-bold text-amber-900 shadow-2xs">
                        <Award size={13} className="text-amber-600" />
                        {experience}+ Yrs Exp
                      </span>
                    )}
                  </div>

                  {/* Headline */}
                  {headline && (
                    <p className="mt-2 text-base sm:text-lg font-medium text-slate-700 leading-relaxed">
                      {headline}
                    </p>
                  )}

                  {/* PROPER ADDRESS OF TUTOR WITH PINCODE */}
                  {fullAddress && (
                    <div className="mt-3 flex items-center justify-center sm:justify-start gap-2 text-xs sm:text-sm text-slate-700">
                      <MapPin size={16} className="text-indigo-600 shrink-0" />
                      <span className="font-semibold text-slate-800">{fullAddress}</span>
                    </div>
                  )}

                  {/* Spoken Languages & Dynamic Class Levels */}
                  <div className="mt-2.5 flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-slate-600">
                    {languageList.length > 0 && (
                      <div className="flex items-center gap-1.5">
                        <Globe size={15} className="text-indigo-600 shrink-0" />
                        <span>
                          Languages:{" "}
                          <strong className="font-semibold text-slate-800 capitalize">
                            {languageList.join(", ")}
                          </strong>
                        </span>
                      </div>
                    )}

                    {classes.length > 0 && (
                      <div className="flex items-center gap-1.5">
                        <BookOpen size={15} className="text-indigo-600 shrink-0" />
                        <span>
                          Classes:{" "}
                          <strong className="font-semibold text-slate-800">
                            Grade {classes.join(", ")}
                          </strong>
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* REAL DYNAMIC METRIC CARDS (NO FAKE / STATIC DATA) */}
              <div className="mt-6 flex flex-wrap gap-3">
                {experience > 0 && (
                  <div className="flex-1 min-w-[140px] rounded-2xl border border-slate-200/70 bg-slate-50/80 p-3.5 transition-all hover:bg-white hover:border-slate-300 hover:shadow-xs">
                    <div className="flex items-center gap-1.5 text-indigo-600">
                      <Briefcase size={16} />
                      <span className="text-xs font-semibold text-slate-500">Teaching Exp</span>
                    </div>
                    <p className="mt-1 text-lg font-extrabold text-slate-900">
                      {experience}+ Years
                    </p>
                  </div>
                )}

                {totalStudents > 0 && (
                  <div className="flex-1 min-w-[140px] rounded-2xl border border-slate-200/70 bg-slate-50/80 p-3.5 transition-all hover:bg-white hover:border-slate-300 hover:shadow-xs">
                    <div className="flex items-center gap-1.5 text-indigo-600">
                      <UserCheck size={16} />
                      <span className="text-xs font-semibold text-slate-500">Students Taught</span>
                    </div>
                    <p className="mt-1 text-lg font-extrabold text-slate-900">
                      {totalStudents} Students
                    </p>
                  </div>
                )}

                {totalClasses > 0 && (
                  <div className="flex-1 min-w-[140px] rounded-2xl border border-slate-200/70 bg-slate-50/80 p-3.5 transition-all hover:bg-white hover:border-slate-300 hover:shadow-xs">
                    <div className="flex items-center gap-1.5 text-indigo-600">
                      <BookOpen size={16} />
                      <span className="text-xs font-semibold text-slate-500">Classes Completed</span>
                    </div>
                    <p className="mt-1 text-lg font-extrabold text-slate-900">
                      {totalClasses} Classes
                    </p>
                  </div>
                )}
              </div>

              {/* Subject Specialties (Real Database Subjects) */}
              {subjects.length > 0 && (
                <div className="mt-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Subject Specialties
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {subjects.map((subj) => (
                      <span
                        key={subj}
                        className="rounded-xl border border-indigo-150 bg-indigo-50/70 px-3.5 py-1.5 text-xs sm:text-sm font-bold text-indigo-950 shadow-2xs hover:bg-indigo-100/70 transition-colors"
                      >
                        {subj}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Teaching Modes (Real Database Modes, ZERO GREEN) */}
              {teachingModes.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {teachingModes.map((mode) => {
                    const mLower = mode.toLowerCase();
                    const isOnline = mLower.includes("online");
                    const isOffline = mLower.includes("offline");

                    return (
                      <span
                        key={mode}
                        className={`rounded-xl px-3 py-1.5 text-xs font-bold capitalize flex items-center gap-1.5 ${
                          isOnline
                            ? "border border-sky-200 bg-sky-50 text-sky-800"
                            : isOffline
                            ? "border border-violet-200 bg-violet-50 text-violet-800"
                            : "border border-indigo-200 bg-indigo-50 text-indigo-800"
                        }`}
                      >
                        {isOnline ? (
                          <Laptop size={14} />
                        ) : isOffline ? (
                          <MapPin size={14} />
                        ) : (
                          <Layers size={14} />
                        )}
                        <span>{mode} Mode</span>
                      </span>
                    );
                  })}

                  {/* Free Demo (Only if true in tutor record, NO GREEN) */}
                  {freeDemo && (
                    <span className="rounded-xl border border-amber-200/90 bg-amber-50/80 px-3 py-1.5 text-xs font-bold text-amber-900 flex items-center gap-1.5">
                      <Sparkles size={14} className="text-amber-600" />
                      <span>Free Trial Session Offered</span>
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* RIGHT SIDE: TUITION ACTION CARD (4 cols) */}
            <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-gradient-to-b from-slate-50/90 via-white to-slate-50/70 p-6 sm:p-7 shadow-xs lg:col-span-4">
              <div>
                {/* Tuition Fee */}
                <div className="flex items-center justify-between pb-3.5 border-b border-slate-100">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Tuition Fee
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/5 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                    Direct Tutor Pricing
                  </span>
                </div>

                <div className="mt-4 flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900">
                    ₹{hourlyRate ? Number(hourlyRate).toLocaleString("en-IN") : "0"}
                  </span>
                  <span className="text-sm font-bold text-slate-500">/ hour</span>
                </div>

                {/* Monthly Plan if available in database */}
                {monthlyRate > 0 && (
                  <div className="mt-4 rounded-2xl border border-slate-200/70 bg-white p-3.5 shadow-2xs">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-semibold text-slate-600">Monthly Plan</span>
                      <span className="font-black text-slate-900">
                        ₹{Number(monthlyRate).toLocaleString("en-IN")} / mo
                      </span>
                    </div>
                  </div>
                )}

                {/* Free Demo if available in database (NO GREEN) */}
                {freeDemo && (
                  <div className="mt-3.5 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-3 text-center">
                    <p className="text-xs font-bold text-amber-900 flex items-center justify-center gap-1.5">
                      <Sparkles size={14} className="text-amber-600" />
                      <span>Complimentary demo session included</span>
                    </p>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="mt-6 space-y-3">
                {/* Primary: Contact Tutor */}
                <button
                  type="button"
                  onClick={handleContactClick}
                  className="flex w-full items-center justify-center gap-2.5 rounded-2xl bg-slate-900 py-3.5 text-sm sm:text-base font-bold text-white shadow-md shadow-slate-900/10 transition-all hover:bg-indigo-600 hover:shadow-lg hover:shadow-indigo-500/20 active:scale-[0.99]"
                >
                  <Phone size={18} />
                  <span>Contact Tutor</span>
                </button>

                {/* Secondary: Shortlist / Add to Cart (NO GREEN) */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`flex w-full items-center justify-center gap-2.5 rounded-2xl border py-3 text-sm sm:text-base font-bold transition-all shadow-2xs ${
                    saved
                      ? "border-indigo-300 bg-indigo-50 text-indigo-700 hover:bg-indigo-100"
                      : "border-slate-300 bg-white text-slate-800 hover:bg-slate-50"
                  }`}
                >
                  {saved ? (
                    <>
                      <Check size={18} className="text-indigo-600 stroke-[3]" />
                      <span>Shortlisted in Cart</span>
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={18} />
                      <span>Add to Shortlist</span>
                    </>
                  )}
                </button>
              </div>

              {/* Verified Identity Badge */}
              <div className="mt-6 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-indigo-600" />
                    <span>FastTutors Verified</span>
                  </span>
                  <span className="font-bold text-slate-800">Direct Connect</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </motion.section>
    </>
  );
}