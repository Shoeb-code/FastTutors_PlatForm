import React, { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import {ArrowLeft,CalendarDays,Clock3,Coins,GraduationCap,IndianRupee,MapPin,
Phone,UserRound,ShieldCheck,Lock,} from "lucide-react";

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
      toast.error("Please login first.");
      navigate("/login", { state: { redirectTo: location.pathname } });
      return;
    }

    if (user?.role !== "tutor") {
      toast.error("Only tutors can unlock student contact details.");
      return;
    }

    setUnlocking(true);
    try {
      const res = await unlockContact(id);
      toast.success(res.message || "Contact unlocked successfully!");
      setContactUnlocked(true);
      setTuition((prev) => ({ ...prev, parent: res.data.parent }));
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to unlock contact details.");
    } finally {
      setUnlocking(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="space-y-3 text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
          <p className="text-sm font-medium text-slate-500">Loading tuition details...</p>
        </div>
      </div>
    );
  }

  if (!tuition) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-sm rounded-2xl bg-white p-6 text-center shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold text-slate-900">Tuition Requirement Not Found</h2>
          <p className="mt-1.5 text-sm text-slate-500">This listing might have been removed or filled.</p>
          <button
            onClick={() => navigate(-1)}
            className="mt-5 w-full rounded-xl bg-slate-900 py-2.5 text-sm font-bold text-white transition active:scale-95"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24 lg:pb-12">
      {/* Top Navigation Row */}
      <nav className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 shadow-sm transition active:scale-95"
          >
            <ArrowLeft size={14} />
            Back
          </button>
          <span className="text-sm font-black text-slate-900 lg:text-base">Tuition  Details</span>
          <div className="w-[74px] lg:hidden" /> {/* Structural balance offset spacer */}
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-4 py-6">
        {/* Main Split Interface Structural Grid */}
        <div className="grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
          
          {/* LEFT COLUMN: PRIMARY DATA CORE */}
          <div className="space-y-6">
            
            {/* Hero Profile Overview Shell */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-[15px] font-bold text-blue-700">
                  Class {tuition.studentClass}
                </span>
                <span className="rounded-lg bg-purple-50 px-2.5 py-1 text-[15px] font-bold text-purple-700 capitalize">
                  {tuition.preferredTutorGender} Tutor Preferred
                </span>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[14px] font-bold text-slate-600">
                  {tuition.classesPerWeek}   Classes / Week
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-black text-slate-900 sm:text-3xl lg:text-4xl tracking-tight leading-tight">
                {tuition.subject}
              </h1>

              <div className="mt-4 flex flex-col gap-3 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-500 sm:flex-row sm:items-center sm:gap-6">
                <div className="flex items-center gap-2">
                  <MapPin size={18} className="text-blue-600 flex-shrink-0" />
                  <span className="text-[15px] text-cyan-700">{tuition?.address?.city}, {tuition?.address?.state}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CalendarDays size={18} className="text-indigo-500 flex-shrink-0" />
                  <span className="text-[15px] text-violet-600">Posted {new Date(tuition.createdAt).toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
              </div>

              {/* Secure Verified Contact Information Card Component */}
              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border ${contactUnlocked ? 'border-emerald-200 bg-emerald-50 text-emerald-600' : 'border-slate-200 bg-white text-slate-400'}`}>
                      {contactUnlocked ? <Phone size={18} /> : <Lock size={16} />}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-600">Parent Contact</p>
                      <h3 className="text-[17px] font-black text-slate-900 mt-0.5">
                        {contactUnlocked ? tuition?.parent?.phone : "•••••••991"}
                      </h3>
                    </div>
                  </div>

                  <div className={`rounded-lg px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase border ${contactUnlocked ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-200 text-slate-600 border-slate-300'}`}>
                    {contactUnlocked ? "Unlocked" : "Locked"}
                  </div>
                </div>
              </div>
            </div>

            {/* Strategic Structural Grid Framework */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
              <h2 className=" sm:text-2xl text-[15px]  font-black uppercase tracking-wider text-indigo-500 mb-4">Tuition Specifications</h2>
              <div className="grid grid-cols-2  gap-3 sm:grid-cols-3">
                <PillMetric icon={GraduationCap} label="Subject" value={tuition.subject} color="text-blue-600" />
                <PillMetric icon={ShieldCheck} label="Standard" value={`Class ${tuition.studentClass}`} color="text-amber-600" />
                <PillMetric icon={UserRound} label="Tutor Gender" value={tuition.preferredTutorGender} color="text-emerald-600" />
                <PillMetric icon={Clock3} label="Weekly class" value={`${tuition.classesPerWeek} Sessions`} color="text-orange-600" />
                <PillMetric icon={IndianRupee} label="Budget" value={`₹ ${tuition.fee}/mo`} color="text-indigo-600" />
                <PillMetric icon={MapPin} label="PinCode" value={tuition?.address?.pincode} color="text-rose-600" />
              </div>
            </div>

            {/* Comprehensive Detail Field Context Container */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
              <h2 className="sm:text-2xl text-[15px] font-black uppercase tracking-wider text-green-600 pb-3 border-b border-slate-100">Specific  Description</h2>
              <p className="mt-4 text-[15px] sm:text-[20px] leading-relaxed text-slate-600 whitespace-pre-line font-medium">
                {tuition.description || "No additional parameters provided by the parent."}
              </p>
            </div>

            {/* Geographic Verification Component Block */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
              <h2 className="sm:text-2xl text-[15px] font-black uppercase tracking-wider text-blue-600 pb-3 border-b border-slate-100"> Location</h2>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <LocationCard label="City/District" value={tuition?.address?.city} />
                <LocationCard label="State Region" value={tuition?.address?.state} />
                <LocationCard label="Country" value={tuition?.address?.country || "India"} />
                <LocationCard label="Pincode Map Code" value={tuition?.address?.pincode} />
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: DESKTOP CONVERSION SYSTEM PANELS */}
          <div className="hidden space-y-4 lg:block">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                <span className="text-[20px] font-bold text-violet-400 uppercase tracking-wider">Parents Budget</span>
                <span className="rounded-lg text-[20px] border border-amber-400 px-3 py-1 text-base font-black text-amber-800">
                  ₹{tuition.fee}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-3.5 rounded-xl bg-slate-50 border border-slate-100 p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-yellow-50 text-yellow-600 border border-yellow-200">
                  <Coins size={26} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 leading-none">{tuition.fastCoins}</h3>
                  <p className="mt-1 text-[13px] font-bold text-slate-500 uppercase tracking-wider">FastCoins Cost to Unlock</p>
                </div>
              </div>

              <button
                disabled={unlocking || contactUnlocked}
                onClick={handleApply}
                className={`mt-6 w-full rounded-xl py-3 text-sm font-bold shadow-sm transition active:scale-[0.98] ${
                  contactUnlocked
                    ? "cursor-not-allowed bg-slate-100 text-slate-400 border border-slate-200"
                    : "bg-blue-600 text-white hover:bg-blue-700 shadow-blue-200"
                }`}
              >
                {unlocking ? "Processing Transaction..." : contactUnlocked ? "Contact Details Unlocked" : "Unlock Contact Details"}
              </button>
            </div>
          </div>

        </div>
      </main>

      {/* PERSISTENT MOBILE APPLICATION DOCK OVERLAY SHEET */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-slate-200 bg-white/95 backdrop-blur-md px-4 py-3 shadow-2xl z-40 lg:hidden">
        <div className="mx-auto flex max-w-md items-center justify-between gap-3">
          <div className="flex flex-col justify-center">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Total Cost</span>
            <div className="flex items-center gap-1 mt-0.5">
              <Coins size={12} className="text-amber-500" />
              <span className="text-sm font-black text-slate-900">{tuition.fastCoins} <span className="text-[10px] font-bold text-slate-400 uppercase">Coins</span></span>
            </div>
          </div>

          <button
            onClick={handleApply}
            disabled={unlocking || contactUnlocked}
            className={`flex-1 rounded-xl py-3 text-center text-xs font-black transition active:scale-95 ${
              contactUnlocked
                ? "bg-slate-100 text-slate-400 border border-slate-200"
                : "bg-blue-600 text-white shadow-md shadow-blue-100"
            }`}
          >
            {unlocking ? "Unlocking..." : contactUnlocked ? "Unlocked" : `Unlock Parent Contact`}
          </button>
        </div>
      </div>
    </div>
  );
};

/* Micro Functional Structural UI Visual Components Pack */
function PillMetric({ icon: Icon, label, value, color }) {
  if (!value) return null;
  return (
    <div className="rounded-xl  border border-slate-100 bg-slate-50/50 p-2 transition duration-200 hover:bg-white hover:shadow-sm">
      <Icon size={20} className={`${color} flex-shrink-0`} />
      <p className="mt-2 text-[12px] font-bold uppercase tracking-wider text-slate-500">{label}</p>
      <h4 className="mt-0.5 text-[14px] font-bold text-slate-900 truncate capitalize">{value}</h4>
    </div>
  );
}

function LocationCard({ label, value }) {
  return (
    <div className="rounded-xl border border-slate-150 bg-slate-50/60 p-3">
      <p className="text-[12px] font-bold uppercase tracking-wider text-slate-500">{label}</p>
      <h4 className="mt-0.5 text-[14px] font-bold text-slate-800 truncate">{value || "N/A"}</h4>
    </div>
  );
}


export default TuitionDetailsPage;