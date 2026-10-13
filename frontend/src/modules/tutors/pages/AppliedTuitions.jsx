// src/modules/tutors/pages/AppliedTuitions.jsx

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Calendar,
  ArrowRight,
  Coins,
  BookOpen,
  Sparkles,
  ChevronRight,
  ChevronLeft,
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
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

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

  // Pagination calculation
  const totalItems = tuitions.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentTuitions = tuitions.slice(startIndex, endIndex);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 80, behavior: "smooth" });
    }
  };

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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
                <div className="flex justify-between items-center">
                  <Skeleton className="h-6 w-32 rounded-md" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                </div>
                <Skeleton className="h-4 w-48 rounded" />
                <Skeleton className="h-4 w-36 rounded" />
                <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
                  <Skeleton className="h-5 w-20 rounded" />
                  <Skeleton className="h-6 w-24 rounded" />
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
      <div className="mx-auto max-w-7xl space-y-6">
        {/* PAGE HEADER */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Applied Tuitions
              </h1>
              <span className="rounded-full bg-blue-50 border border-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                {tuitions.length} {tuitions.length === 1 ? "Tuition" : "Tuitions"}
              </span>
            </div>
            <p className="mt-1 text-sm sm:text-base font-normal text-slate-500">
              Track your proposals, review application updates, and connect with parents
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/recent-tuitions")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-slate-800 active:scale-98"
          >
            <span>Explore Tuitions</span>
            <ArrowRight size={16} />
          </button>
        </div>

        {/* CONTENT SECTION */}
        {!tuitions.length ? (
          <EmptyState onBrowse={() => navigate("/recent-tuitions")} />
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentTuitions.map((item, index) => (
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

            {/* PAGINATION BAR */}
            {totalPages > 1 && (
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200/70">
                <p className="text-xs sm:text-sm font-medium text-slate-500">
                  Showing <span className="font-semibold text-slate-900">{startIndex + 1}</span> to{" "}
                  <span className="font-semibold text-slate-900">{endIndex}</span> of{" "}
                  <span className="font-semibold text-slate-900">{totalItems}</span> applications
                </p>

                <div className="flex items-center gap-1.5">
                  {/* Prev Button */}
                  <button
                    type="button"
                    disabled={currentPage <= 1}
                    onClick={() => handlePageChange(currentPage - 1)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft size={14} />
                    <span>Prev</span>
                  </button>

                  {/* Page Numbers */}
                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                      const isActive = currentPage === pageNum;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => handlePageChange(pageNum)}
                          className={`h-8 w-8 rounded-lg text-xs font-bold transition-colors ${
                            isActive
                              ? "bg-blue-600 text-white shadow-xs"
                              : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  {/* Next Button */}
                  <button
                    type="button"
                    disabled={currentPage >= totalPages}
                    onClick={() => handlePageChange(currentPage + 1)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <span>Next</span>
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

/* ---------------- SMALL COMPACT TUITION CARD ---------------- */

function TuitionCard({ item, index, onClick }) {
  const { tuitionId: t, coinsUsed, appliedAt } = item;

  // Safe formatting for physical address
  const formatAddress = (addr) => {
    if (!addr) return "Location Not Specified";
    const parts = [addr.city, addr.state].filter(Boolean);
    return parts.length ? parts.join(", ") : addr.country || "Location Specified";
  };

  const subjectText = Array.isArray(t?.subject) ? t.subject.join(", ") : t?.subject || "Subject";
  const derivedStatus = item.status || "Applied";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03, duration: 0.2 }}
      onClick={onClick}
      className="group flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-4 sm:p-4.5 hover:border-blue-400 hover:shadow-md transition-all duration-200 cursor-pointer"
    >
      <div>
        {/* Top Header: Subject, Class & Status */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="truncate text-[15px] font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
              {subjectText}
            </span>
            <span className="shrink-0 rounded-md bg-blue-50 border border-blue-100/70 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
              Class {t?.studentClass}
            </span>
          </div>
          <StatusBadge status={derivedStatus} />
        </div>

        {/* Board & Mode Row */}
        <div className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500 mb-2">
          <span className="font-medium text-slate-700">{t?.board} Board</span>
          <span>•</span>
          <span className="capitalize">{t?.teachingMode || "Offline"}</span>
          {t?.isNegotiable && (
            <>
              <span>•</span>
              <span className="font-semibold text-emerald-600">Negotiable</span>
            </>
          )}
        </div>

        {/* Location Info */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3.5 truncate">
          <MapPin size={13} className="text-slate-400 shrink-0" />
          <span className="truncate">{formatAddress(t?.address)}</span>
        </div>
      </div>

      {/* Footer: Coins, Date & Fee */}
      <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 font-semibold text-amber-700 bg-amber-50 border border-amber-200/60 px-2 py-0.5 rounded-md">
            <Coins size={12} className="text-amber-500" />
            {coinsUsed} Coins
          </span>
          <span className="text-slate-400">
            {new Date(appliedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <span className="text-sm font-bold text-slate-900">
            ₹{t?.fee?.toLocaleString() || "N/A"}
          </span>
          <ChevronRight size={15} className="text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all" />
        </div>
      </div>
    </motion.div>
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

  const currentStyle =
    styles[normalizedStatus] || "bg-slate-100 text-slate-700 border-slate-200";

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize shrink-0 ${currentStyle}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

function EmptyState({ onBrowse }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white p-12 text-center shadow-xs">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 border border-blue-100">
        <Sparkles size={28} />
      </div>
      <h2 className="text-xl font-bold text-slate-900">
        No Applications Found
      </h2>
      <p className="mt-1 max-w-md text-sm font-normal text-slate-500">
        You haven’t applied for any tuition opportunities yet. Browse recent postings and submit your proposal.
      </p>
      <button
        type="button"
        onClick={onBrowse}
        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-slate-800 active:scale-98"
      >
        <span>Explore Recent Tuitions</span>
        <ArrowRight size={16} />
      </button>
    </div>
  );
}