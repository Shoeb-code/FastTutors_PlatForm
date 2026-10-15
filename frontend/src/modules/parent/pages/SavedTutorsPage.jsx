import { useEffect, useState, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ShoppingCart, Heart, Star, MapPin, 
  Trash2, ArrowRight, BookOpen, ShieldCheck, 
  Sparkles, CheckCircle2, Search, ArrowUpRight 
} from "lucide-react";
import toast from "react-hot-toast";

import { getSavedTutorsApi, removeSavedTutorApi } from "../services/parentApi.js";
import { getLocalSavedTutors, removeTutorFromCart, saveLocalSavedTutors, syncCartWithBackend } from "../../../shared/utils/cartManager.js";
import { useAuth } from "../../../context/AuthContext.jsx";
import ParentLoginModal from "../../../shared/components/ParentLoginModal.jsx";

export default function SavedTutorsPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState(null);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const fetchSavedTutors = useCallback(async () => {
    try {
      setLoading(true);
      const parentId = user?._id || user?.id;
      if (isAuthenticated && user?.role === "parent") {
        const synced = await syncCartWithBackend(parentId);
        setTutors(synced);
      } else {
        setTutors([]);
      }
    } catch (err) {
      console.warn("Falling back to local saved tutors:", err);
      setTutors(getLocalSavedTutors(user?._id || user?.id));
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, user]);

  useEffect(() => {
    fetchSavedTutors();

    const handleCartSync = () => {
      setTutors(getLocalSavedTutors(user?._id || user?.id));
    };

    window.addEventListener("fasttutors_cart_updated", handleCartSync);
    return () => window.removeEventListener("fasttutors_cart_updated", handleCartSync);
  }, [fetchSavedTutors, user]);

  const handleRemove = async (tutorId, tutorName = "Tutor") => {
    try {
      setRemovingId(tutorId);
      const parentId = user?._id || user?.id;
      await removeTutorFromCart(tutorId, isAuthenticated, parentId);
      setTutors((prev) => prev.filter((t) => (t._id || t.id) !== tutorId));
      toast.success(`${tutorName} removed from your shortlist`);
    } catch (err) {
      toast.error("Failed to remove tutor");
    } finally {
      setRemovingId(null);
    }
  };

  const handleClearAll = async () => {
    if (!window.confirm("Are you sure you want to remove all shortlisted tutors?")) return;
    try {
      const parentId = user?._id || user?.id;
      for (const tutor of tutors) {
        const id = tutor._id || tutor.id;
        if (id) await removeTutorFromCart(id, isAuthenticated, parentId);
      }
      setTutors([]);
      toast.success("Shortlist cleared");
    } catch (err) {
      toast.error("Failed to clear shortlist");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/70 p-4 sm:p-6 lg:p-8">
      
      {/* Dynamic Header */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-slate-200/80 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 shadow-xs">
              <ShoppingCart size={18} />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Shortlisted Mentors
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
            My Saved Tutors Cart
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Review and contact your shortlisted educators, compare fees, and book trial classes.
          </p>
        </div>

        {tutors.length > 0 && (
          <div className="flex items-center gap-3">
            <button
              onClick={handleClearAll}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 transition-colors"
            >
              <Trash2 size={13} />
              <span>Clear Cart</span>
            </button>

            <Link
              to="/tutors/city"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-indigo-600 transition-all"
            >
              <span>Explore More Tutors</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        )}
      </div>

      {/* Main Grid / Empty State */}
      {!isAuthenticated || user?.role !== "parent" ? (
        <div className="my-12 flex flex-col items-center justify-center rounded-3xl border border-slate-200/90 bg-white p-10 sm:p-12 text-center shadow-xs max-w-lg mx-auto">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 shadow-2xs">
            <ShoppingCart size={30} />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">Parent Sign In Required</h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm">
            Sign in with your parent email to view your saved shortlist, compare educator profiles, and schedule direct trial classes.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setLoginModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-2.5 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-indigo-600 transition-all cursor-pointer"
            >
              <span>Sign In with OTP</span>
              <ArrowRight size={15} />
            </button>
            <Link
              to="/find-tutors"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all"
            >
              <span>Browse Tutors</span>
            </Link>
          </div>
        </div>
      ) : loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-64 rounded-3xl border border-slate-200 bg-white p-5 shadow-2xs"
            />
          ))}
        </div>
      ) : tutors.length > 0 ? (
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {tutors.map((tutor) => {
              const tutorId = tutor._id || tutor.id;
              const name = tutor.userId?.name || tutor.name || "Verified Tutor";
              const photo = tutor.profilePhoto || tutor.userId?.profilePhoto;
              const city = tutor.location?.city || "India";
              const rating = tutor.averageRating ? Number(tutor.averageRating).toFixed(1) : "4.9";
              const experience = tutor.experience || 0;
              const subjects = Array.isArray(tutor.subjects) ? tutor.subjects : [];
              const primarySubject = subjects[0] || "Academics";
              const hourlyRate = tutor.pricing?.hourlyRate;
              const monthlyRate = tutor.pricing?.monthlyRate;
              const isRemoving = removingId === tutorId;

              return (
                <motion.div
                  layout
                  key={tutorId}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, y: 10 }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm transition-all hover:border-indigo-400/60 hover:shadow-xl"
                >
                  {/* Remove Button */}
                  <button
                    type="button"
                    title="Remove from cart"
                    disabled={isRemoving}
                    onClick={() => handleRemove(tutorId, name)}
                    className="absolute right-3.5 top-3.5 flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors z-10"
                  >
                    <Trash2 size={15} />
                  </button>

                  <div className="space-y-3.5">
                    {/* Header */}
                    <div className="flex items-center gap-3 pr-8">
                      <div className="relative shrink-0">
                        {photo ? (
                          <img
                            src={photo}
                            alt={name}
                            className="h-14 w-14 rounded-2xl object-cover ring-2 ring-slate-100"
                          />
                        ) : (
                          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-lg font-bold text-white shadow-inner">
                            {name.charAt(0).toUpperCase()}
                          </div>
                        )}
                        <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-white ring-2 ring-white">
                          <CheckCircle2 size={10} className="stroke-[3]" />
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                          {name}
                        </h3>
                        <div className="mt-0.5 flex items-center gap-1 text-xs font-medium text-slate-500">
                          <MapPin size={12} className="text-rose-500 shrink-0" />
                          <span className="truncate">{city}</span>
                        </div>
                      </div>
                    </div>

                    {/* Stats Pill Row */}
                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 border border-indigo-100">
                        <BookOpen size={12} />
                        <span>{primarySubject}</span>
                      </span>

                      <span className="inline-flex items-center gap-1 rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 border border-amber-200/60">
                        <Star size={12} className="fill-amber-400 text-amber-400" />
                        <span>{rating}</span>
                      </span>

                      {experience > 0 && (
                        <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700">
                          {experience} yrs exp
                        </span>
                      )}
                    </div>

                    {/* Pricing */}
                    <div className="rounded-2xl border border-slate-100 bg-slate-50/70 p-2.5 flex items-baseline justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Fee
                      </span>
                      <span className="text-base font-extrabold text-slate-900">
                        {hourlyRate ? `₹${Number(hourlyRate).toLocaleString("en-IN")}/hr` : monthlyRate ? `₹${Number(monthlyRate).toLocaleString("en-IN")}/mo` : "Flexible"}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/tutors/${tutorId}`)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-950 py-2.5 text-xs font-bold text-white shadow-xs hover:bg-indigo-600 transition-all cursor-pointer"
                    >
                      <span>View Profile</span>
                      <ArrowUpRight size={14} />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      ) : (
        /* Empty State */
        <div className="my-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white/80 p-10 text-center shadow-xs">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-50 text-indigo-600 border border-indigo-100 shadow-inner">
            <ShoppingCart size={36} />
          </div>
          <h2 className="text-2xl font-black text-slate-900">Your Cart is Empty</h2>
          <p className="mt-2 max-w-md text-sm text-slate-500 leading-relaxed">
            You haven't saved any tutors yet. Explore top-rated tutors across your city and add them to your shortlisted cart!
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/tutors/city"
              className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-indigo-700 transition-all"
            >
              <Sparkles size={16} />
              <span>Explore Tutors by City</span>
            </Link>
            <Link
              to="/find-tutors"
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all"
            >
              <Search size={16} />
              <span>Find All Tutors</span>
            </Link>
          </div>
        </div>
      )}

      {/* Parent Login Modal */}
      <ParentLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSuccess={() => fetchSavedTutors()}
      />
    </div>
  );
}
