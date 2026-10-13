import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bell,
  MapPin,
  BookOpen,
  Building2,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  RefreshCw,
  X,
  ExternalLink,
  Coins,
} from "lucide-react";
import { getTutorNotificationsApi } from "../../modules/tutors/services/tutorApi.js";

const timeAgo = (dateStr) => {
  if (!dateStr) return "";
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};

export default function TutorNotificationDropdown() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [criteria, setCriteria] = useState(null);
  const dropdownRef = useRef(null);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const res = await getTutorNotificationsApi();
      if (res?.data) {
        setNotifications(res.data.notifications || []);
        setCriteria(res.data.tutorCriteria || null);
      }
    } catch (err) {
      console.warn("Failed to fetch tutor notifications:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
    // Refresh notifications every 60 seconds
    const interval = setInterval(fetchNotifications, 60000);
    return () => clearInterval(interval);
  }, []);

  // Close dropdown on outside click or escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const unappliedCount = notifications.filter((n) => !n.isApplied).length;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* NOTIFICATION BELL BUTTON */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Tuition Notifications"
        className={`relative rounded-xl border p-2 transition-all ${
          isOpen
            ? "border-blue-400 bg-blue-50 text-blue-600 shadow-xs"
            : "border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
        }`}
      >
        <Bell size={18} />
        {notifications.length > 0 && (
          <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-rose-600 px-1 text-[10px] font-bold text-white shadow-xs animate-in zoom-in">
            {unappliedCount > 9 ? "9+" : unappliedCount > 0 ? unappliedCount : notifications.length}
          </span>
        )}
      </button>

      {/* DROPDOWN POPUP */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 mt-2.5 w-[360px] sm:w-[420px] max-w-[92vw] rounded-2xl border border-slate-200/90 bg-white shadow-2xl z-50 overflow-hidden"
          >
            {/* DROPDOWN HEADER */}
            <div className="bg-slate-900 px-4 py-3.5 text-white flex items-center justify-between">
              <div>
                <div className="flex items-center gap-1.5">
                  <Sparkles size={16} className="text-amber-400" />
                  <h3 className="text-sm font-bold tracking-tight">Tuition Alerts</h3>
                  {notifications.length > 0 && (
                    <span className="rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-semibold text-white">
                      {notifications.length}
                    </span>
                  )}
                </div>
                {criteria && (
                  <p className="text-[11px] text-slate-300 mt-0.5 truncate max-w-[280px]">
                    Matched for: {[criteria.city, criteria.pincode ? `PIN: ${criteria.pincode}` : ""].filter(Boolean).join(" • ") || "All Areas"}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={fetchNotifications}
                  title="Refresh notifications"
                  className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* CRITERIA SUMMARY BANNER */}
            {criteria?.subjects?.length > 0 && (
              <div className="bg-blue-50/70 border-b border-blue-100 px-4 py-2 flex items-center gap-2 text-[11px] text-blue-900">
                <span className="font-semibold shrink-0">Your Subjects:</span>
                <span className="truncate text-blue-700">
                  {criteria.subjects.slice(0, 3).join(", ")}
                  {criteria.subjects.length > 3 ? ` +${criteria.subjects.length - 3} more` : ""}
                </span>
              </div>
            )}

            {/* NOTIFICATIONS LIST */}
            <div className="max-h-[380px] overflow-y-auto divide-y divide-slate-100">
              {loading && notifications.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-xs">
                  <RefreshCw size={24} className="animate-spin mx-auto mb-2 text-blue-600" />
                  Checking for nearby tuitions...
                </div>
              ) : notifications.length === 0 ? (
                <div className="py-10 px-6 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
                    <Bell size={20} />
                  </div>
                  <h4 className="text-sm font-bold text-slate-800">No Matched Tuitions Yet</h4>
                  <p className="text-xs text-slate-500 mt-1 max-w-[260px] mx-auto leading-relaxed">
                    We automatically alert you whenever parents post requirements matching your city, subjects, or PIN code.
                  </p>
                  <div className="mt-4 flex flex-col gap-2">
                    <Link
                      to="/tutor/edit-profile"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
                    >
                      Update Location & Subjects →
                    </Link>
                    <Link
                      to="/recent-tuitions"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center justify-center gap-1.5 text-xs text-slate-500 hover:text-slate-800"
                    >
                      Browse All Tuitions
                    </Link>
                  </div>
                </div>
              ) : (
                notifications.map((item) => {
                  const subjects = Array.isArray(item.subject) ? item.subject.join(", ") : item.subject;
                  const feeText = item.fee ? `₹${Number(item.fee).toLocaleString("en-IN")}` : "Negotiable";

                  return (
                    <div
                      key={item._id}
                      onClick={() => {
                        setIsOpen(false);
                        navigate(`/tuition/${item._id}`);
                      }}
                      className="p-3.5 hover:bg-slate-50/90 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <div className="min-w-0 flex-1">
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                            {subjects} • Class {item.studentClass || "N/A"}
                          </h4>
                          <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5 truncate">
                            <MapPin size={11} className="shrink-0 text-slate-400" />
                            {[item.address?.area, item.address?.city, item.address?.pincode ? `PIN: ${item.address.pincode}` : ""].filter(Boolean).join(", ")}
                          </p>
                        </div>
                        <span className="text-[10px] text-slate-400 shrink-0 whitespace-nowrap mt-0.5">
                          {timeAgo(item.createdAt)}
                        </span>
                      </div>

                      {/* MATCH REASON BADGES */}
                      <div className="flex flex-wrap gap-1.5 my-2">
                        {item.matchTags?.map((tag, idx) => {
                          const isPin = tag.type === "pincode";
                          const isSubject = tag.type === "subject";
                          const isArea = tag.type === "area";
                          return (
                            <span
                              key={idx}
                              className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold border ${
                                isPin
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200/80"
                                  : isSubject
                                  ? "bg-blue-50 text-blue-700 border-blue-200/80"
                                  : isArea
                                  ? "bg-teal-50 text-teal-700 border-teal-200/80"
                                  : "bg-purple-50 text-purple-700 border-purple-200/80"
                              }`}
                            >
                              {tag.label}
                            </span>
                          );
                        })}
                      </div>

                      {/* BOTTOM METADATA BAR */}
                      <div className="flex items-center justify-between text-[11px] pt-1 border-t border-slate-100/70">
                        <span className="font-semibold text-slate-700">
                          {feeText} <span className="font-normal text-slate-400 capitalize">• {item.teachingMode || "Offline"}</span>
                        </span>

                        {item.isApplied ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600">
                            <CheckCircle2 size={11} /> Unlocked
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 group-hover:translate-x-0.5 transition-transform">
                            View & Unlock <ChevronRight size={13} />
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* DROPDOWN FOOTER */}
            <div className="bg-slate-50 border-t border-slate-100 p-2.5 px-4 flex items-center justify-between text-xs">
              <Link
                to="/recent-tuitions"
                onClick={() => setIsOpen(false)}
                className="font-bold text-slate-700 hover:text-blue-600 transition-colors inline-flex items-center gap-1"
              >
                Browse All Recent Tuitions <ExternalLink size={12} />
              </Link>
              <Link
                to="/tutor/edit-profile"
                onClick={() => setIsOpen(false)}
                className="text-[11px] text-slate-500 hover:text-slate-800 transition-colors"
              >
                Alert Settings
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
