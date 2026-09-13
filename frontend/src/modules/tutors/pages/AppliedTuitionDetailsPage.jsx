// src/modules/tutor/pages/AppliedTuitionDetailsPage.jsx

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  ArrowLeft, Phone, Mail, MapPin, CalendarDays, GraduationCap, Clock3, UserRound, Coins, BookOpen, BadgeCheck, User, MessageCircle, Building2
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../../services/api";

export default function AppliedTuitionDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => { 
    fetchDetails(); 
  }, [id]);

  const fetchDetails = async () => {
    try {
      const response = await api.get(`/tutor/applied-tuitions/${id}`);
      setData(response.data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load tuition details");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingState />;
  
  if (!data) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center p-6 text-center">
        <h2 className="text-xl font-semibold text-slate-900">Tuition Details Not Found</h2>
        <p className="mt-1 text-base font-normal text-slate-500">
          The requested tuition application could not be loaded or has been removed.
        </p>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-base font-medium text-white shadow-xs transition-all hover:bg-slate-800 active:scale-98"
        >
          <ArrowLeft size={18} />
          <span>Go Back</span>
        </button>
      </div>
    );
  }

  const { tuition, application, parent } = data;

  return (
    <div className="min-h-screen bg-slate-50/60 p-4 sm:p-6 lg:p-10">
      <div className="mx-auto max-w-7xl space-y-6">
        
        {/* BACK BUTTON */}
        <div>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-base font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft size={18} />
            <span>Back to Applications</span>
          </button>
        </div>

        {/* HERO BANNER */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl bg-slate-900 p-6 sm:p-8 lg:p-10 text-white shadow-xs"
        >
          <div className="relative z-10 grid lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block bg-white/10 border border-white/10 px-3 py-1 rounded-lg text-xs font-semibold text-indigo-300">
                  {tuition?.subject}
                </span>
                <span className="inline-block bg-white/10 border border-white/10 px-3 py-1 rounded-lg text-xs font-medium text-slate-300">
                  {tuition?.board} Board
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white leading-tight">
                Class {tuition?.studentClass} Tuition Requirement
              </h1>
              <p className="text-base font-normal text-slate-300 leading-relaxed max-w-2xl">
                {tuition?.description || "No additional requirement details provided for this posting."}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:justify-end">
              <div className="rounded-xl bg-white/5 p-4 border border-white/10">
                <p className="text-sm font-medium text-slate-400">Monthly Fee</p>
                <p className="text-2xl lg:text-3xl font-bold text-emerald-400 mt-1">
                  ₹{tuition?.fee?.toLocaleString() || 0}
                </p>
              </div>
              <div className="rounded-xl bg-white/5 p-4 border border-white/10">
                <p className="text-sm font-medium text-slate-400">Coins Used</p>
                <p className="text-2xl lg:text-3xl font-bold text-amber-400 mt-1">
                  {application?.coinsUsed || 0}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CONTENT MAIN GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT 2 COLUMNS: OVERVIEW & DETAILS */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* TUITION OVERVIEW */}
            <Card title="Tuition Overview" icon={BookOpen}>
              <GridItem icon={GraduationCap} label="Subject" value={tuition?.subject} />
              <GridItem icon={BookOpen} label="Class" value={`Class ${tuition?.studentClass}`} />
              <GridItem icon={Building2} label="Mode" value={tuition?.teachingMode} capitalize />
              <GridItem icon={UserRound} label="Preferred Tutor" value={tuition?.preferredTutorGender} capitalize />
              <GridItem 
                icon={CalendarDays} 
                label="Start Date" 
                value={tuition?.startDate ? new Date(tuition.startDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "Flexible / Immediate"} 
              />
              <GridItem 
                icon={MapPin} 
                label="Location" 
                value={tuition?.address ? `${tuition.address.area || ""}, ${tuition.address.city || ""}` : "Not Specified"} 
              />
            </Card>

            {/* REQUIREMENT DETAILS */}
            <Card title="Requirement Details" icon={BadgeCheck}>
              <GridItem icon={BookOpen} label="Board" value={tuition?.board} />
              <GridItem icon={GraduationCap} label="No. of Students" value={tuition?.numberOfStudents || "1"} />
              <GridItem icon={Clock3} label="Frequency" value={`${tuition?.classesPerWeek || "5"} classes / week`} />
              <GridItem icon={BadgeCheck} label="Experience Required" value={tuition?.experienceRequired ? `${tuition.experienceRequired} Years` : "Any"} />
            </Card>
            
          </div>

          {/* RIGHT COLUMN: CONTACT & APPLICATION STATUS */}
          <div className="space-y-6">

            {/* APPLICATION STATUS CARD */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-4">
              <h2 className="text-base font-semibold text-slate-900 tracking-tight flex items-center gap-2">
                <Coins size={18} className="text-indigo-600" />
                <span>Application Status</span>
              </h2>

              <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-sm font-medium text-slate-600">Current Status</span>
                <StatusBadge status={application?.status || "Applied"} />
              </div>

              <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100 space-y-1">
                <p className="text-xs font-medium text-slate-400">Applied On</p>
                <p className="text-base font-semibold text-slate-900">
                  {application?.appliedAt 
                    ? new Date(application.appliedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) 
                    : "N/A"}
                </p>
              </div>
            </div>

            {/* PARENT CONTACT CARD */}
            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-5">
              <h2 className="text-base font-semibold text-slate-900 tracking-tight flex items-center gap-2">
                <User size={18} className="text-indigo-600" />
                <span>Parent Contact Information</span>
              </h2>

              <div className="space-y-3">
                <ContactRow icon={User} label="Name" value={parent?.name} />
                <ContactRow icon={Phone} label="Phone" value={parent?.phone} />
                <ContactRow icon={Mail} label="Email" value={parent?.email} />
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex items-center gap-3">
                {parent?.phone && (
                  <a 
                    href={`tel:${parent.phone}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition-all hover:bg-slate-800 shadow-xs active:scale-98"
                  >
                    <Phone size={16} />
                    <span>Call</span>
                  </a>
                )}

                {parent?.phone && (
                  <a 
                    href={`https://wa.me/91${parent.phone}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-medium text-white transition-all hover:bg-emerald-700 shadow-xs active:scale-98"
                  >
                    <MessageCircle size={16} />
                    <span>WhatsApp</span>
                  </a>
                )}

                {parent?.email && (
                  <a 
                    href={`mailto:${parent.email}`}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200"
                    title="Send Email"
                  >
                    <Mail size={18} />
                  </a>
                )}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

/* ---------------- HELPER COMPONENTS ---------------- */

function Card({ title, icon: TitleIcon, children }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-xs space-y-5">
      <h2 className="text-base font-semibold text-slate-900 tracking-tight flex items-center gap-2">
        {TitleIcon && <TitleIcon size={18} className="text-indigo-600" />}
        <span>{title}</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {children}
      </div>
    </div>
  );
}

function GridItem({ icon: Icon, label, value, capitalize = false }) {
  return (
    <div className="rounded-xl bg-slate-50/70 p-3.5 border border-slate-100 flex items-center gap-3.5">
      <div className="p-2.5 bg-white rounded-lg border border-slate-100 text-indigo-600 shrink-0 shadow-2xs">
        <Icon size={18} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-400">{label}</p>
        <p className={`text-base font-semibold text-slate-900 truncate mt-0.5 ${capitalize ? "capitalize" : ""}`}>
          {value || "Not Specified"}
        </p>
      </div>
    </div>
  );
}

function ContactRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50/70 border border-slate-100">
      <div className="p-2 bg-white rounded-lg border border-slate-100 text-indigo-600 shrink-0">
        <Icon size={16} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-400">{label}</p>
        <p className="text-base font-semibold text-slate-900 truncate mt-0.5">
          {value || "Not Available"}
        </p>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const normalizedStatus = status.toLowerCase();

  const styles = {
    accepted: "bg-emerald-50 text-emerald-800 border-emerald-200",
    rejected: "bg-rose-50 text-rose-800 border-rose-200",
    pending: "bg-amber-50 text-amber-800 border-amber-200",
    applied: "bg-blue-50 text-blue-800 border-blue-200",
  };

  const currentStyle = styles[normalizedStatus] || "bg-slate-100 text-slate-700 border-slate-200";

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold capitalize ${currentStyle}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
      {status}
    </span>
  );
}

function LoadingState() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-slate-50/50">
      <div className="flex flex-col items-center gap-3">
        <div className="relative flex h-12 w-12 items-center justify-center">
          <div className="absolute inset-0 animate-ping rounded-full bg-indigo-400/20" />
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
        </div>
        <p className="text-base font-medium text-slate-500">
          Loading tuition application details...
        </p>
      </div>
    </div>
  );
}