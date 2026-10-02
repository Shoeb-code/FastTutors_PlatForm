// src/modules/tutors/pages/AppliedTuitions.jsx

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  Calendar,
  ArrowRight,
  Coins,
  BookOpen,
  Sparkles,
  ChevronRight,
  UserCheck2,
  Building2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getAppliedTuitions } from "../services/tutorApi";
import toast from "react-hot-toast";
import { Skeleton } from "../../../shared/ui/Skeleton";

export default function AppliedTuitions() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [tuitions, setTuitions] = useState([]);

  const fetchAppliedTuitions = async () => {
    try {
      const response = await getAppliedTuitions();
      // Filter out null or missing tuition items
      const validTuitions = (response.data || []).filter(
        (item) => item && item.tuitionId
      );
      setTuitions(validTuitions);
    } catch (error) {
      toast.error("Failed to load applied tuitions");
      console.error("Error fetching applied tuitions:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppliedTuitions();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50/60 px-4 py-8 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-7xl space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <Skeleton className="h-8 w-56 rounded-xl" />
              <Skeleton className="h-4 w-72 rounded-md" />
            </div>
            <Skeleton className="h-10 w-32 rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <Skeleton className="h-6 w-24 rounded-full" />
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>
                <Skeleton className="h-6 w-3/4 rounded-lg" />
                <Skeleton className="h-4 w-full rounded" />
                <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                  <Skeleton className="h-6 w-24 rounded-md" />
                  <Skeleton className="h-10 w-28 rounded-xl" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/60 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* PAGE HEADER */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
                Applied Tuitions
              </h1>
              <span className="rounded-full bg-indigo-50 border border-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                {tuitions.length} {tuitions.length === 1 ? "Active" : "Actives"}
              </span>
            </div>
            <p className="mt-1 text-base font-normal text-slate-500">
              Track your submitted proposals, application status, and coin investments
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/recent-tuitions")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-base font-medium text-white shadow-xs transition-all hover:bg-slate-800 active:scale-98"
          >
            <span>Find New Tuitions</span>
            <ArrowRight size={18} />
          </button>
        </div>

        {/* CONTENT SECTION */}
        {!tuitions.length ? (
          <EmptyState onBrowse={() => navigate("/recent-tuitions")} />
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {tuitions.map((item, index) => (
              <TuitionCard
                key={item._id || index}
                item={item}
                index={index}
                onClick={() =>
                  navigate(`/tutors/applied-tuitions/${item.tuitionId._id}`)
                }
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function TuitionCard({ item, index, onClick }) {
  const { tuitionId: t, coinsUsed, appliedAt } = item;

  // Safe formatting for physical address
  const formatAddress = (addr) => {
    if (!addr) return "Location Not Specified";
    const parts = [addr.area, addr.city, addr.state].filter(Boolean);
    return parts.length ? parts.join(", ") : "Location Specified";
  };

  const derivedStatus = item.status || "Applied";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.25 }}
      onClick={onClick}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-md cursor-pointer"
    >
      {/* Top Gradient Accent Line */}
      <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500" />

      <div>
        {/* HEADER: Subject, Class & Status */}
        <div className="mb-4 flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 border border-indigo-100/60">
              <BookOpen size={13} />
              {t.subject}
            </span>
            <span className="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
              Class {t.studentClass}
            </span>
          </div>

          <StatusBadge status={derivedStatus} />
        </div>

        {/* BOARD & DESCRIPTION */}
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
            {t.board} Board Tuition
          </h2>
          <p className="mt-1 line-clamp-2 text-sm font-normal text-slate-500 leading-relaxed">
            {t.description || "No specific requirement details provided for this posting."}
          </p>
        </div>

        {/* STRUCTURED INFO TILES */}
        <div className="mb-6 grid grid-cols-2 gap-2.5 rounded-xl bg-slate-50/70 p-3 border border-slate-100">
          <InfoTile
            icon={MapPin}
            label="Location"
            value={formatAddress(t.address)}
          />
          <InfoTile
            icon={Building2}
            label="Mode"
            value={t.teachingMode}
            capitalize
          />
          <InfoTile
            icon={Clock}
            label="Timing"
            value={t.preferredTime || `${t.classesPerWeek || "5"} Days / Week`}
          />
          <InfoTile
            icon={UserCheck2}
            label="Pref. Gender"
            value={t.preferredTutorGender || "Any"}
            capitalize
          />
        </div>
      </div>

      {/* FOOTER METRICS */}
      <div className="border-t border-slate-100 pt-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Coins Used Tag */}
            <div className="flex items-center gap-1.5 text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200/60">
              <Coins size={14} className="fill-amber-500 text-amber-600 shrink-0" />
              <span className="text-xs font-semibold">{coinsUsed} Coins</span>
            </div>

            {/* Application Date */}
            <div className="flex items-center gap-1 text-slate-400">
              <Calendar size={14} />
              <span className="text-xs font-medium text-slate-500">
                {new Date(appliedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>

          {/* Fee & Action Button */}
          <div className="flex items-center gap-2">
            <div className="text-right">
              <span className="text-xs font-normal text-slate-400 block -mb-0.5">
                Fee
              </span>
              <span className="text-base sm:text-lg font-bold text-slate-900">
                ₹{t.fee?.toLocaleString() || "N/A"}
              </span>
            </div>
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-500 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
              <ChevronRight size={18} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function InfoTile({ icon: Icon, label, value, capitalize }) {
  return (
    <div className="flex items-center gap-2.5 overflow-hidden rounded-lg bg-white p-2.5 shadow-2xs border border-slate-100">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50/60 text-indigo-600">
        <Icon size={15} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-slate-400 leading-none mb-1">
          {label}
        </p>
        <p
          className={`truncate text-xs font-semibold text-slate-800 ${
            capitalize ? "capitalize" : ""
          }`}
        >
          {value}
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

  const currentStyle =
    styles[normalizedStatus] || "bg-slate-100 text-slate-700 border-slate-200";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold capitalize ${currentStyle}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
      {status}
    </span>
  );
}

function EmptyState({ onBrowse }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center shadow-xs">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100">
        <Sparkles size={28} />
      </div>
      <h2 className="text-xl font-semibold text-slate-900">
        No Applications Found
      </h2>
      <p className="mt-1 max-w-md text-base font-normal text-slate-500">
        You haven’t applied for any tuition opportunities yet. Browse recent postings and submit your proposal.
      </p>
      <button
        type="button"
        onClick={onBrowse}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-base font-medium text-white shadow-xs transition-all hover:bg-slate-800 active:scale-98"
      >
        <span>Explore Recent Tuitions</span>
        <ArrowRight size={18} />
      </button>
    </div>
  );
}