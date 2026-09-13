// src/modules/home/pages/TuitionDetailsPage.jsx

import { useEffect, useState } from "react";

import { useParams,useNavigate ,useLocation } from "react-router-dom";
import { motion,} from "framer-motion";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Coins,
  GraduationCap,
  IndianRupee,
  MapPin,
  Phone,
  UserRound,
  ShieldCheck,
  Lock,
  Building2,
  BookOpen,
  Sparkles,
  ChevronRight,
  CheckCircle2,
 
  Share2,
} from "lucide-react";

import { toast } from "react-hot-toast";
import { getTuitionById, unlockContact } from "../service/tuitionApi.js";
import { useAuth } from "../../../context/AuthContext";

const TuitionDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();

  const [tuition, setTuition] = useState(null);
  const [loading, setLoading] = useState(true);
  const [unlocking, setUnlocking] = useState(false);
  const [contactUnlocked, setContactUnlocked] = useState(false);

  const fetchTuition = async () => {
    try {
      const res = await getTuitionById(id);
      setTuition({ ...res.data.tuition, parent: res.data.parent });
      setContactUnlocked(res.data.contactUnlocked);
    } catch (error) {
      console.log(error)
      toast.error("Unable to load tuition details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTuition();
  }, [id]);

  const handleApply = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in to continue.");
      navigate("/login", { state: { redirectTo: location.pathname } });
      return;
    }

    if (user?.role !== "tutor") {
      toast.error("Only registered tutors can unlock contact details.");
      return;
    }

    setUnlocking(true);
    try {
      const res = await unlockContact(id);
      toast.success(res.message || "Contact details unlocked successfully!");
      setContactUnlocked(true);
      setTuition((prev) => ({ ...prev, parent: res.data.parent }));
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to unlock contact details.");
    } finally {
      setUnlocking(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: tuition?.subject || "Tuition Opportunity",
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard!");
    }
  };

  if (loading) {
    return <LoadingState />;
  }

  if (!tuition) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50/60 px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-xl shadow-slate-200/50"
        >
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <BookOpen size={28} />
          </div>
          <h2 className="mt-5 text-xl font-bold text-slate-900">Listing Unavailable</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            This requirement listing may have been filled, paused, or removed by the parent.
          </p>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mt-6 w-full rounded-2xl bg-slate-900 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-slate-800 active:scale-95"
          >
            Return to Tuition Feed
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 pb-28 lg:pb-16">
      {/* STICKY GLASS NAVIGATION BAR */}
      <nav className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-xs transition hover:border-slate-300 hover:bg-slate-50 active:scale-95"
          >
            <ArrowLeft size={16} />
            <span>Back</span>
          </button>

          <span className="text-base font-bold text-slate-900">Tuition Requirement</span>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2 text-slate-600 shadow-xs transition hover:bg-slate-50 sm:px-3 sm:py-2 active:scale-95"
          >
            <Share2 size={16} />
            <span className="hidden text-sm font-semibold sm:inline">Share</span>
          </button>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-start">
          
          {/* LEFT MAIN CONTENT */}
          <div className="space-y-6">
            
            {/* HERO OVERVIEW HEADER */}
            <motion.section 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm"
            >
              <div className="absolute right-0 top-0 -mr-16 -mt-16 h-48 w-48 rounded-full bg-indigo-500/5 blur-3xl pointer-events-none" />

              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-bold text-indigo-700">
                  <Sparkles size={13} />
                  Class {tuition.studentClass}
                </span>
                <span className="rounded-full border border-slate-200/80 bg-slate-100 px-3.5 py-1 text-xs font-bold text-slate-700 capitalize">
                  {tuition.preferredTutorGender || "Any"} Tutor
                </span>
                <span className="rounded-full border border-slate-200/80 bg-slate-100 px-3.5 py-1 text-xs font-bold text-slate-700">
                  {tuition.classesPerWeek || "N/A"} Days / Week
                </span>
              </div>

              <div className="mt-5">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 capitalize leading-tight">
                  {tuition.subject}
                </h1>
                
                <div className="mt-3.5 flex flex-wrap items-center gap-y-2 gap-x-6 text-sm font-medium text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={16} className="text-indigo-600 shrink-0" />
                    {[tuition?.address?.city, tuition?.address?.state].filter(Boolean).join(", ") || "Location Unspecified"}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={16} className="text-indigo-600 shrink-0" />
                    Posted {new Date(tuition.createdAt).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                </div>
              </div>

              {/* UNLOCK CONTACT BANNER */}
              <div className="mt-6 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                      contactUnlocked 
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-600' 
                        : 'border-slate-200 bg-white text-slate-400'
                    }`}>
                      {contactUnlocked ? <Phone size={22} /> : <Lock size={20} />}
                    </div>

                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Parent Contact Info
                      </p>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 mt-0.5 tracking-wide">
                        {contactUnlocked ? tuition?.parent?.phone || "Number Available" : "+91 ••••• •••91"}
                      </h3>
                    </div>
                  </div>

                  <span className={`inline-flex items-center gap-1.5 self-start sm:self-center rounded-full px-3 py-1 text-xs font-bold border ${
                    contactUnlocked 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}>
                    <span className={`h-2 w-2 rounded-full ${contactUnlocked ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    {contactUnlocked ? "Contact Unlocked" : "Contact Protected"}
                  </span>
                </div>
              </div>
            </motion.section>

            {/* TUITION SPECIFICATIONS GRID */}
            <motion.section 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm space-y-5"
            >
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 border-b border-slate-100 pb-4 flex items-center gap-2">
                <BookOpen size={20} className="text-indigo-600" />
                Tuition Overview & Budget
              </h2>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                <MetricCell icon={GraduationCap} label="Subject Needed" value={tuition.subject} />
                <MetricCell icon={ShieldCheck} label="Grade / Standard" value={`Class ${tuition.studentClass}`} />
                <MetricCell icon={UserRound} label="Preferred Gender" value={tuition.preferredTutorGender} capitalize />
                <MetricCell icon={Clock3} label="Weekly Frequency" value={`${tuition.classesPerWeek || "N/A"} Sessions / Wk`} />
                <MetricCell icon={IndianRupee} label="Estimated Monthly Fee" value={`₹ ${tuition.fee?.toLocaleString("en-IN") || 0}`} isHighlight />
                <MetricCell icon={Building2} label="Teaching Mode" value={tuition.teachingMode} />
              </div>
            </motion.section>

            {/* DESCRIPTION SECTION */}
            <motion.section 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm space-y-4"
            >
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 border-b border-slate-100 pb-4">
                Requirement Details
              </h2>
              <p className="text-sm sm:text-base font-normal text-slate-600 leading-relaxed whitespace-pre-line">
                {tuition.description || "No additional specific parameters or instructions were provided by the parent for this tuition listing."}
              </p>
            </motion.section>

            {/* LOCATION DETAILS SECTION */}
            <motion.section 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm space-y-4"
            >
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 border-b border-slate-100 pb-4">
                Location Details
              </h2>
              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                <LocationCard label="City / District" value={tuition?.address?.city} />
                <LocationCard label="State" value={tuition?.address?.state} />
                <LocationCard label="Country" value={tuition?.address?.country || "India"} />
                <LocationCard label="Pincode" value={tuition?.address?.pincode} />
              </div>
            </motion.section>

          </div>

          {/* RIGHT COLUMN: DESKTOP CONVERSION PANEL */}
          <aside className="hidden space-y-4 lg:block sticky top-24">
            <motion.div 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-200/40 space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <span className="text-sm font-semibold text-slate-500">Monthly Compensation</span>
                <span className="text-2xl font-extrabold tracking-tight text-slate-900">
                  ₹{tuition.fee?.toLocaleString("en-IN") || 0}
                </span>
              </div>

              <div className="rounded-2xl bg-indigo-50/70 border border-indigo-100 p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white shadow-xs">
                    <Coins size={20} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-tight">
                      {tuition.fastCoins || 0} Coins
                    </h3>
                    <p className="text-xs font-semibold text-indigo-700">
                      Required to reveal parent details
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={unlocking || contactUnlocked}
                onClick={handleApply}
                className={`w-full inline-flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold shadow-md transition active:scale-95 ${
                  contactUnlocked
                    ? "cursor-not-allowed bg-slate-100 text-slate-400 border border-slate-200 shadow-none"
                    : "bg-slate-900 text-white hover:bg-slate-800 shadow-slate-900/10"
                }`}
              >
                {unlocking ? (
                  "Unlocking..."
                ) : contactUnlocked ? (
                  <>
                    <CheckCircle2 size={16} className="text-emerald-500" />
                    Details Unlocked
                  </>
                ) : (
                  <>
                    Unlock Contact Info
                    <ChevronRight size={16} />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-400">
                <ShieldCheck size={14} className="text-slate-400" />
                Verified Tuition Requirement
              </div>
            </motion.div>
          </aside>

        </div>
      </main>

      {/* MOBILE STICKY BOTTOM DOCK */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200/80 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Unlock Fee</p>
            <div className="flex items-center gap-1 mt-0.5">
              <Coins size={15} className="text-amber-500" />
              <span className="text-lg font-extrabold text-slate-900">
                {tuition.fastCoins || 0} <span className="text-xs font-semibold text-slate-500">Coins</span>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleApply}
            disabled={unlocking || contactUnlocked}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 rounded-2xl py-3 text-sm font-bold shadow-md transition active:scale-95 ${
              contactUnlocked
                ? "bg-slate-100 text-slate-400 border border-slate-200 shadow-none"
                : "bg-slate-900 text-white shadow-slate-900/10 hover:bg-slate-800"
            }`}
          >
            {unlocking ? "Unlocking..." : contactUnlocked ? "Unlocked" : "Unlock Details"}
          </button>
        </div>
      </div>
    </div>
  );
};

