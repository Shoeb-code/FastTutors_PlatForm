// src/modules/tutors/pages/AppliedTuitions.jsx

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, MapPin, Clock3, CalendarDays, ArrowRight, Coins, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getAppliedTuitions } from "../services/tutorApi";
import toast from "react-hot-toast";

export default function AppliedTuitions() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [tuitions, setTuitions] = useState([]);

  useEffect(() => {
    fetchAppliedTuitions();
  }, []);

  const fetchAppliedTuitions = async () => {
    try {
      const response = await getAppliedTuitions();
      setTuitions(response.data || []);
    } catch (error) {
      toast.error("Failed to load applied tuitions");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-indigo-600" />
          <p className="text-sm font-medium text-slate-400">Loading your applications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 p-4 lg:p-10">
      <div className="mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-2">
          <div>
            <h1 className="text-3xl font-extrabold text-amber-900 tracking-tight">Applied Tuitions</h1>
            <p className="mt-1 text-slate-500">Manage your active tuition applications and view details.</p>
          </div>
          <button 
            onClick={() => navigate("/recent-tuitions")}
            className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-indigo-700 transition"
          >
            Find New Tuitions <ArrowRight size={16} />
          </button>
        </div>

        {!tuitions.length ? (
          <EmptyState onBrowse={() => navigate("/recent-tuitions")} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {tuitions.map((item, index) => (
              <TuitionCard 
                key={item.tuitionId._id} 
                item={item} 
                index={index} 
                onClick={() => navigate(`/tutors/applied-tuitions/${item.tuitionId._id}`)} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TuitionCard({ item, index, onClick }) {
  const { tuitionId: t } = item;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 cursor-pointer"
    >
      {/* Accent Top Bar */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 to-violet-500" />

      {/* Header Info */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <span className="inline-flex items-center rounded-md bg-indigo-50 px-2 py-1 text-[12px] sm:text-[15px] font-bold text-indigo-700 uppercase tracking-widest">
            {t.subject}
          </span>
          <h2 className="mt-3 text-lg font-bold text-slate-950 leading-snug">{t.studentClass} • {t.board}</h2>
        </div>
        <StatusBadge status={item.status} />
      </div>

      {/* Body Stats */}
      <div className="grid grid-cols-2 gap-12 mb-8">
        <InfoItem icon={MapPin} label="Location" value={t.address?.city || "N/A"} />
        <InfoItem icon={Clock3} label="Mode" value={t.teachingMode} />

      </div>
      <div className="mb-4">
            <InfoItem icon={Clock3} label="Address" value={t.teachingMode} />
      </div>
        

      {/* Footer Info */}
      <div className="flex items-center justify-between border-t border-slate-100 pt-5">
        <div className="flex gap-6">
          <div className="flex items-center gap-1.5">
            <Coins size={18} className="text-amber-600" />
            <span className="text-[16px] sm:text-[18px] font-bold text-slate-900">{item.coinsUsed}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CalendarDays size={18} className="text-blue-600" />
            <span className="text-[14px] sm:text-[16px] font-semibold text-slate-600">{new Date(item.appliedAt).toLocaleDateString()}</span>
          </div>
        </div>
        
        <div className="text-[15px] sm:text-[22px] font-black text-red-600">
          ₹{t.fee} 
        </div>
      </div>
    </motion.div>
  );
}

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-2.5 rounded-lg bg-slate-50 p-2.5">
      <div className="p-1 rounded-md bg-white border border-slate-100 text-slate-400">
        <Icon size={18} className ="text-pink-700" />
      </div>
      <div className="truncate">
        <p className="text-[13px] sm:text-[16px]  text-slate-700 tracking-wider">{label}</p>
        <p className="text-[13px] sm:text-[16px]  font-semibold text-slate-900 truncate">{value}</p>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const variants = {
    Applied: "text-blue-600 bg-blue-50 border-blue-100",
    Accepted: "text-emerald-600 bg-emerald-50 border-emerald-100",
    Rejected: "text-rose-600 bg-rose-50 border-rose-100",
  };

  return (
    <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${variants[status] || "bg-slate-100 text-slate-600 border-slate-200"}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${status === 'Accepted' ? 'bg-emerald-500' : 'bg-current'}`} />
      {status}
    </span>
  );
}

function EmptyState({ onBrowse }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 rounded-3xl border border-dashed border-slate-300 bg-slate-50/50">
      <div className="bg-white p-4 rounded-full shadow-sm mb-4">
        <AlertCircle size={32} className="text-indigo-400" />
      </div>
      <h2 className="text-xl font-black text-slate-900">No applications yet</h2>
      <p className="text-sm text-slate-500 max-w-xs text-center mt-2 mb-6">Start your teaching journey by finding and applying to the latest tuitions available.</p>
      <button onClick={onBrowse} className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition">
        Explore Opportunities
      </button>
    </div>
  );
}