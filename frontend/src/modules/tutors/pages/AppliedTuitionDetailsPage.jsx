// src/modules/tutor/pages/AppliedTuitionDetailsPage.jsx

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  ArrowLeft, Phone, Mail, MapPin, CalendarDays, GraduationCap, 
  IndianRupee, Clock3, UserRound, Coins, BookOpen, BadgeCheck, User, MessageCircle 
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../../services/api";

export default function AppliedTuitionDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => { fetchDetails(); }, [id]);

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
  if (!data) return <div className="p-10 text-center text-slate-500">Tuition not found</div>;

  const { tuition, application, parent } = data;

  return (
    <div className="min-h-screen bg-slate-50/50 p-4 lg:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft size={18} /> Back to Applications
        </button>

        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl bg-slate-900 p-6 lg:p-10 text-white shadow-xl mb-6"
        >
          <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="inline-block bg-white/10 px-3 py-1 rounded text-[11px] font-bold uppercase tracking-widest mb-4">
                {tuition.subject}
              </span>
              <h1 className="text-3xl lg:text-5xl font-black leading-tight">{tuition.studentClass} • {tuition.board}</h1>
              <p className="mt-4 text-slate-300 text-sm lg:text-base leading-relaxed max-w-xl">{tuition.description}</p>
            </div>
            
            <div className="flex flex-wrap gap-4 lg:justify-end">
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                <p className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">Monthly Fee</p>
                <p className="text-3xl lg:text-4xl font-black text-emerald-400 mt-1">₹{tuition.fee}</p>
              </div>
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
                <p className="text-[11px] uppercase font-bold text-slate-400 tracking-wider">Coins Used</p>
                <p className="text-3xl lg:text-4xl font-black text-yellow-400 mt-1">{application.coinsUsed}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Content Grid */}
        <div className="grid  lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card title="Tuition Overview">
              <GridItem icon={GraduationCap} label="Subject" value={tuition.subject} />
              <GridItem icon={BookOpen} label="Class" value={tuition.studentClass} />
              <GridItem icon={Clock3} label="Mode" value={tuition.teachingMode} />
              <GridItem icon={UserRound} label="Preferred" value={tuition.preferredTutorGender} />
              <GridItem icon={CalendarDays} label="Start Date" value={tuition.startDate ? new Date(tuition.startDate).toLocaleDateString() : "Flexible"} />
            </Card>

            <Card title="Student Details">
              <GridItem icon={BookOpen} label="Board" value={tuition.board} />
              <GridItem icon={GraduationCap} label="Students" value={tuition.numberOfStudents} />
              <GridItem icon={Clock3} label="Frequency" value={`${tuition.classesPerWeek} classes/week`} />
              <GridItem icon={BadgeCheck} label="Experience" value={tuition.experienceRequired} />
            </Card>
          </div>

          <div className="space-y-6">

           {/* Parent Contact Card */}
<Card title="Parent Contact" fullWidth={true}>
  <div className="grid md:grid-cols-2 gap-6 items-center">
    <div className="space-y-4">
      <ContactRow icon={User} label="Name" value={parent?.name} />
      <ContactRow icon={Phone} label="Phone" value={parent?.phone} />
      <ContactRow icon={Mail} label="Email" value={parent?.email} />
    </div>
    <div className="flex gap-3 justify-start md:justify-end">
      <ContactBtn href={`tel:${parent?.phone}`} icon={Phone} color="bg-emerald-600" />
      <ContactBtn href={`mailto:${parent?.email}`} icon={Mail} color="bg-slate-800" />
      <ContactBtn href={`https://wa.me/91${parent?.phone}`} icon={MessageCircle} color="bg-[#25D366]" />
    </div>
  </div>
</Card>

            <Card title="Status">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-slate-500 uppercase">Application Status</span>
                <span className="px-4 py-1.5 rounded-full bg-yellow-50 text-yellow-700 text-xs font-bold uppercase tracking-wider">{application.status}</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl">
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Applied On</p>
                 <p className="text-sm font-semibold text-slate-900 mt-1">{new Date(application.appliedAt).toLocaleDateString()}</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */

function Card({ title, children, fullWidth = false }) {
  return (
    <div className={`rounded-2xl   border border-slate-100 bg-white p-5 lg:p-6 shadow-sm ${fullWidth ? "col-span-1 md:col-span-2" : ""}`}>

      <h2 className="text-[13px] sm:text-[17px] font-black text-blue-900 mb-6 uppercase tracking-widest">{title}</h2>

      {/* If fullWidth, use flex/block, otherwise use grid */}
      <div className={fullWidth ? "flex flex-col gap-6" : "grid grid-cols-1 md:grid-cols-2 gap-4"}>
        {children}
      </div>
    </div>
  );
}

function GridItem({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl bg-slate-50 p-2  flex gap-4 items-center">
      <div className="p-2.5 bg-white rounded-lg border border-slate-100 text-slate-400">
        <Icon size={20} />
      </div>
      <div className="overflow-hidden">
        <p className="text-[14px] sm:text-[16px] font-bold uppercase text-slate-600 tracking-wider truncate">{label}</p>
        <p className="text-[14px] sm:text-[16px]  text-slate-900 mt-0.5 truncate">{value || "N/A"}</p>
      </div>
    </div>
  );
}

function ContactRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-4 py-1">
      <div className="text-slate-400 bg-slate-100 p-2.5 rounded-lg shrink-0">
        <Icon size={20} />
      </div>
      <div className="overflow-hidden">
        <p className="text-[10px] font-bold uppercase text-slate-400 tracking-wider truncate">{label}</p>
        <p className="text-sm font-bold text-slate-900 mt-0.5 truncate">{value || "N/A"}</p>
      </div>
    </div>
  );
}

function ContactBtn({ href, icon: Icon, color }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noreferrer" 
      // Fixed height/width to prevent stretching
      className={`${color} text-white h-12 w-12 rounded-xl flex justify-center items-center hover:opacity-90 transition shrink-0`}
    >
      <Icon size={20} />
    </a>
  );
}

function LoadingState() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
    </div>
  );
}