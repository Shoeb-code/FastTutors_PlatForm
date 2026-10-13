// src/modules/tutors/pages/AppliedTuitionDetailsPage.jsx

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  ArrowLeft, Phone, Mail, MapPin, CalendarDays, GraduationCap, Clock3, 
  UserRound, Coins, BookOpen, BadgeCheck, User, MessageCircle, Building2,
  Calendar, Users, CheckCircle2, ShieldCheck, IndianRupee, Sparkles, Copy, Check
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../../services/api";

export default function AppliedTuitionDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [copied, setCopied] = useState(false);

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

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Tuition ID copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) return <LoadingState />;
  
  if (!data || !data.tuition) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center p-6 text-center">
        <div className="h-14 w-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-4">
          <BookOpen size={28} />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Tuition Details Not Found</h2>
        <p className="mt-1.5 text-sm font-normal text-slate-500 max-w-sm">
          The requested tuition application could not be loaded or is no longer available.
        </p>
        <button
          type="button"
          onClick={() => navigate("/tutors/applied-tuitions")}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-slate-800 active:scale-98"
        >
          <ArrowLeft size={16} />
          <span>Back to Applied Tuitions</span>
        </button>
      </div>
    );
  }

  const { tuition, application } = data;
  // Parent info is nested under tuition.parentId or data.parent
  const parent = tuition?.parentId || data?.parent;

  // Format subjects (handles array or string)
  const subjectList = Array.isArray(tuition?.subject) 
    ? tuition.subject 
    : [tuition?.subject].filter(Boolean);
  const subjectText = subjectList.join(", ") || "Subject Not Specified";

  // Format physical address
  const addr = tuition?.address || {};
  const fullAddress = [addr.area, addr.city, addr.state, addr.pincode, addr.country]
    .filter(Boolean)
    .join(", ") || "Location details not specified";

  // Application status (tutor application status)
  const myApplicant = tuition?.applicants?.find(
    (app) => app._id === application?._id || app.appliedAt === application?.appliedAt
  );
  const applicationStatus = myApplicant?.status || application?.status || tuition?.status || "Applied";

  // Date formatting helpers
  const formatDate = (dateString) => {
    if (!dateString) return "Immediate / Flexible";
    const d = new Date(dateString);
    return isNaN(d.getTime()) 
      ? dateString 
      : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return "N/A";
    const d = new Date(dateString);
    return isNaN(d.getTime()) 
      ? dateString 
      : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "2-digit", minute: "2-digit" });
  };

  const whatsappMessage = encodeURIComponent(
    `Hello ${parent?.name || "Parent"}, I am your applicant tutor on FastTutors for the Class ${tuition?.studentClass} (${subjectText}) tuition requirement.`
  );

  return (
    <div className="min-h-screen bg-slate-50/70 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        
        {/* TOP BAR / NAVIGATION */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate("/tutors/applied-tuitions")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors group"
          >
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
            <span>Back to Applied Tuitions</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => copyToClipboard(tuition._id)}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-slate-500 bg-white border border-slate-200/80 px-2.5 py-1.5 rounded-lg hover:bg-slate-50 transition-colors"
              title="Copy Tuition ID"
            >
              <span>ID: {tuition._id.slice(-8)}</span>
              {copied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
            </button>
            <StatusBadge status={applicationStatus} />
          </div>
        </div>

        {/* HERO BANNER */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl bg-slate-900 p-6 sm:p-8 lg:p-10 text-white shadow-sm"
        >
          {/* Subtle Ambient Background Gradient */}
          <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-blue-600/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 grid lg:grid-cols-3 gap-8 items-center">
            
            {/* Title & Subject Tags */}
            <div className="lg:col-span-2 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {subjectList.map((subj, i) => (
                  <span key={i} className="inline-flex items-center gap-1 bg-blue-500/20 border border-blue-400/30 px-3 py-1 rounded-lg text-xs font-semibold text-blue-300">
                    <BookOpen size={13} />
                    {subj}
                  </span>
                ))}
                <span className="inline-block bg-white/10 border border-white/10 px-3 py-1 rounded-lg text-xs font-medium text-slate-300">
                  Class {tuition?.studentClass}
                </span>
                <span className="inline-block bg-white/10 border border-white/10 px-3 py-1 rounded-lg text-xs font-medium text-slate-300">
                  {tuition?.board} Board
                </span>
                <span className="inline-flex items-center gap-1 bg-emerald-500/20 border border-emerald-400/30 px-2.5 py-1 rounded-lg text-xs font-semibold text-emerald-300 capitalize">
                  {tuition?.teachingMode || "Offline"} Mode
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
                Class {tuition?.studentClass} {subjectText} Tuition
              </h1>

              {tuition?.description && (
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 max-w-2xl">
                  <p className="text-xs uppercase tracking-wider font-semibold text-blue-300 mb-1">Parent Requirement Note</p>
                  <p className="text-sm font-normal text-slate-200 leading-relaxed italic">
                    &ldquo;{tuition.description}&rdquo;
                  </p>
                </div>
              )}
            </div>

            {/* Quick Metrics Cards */}
            <div className="grid grid-cols-2 gap-3 lg:justify-end">
              <div className="rounded-xl bg-white/5 p-4 border border-white/10 backdrop-blur-xs">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-slate-400">Monthly Fee</p>
                  {tuition?.isNegotiable && (
                    <span className="text-[10px] font-semibold text-emerald-300 bg-emerald-500/20 px-1.5 py-0.5 rounded">
                      Negotiable
                    </span>
                  )}
                </div>
                <p className="text-2xl lg:text-3xl font-bold text-emerald-400 mt-1">
                  ₹{tuition?.fee?.toLocaleString() || 0}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">Per month</p>
              </div>

              <div className="rounded-xl bg-white/5 p-4 border border-white/10 backdrop-blur-xs">
                <p className="text-xs font-medium text-slate-400">Coins Invested</p>
                <p className="text-2xl lg:text-3xl font-bold text-amber-400 mt-1 flex items-center gap-1">
                  <Coins size={22} className="text-amber-400" />
                  <span>{application?.coinsUsed ?? tuition?.fastCoins ?? 0}</span>
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">FastCoins used</p>
              </div>
            </div>

          </div>
        </motion.div>

        {/* MAIN TWO-COLUMN CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT 2 COLUMNS: SPECIFICATIONS & LOCATION */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* ACADEMIC & TUITION OVERVIEW */}
            <Card title="Tuition Specifications" icon={GraduationCap}>
              <GridItem icon={BookOpen} label="Subject" value={subjectText} />
              <GridItem icon={GraduationCap} label="Grade / Class" value={`Class ${tuition?.studentClass}`} />
              <GridItem icon={Building2} label="Board of Education" value={`${tuition?.board} Board`} />
              <GridItem 
                icon={Building2} 
                label="Teaching Mode" 
                value={tuition?.teachingMode ? `${tuition.teachingMode} (Home Tuition)` : "Offline"} 
                capitalize 
              />
              <GridItem 
                icon={UserRound} 
                label="Preferred Tutor Gender" 
                value={tuition?.preferredTutorGender ? `${tuition.preferredTutorGender} Tutor` : "Any Gender"} 
                capitalize 
              />
              <GridItem 
                icon={Users} 
                label="Number of Students" 
                value={`${tuition?.numberOfStudents || 1} Student`} 
              />
              <GridItem 
                icon={Clock3} 
                label="Classes Schedule" 
                value={`${tuition?.classesPerWeek || 5} Classes / Week`} 
              />
              <GridItem 
                icon={CalendarDays} 
                label="Target Start Date" 
                value={formatDate(tuition?.startDate)} 
              />
              <GridItem 
                icon={IndianRupee} 
                label="Monthly Fee" 
                value={`₹${tuition?.fee?.toLocaleString() || "0"} / month ${tuition?.isNegotiable ? "(Negotiable)" : "(Fixed)"}`} 
              />
              <GridItem 
                icon={Coins} 
                label="FastCoins Required" 
                value={`${tuition?.fastCoins || application?.coinsUsed || 0} Coins`} 
              />
            </Card>

            {/* LOCATION & ADDRESS DETAILS */}
            <Card title="Location & Address Details" icon={MapPin}>
              <div className="col-span-1 sm:col-span-2 rounded-xl bg-slate-50/70 p-4 border border-slate-100 flex items-start gap-3.5">
                <div className="p-2.5 bg-white rounded-lg border border-slate-200/80 text-blue-600 shrink-0 shadow-2xs mt-0.5">
                  <MapPin size={20} />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Full Address</p>
                  <p className="text-base font-semibold text-slate-900 leading-snug">
                    {fullAddress}
                  </p>
                  <p className="text-xs text-slate-500 pt-0.5">
                    {tuition?.teachingMode === "offline" 
                      ? "In-person offline home tuition conducted at student's premises."
                      : "Online interactive classes via video conference."}
                  </p>
                </div>
              </div>

              <GridItem icon={Building2} label="City" value={addr.city || "Delhi"} />
              <GridItem icon={MapPin} label="State" value={addr.state || "New Delhi"} />
              <GridItem icon={MapPin} label="Pincode" value={addr.pincode || "110025"} />
              <GridItem icon={Building2} label="Country" value={addr.country || "India"} />
            </Card>

            {/* REQUIREMENT DESCRIPTION */}
            {tuition?.description && (
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-3">
                <h2 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                  <BadgeCheck size={18} className="text-blue-600" />
                  <span>Requirement Description & Goals</span>
                </h2>
                <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-100">
                  <p className="text-sm font-normal text-slate-700 leading-relaxed">
                    {tuition.description}
                  </p>
                </div>
              </div>
            )}

          </div>

          {/* RIGHT COLUMN: PARENT CONTACT & APPLICATION METRICS */}
          <div className="space-y-6">

            {/* PARENT CONTACT CARD */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                  <User size={18} className="text-blue-600" />
                  <span>Parent Contact</span>
                </h2>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
                  <ShieldCheck size={12} />
                  Verified
                </span>
              </div>

              {/* Parent Info Overview */}
              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white font-bold text-lg shadow-xs">
                  {parent?.name ? parent.name.charAt(0).toUpperCase() : "P"}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-base font-bold text-slate-900 truncate">
                    {parent?.name || "Parent Contact"}
                  </p>
                  <p className="text-xs text-slate-500 font-medium">Student&apos;s Parent / Guardian</p>
                </div>
              </div>

              {/* Contact Data Rows */}
              <div className="space-y-2.5">
                <ContactRow icon={Phone} label="Phone Number" value={parent?.phone} />
                <ContactRow icon={Mail} label="Email Address" value={parent?.email} />
              </div>

              {/* Action Trigger Buttons */}
              <div className="pt-2 flex flex-col gap-2.5">
                {parent?.phone && (
                  <div className="grid grid-cols-2 gap-2.5">
                    <a 
                      href={`tel:${parent.phone}`}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-slate-800 shadow-xs active:scale-98"
                    >
                      <Phone size={16} />
                      <span>Call Now</span>
                    </a>

                    <a 
                      href={`https://wa.me/91${parent.phone.replace(/\D/g, "")}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-emerald-700 shadow-xs active:scale-98"
                    >
                      <MessageCircle size={16} />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                )}

                {parent?.email && (
                  <a 
                    href={`mailto:${parent.email}?subject=${encodeURIComponent(`FastTutors: Application for Class ${tuition?.studentClass} ${subjectText} Tuition`)}`}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
                  >
                    <Mail size={16} className="text-blue-600" />
                    <span>Send Email</span>
                  </a>
                )}
              </div>
            </div>

            {/* APPLICATION STATUS & META CARD */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4">
              <h2 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <Coins size={18} className="text-amber-500" />
                <span>Application Details</span>
              </h2>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-xs font-semibold text-slate-500">Proposal Status</span>
                  <StatusBadge status={applicationStatus} />
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-xs font-semibold text-slate-500">Coins Deducted</span>
                  <span className="text-xs font-bold text-amber-700 flex items-center gap-1">
                    <Coins size={13} />
                    {application?.coinsUsed ?? tuition?.fastCoins ?? 0} FastCoins
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-xs font-semibold text-slate-500">Applied On</span>
                  <span className="text-xs font-medium text-slate-700">
                    {formatDateTime(application?.appliedAt)}
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-xs font-semibold text-slate-500">Total Applicants</span>
                  <span className="text-xs font-semibold text-slate-900">
                    {tuition?.applicants?.length || 1} Educators
                  </span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-xs font-semibold text-slate-500">Tuition Posted</span>
                  <span className="text-xs font-medium text-slate-700">
                    {formatDate(tuition?.createdAt)}
                  </span>
                </div>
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
    <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs space-y-4">
      <h2 className="text-base font-bold text-slate-900 tracking-tight flex items-center gap-2">
        {TitleIcon && <TitleIcon size={18} className="text-blue-600" />}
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
    <div className="rounded-xl bg-slate-50/70 p-3.5 border border-slate-100 flex items-center gap-3">
      <div className="p-2 bg-white rounded-lg border border-slate-200/70 text-blue-600 shrink-0 shadow-2xs">
        <Icon size={16} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-400">{label}</p>
        <p className={`text-sm font-semibold text-slate-900 truncate mt-0.5 ${capitalize ? "capitalize" : ""}`}>
          {value || "Not Specified"}
        </p>
      </div>
    </div>
  );
}

function ContactRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
      <div className="p-2 bg-white rounded-lg border border-slate-200/70 text-blue-600 shrink-0">
        <Icon size={16} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-400 leading-none mb-1">{label}</p>
        <p className="text-sm font-semibold text-slate-900 truncate">
          {value || "Not Available"}
        </p>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const normalizedStatus = (status || "").toLowerCase();

  const styles = {
    accepted: "bg-emerald-50 text-emerald-800 border-emerald-200",
    rejected: "bg-rose-50 text-rose-800 border-rose-200",
    pending: "bg-amber-50 text-amber-800 border-amber-200",
    active: "bg-emerald-50 text-emerald-800 border-emerald-200",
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
          <div className="absolute inset-0 animate-ping rounded-full bg-blue-400/20" />
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
        </div>
        <p className="text-sm font-medium text-slate-500">
          Loading tuition application details...
        </p>
      </div>
    </div>
  );
}