/* REUSABLE METRIC CELL */
function MetricCell({ icon: Icon, label, value, capitalize = false, isHighlight = false }) {
  if (!value) return null;
  return (
    <div className={`rounded-2xl border p-4 transition-colors ${
      isHighlight ? 'border-indigo-100 bg-indigo-50/40' : 'border-slate-100 bg-slate-50/60'
    }`}>
      <div className="flex items-center gap-2 text-indigo-600">
        <Icon size={16} />
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</span>
      </div>
      <p className={`mt-2 text-base font-bold text-slate-900 truncate ${capitalize ? "capitalize" : ""}`}>
        {value}
      </p>
    </div>
  );
}

/* REUSABLE LOCATION CARD */
function LocationCard({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50/60 p-3.5">
      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-bold text-slate-800 truncate">{value || "N/A"}</p>
    </div>
  );
}

/* LOADING STATE COMPONENT */
function LoadingState() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-slate-50/50">
      <div className="flex flex-col items-center gap-3">
        <div className="relative flex h-14 w-14 items-center justify-center">
          <div className="absolute inset-0 animate-ping rounded-full bg-indigo-400/20" />
          <div className="h-10 w-10 animate-spin rounded-full border-3 border-slate-200 border-t-indigo-600" />
        </div>
        <p className="text-sm font-bold text-slate-600 tracking-wide">Loading Tuition Listing...</p>
      </div>
    </div>
  );
}

export default TuitionDetailsPage;