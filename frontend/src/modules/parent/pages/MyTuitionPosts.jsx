import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Search,
  MapPin,
  Pencil,
  Trash2,
  Plus,
  GraduationCap,
  UserRound,
  X,
  CalendarDays,
  AlertTriangle,
  BookOpen,
  ShieldCheck,
  Eye,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  Sparkles,
  CheckCircle2,
  Clock,
  Archive,
} from "lucide-react";

import DashboardHeader from "../components/dashboard/DashboardHeader";
import { getMyEnquiries, deleteTuition } from "../services/parentApi";
import { Skeleton } from "../../../shared/ui/Skeleton";

export default function MyTuitionPosts() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const [tuitionPosts, setTuitionPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);

  /* FETCH POSTS */
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setAuthError(false);
        const response = await getMyEnquiries();
        setTuitionPosts(response.data || []);
      } catch (error) {
        if (
          error?.status === 401 ||
          error?.statusCode === 401 ||
          error?.response?.status === 401 ||
          error?.message?.toLowerCase().includes("unauthorized") ||
          error?.message?.toLowerCase().includes("token")
        ) {
          setAuthError(true);
        } else {
          toast.error(error.message || "Failed to load tuition posts");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  /* DELETE POST */
  const handleDelete = async () => {
    if (!selectedPost?._id) return;
    try {
      setDeleting(true);
      await deleteTuition(selectedPost._id);

      setTuitionPosts((prev) =>
        prev.filter((post) => post._id !== selectedPost._id)
      );
      toast.success("Tuition requirement deleted successfully");
      setDeleteModal(false);
    } catch (error) {
      toast.error(error.message || "Failed to delete post");
    } finally {
      setDeleting(false);
      setSelectedPost(null);
    }
  };

  /* DYNAMIC METRIC COUNTS */
  const stats = useMemo(() => {
    const total = tuitionPosts.length;
    const active = tuitionPosts.filter(
      (p) => (p.status || "active").toLowerCase() === "active"
    ).length;
    const pending = tuitionPosts.filter(
      (p) => (p.status || "").toLowerCase() === "pending"
    ).length;
    const closed = tuitionPosts.filter(
      (p) => (p.status || "").toLowerCase() === "closed"
    ).length;
    return { total, active, pending, closed };
  }, [tuitionPosts]);

  /* FILTER AND SORT POSTS */
  const filteredAndSortedPosts = useMemo(() => {
    let result = tuitionPosts.filter((post) => {
      const subjectText = Array.isArray(post.subject)
        ? post.subject.join(", ")
        : String(post.subject || "");

      const matchesSearch =
        subjectText.toLowerCase().includes(search.toLowerCase()) ||
        String(post.board || "").toLowerCase().includes(search.toLowerCase()) ||
        String(post.studentClass || "").toLowerCase().includes(search.toLowerCase()) ||
        String(post.address?.city || "").toLowerCase().includes(search.toLowerCase()) ||
        String(post.address?.area || "").toLowerCase().includes(search.toLowerCase());

      const status = (post.status || "active").toLowerCase();
      const matchesStatus =
        selectedStatus === "All" || status === selectedStatus.toLowerCase();

      return matchesSearch && matchesStatus;
    });

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.createdAt || b.startDate || 0) - new Date(a.createdAt || a.startDate || 0);
      }
      if (sortBy === "oldest") {
        return new Date(a.createdAt || a.startDate || 0) - new Date(b.createdAt || b.startDate || 0);
      }
      if (sortBy === "fee-high") {
        return (Number(b.fee) || 0) - (Number(a.fee) || 0);
      }
      if (sortBy === "fee-low") {
        return (Number(a.fee) || 0) - (Number(b.fee) || 0);
      }
      return 0;
    });

    return result;
  }, [tuitionPosts, search, selectedStatus, sortBy]);

  // Reset pagination when search or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [search, selectedStatus, sortBy]);

  /* PAGINATION SLICE */
  const totalItems = filteredAndSortedPosts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentPosts = filteredAndSortedPosts.slice(startIndex, endIndex);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 120, behavior: "smooth" });
    }
  };

  const statusConfig = {
    active: {
      badge: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
      dot: "bg-emerald-500",
      label: "Active",
    },
    pending: {
      badge: "bg-amber-50 text-amber-700 border-amber-200/80",
      dot: "bg-amber-500",
      label: "Pending",
    },
    closed: {
      badge: "bg-slate-100 text-slate-600 border-slate-200",
      dot: "bg-slate-400",
      label: "Closed",
    },
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl space-y-7 p-4 sm:p-6 lg:p-8 min-h-screen bg-slate-50/40">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <Skeleton className="h-8 w-56 rounded-xl" />
            <Skeleton className="h-4 w-80 rounded-md" />
          </div>
          <Skeleton className="h-11 w-36 rounded-xl" />
        </div>

        {/* Stats Skeletons */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full rounded-2xl" />
          ))}
        </div>

        <Skeleton className="h-14 w-full rounded-2xl" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
              <div className="flex justify-between items-start">
                <Skeleton className="h-6 w-32 rounded-lg" />
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>
              <Skeleton className="h-4 w-48 rounded" />
              <Skeleton className="h-12 w-full rounded-xl" />
              <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
                <Skeleton className="h-7 w-24 rounded-lg" />
                <Skeleton className="h-8 w-28 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 sm:space-y-7 p-4 sm:p-6 lg:p-8 min-h-screen bg-slate-50/40">
      
      {/* 1. HEADER */}
      <DashboardHeader
        title="My Tuition Posts"
        subtitle="Track, edit, and manage all your posted tuition requirements in one place."
        buttonText="Post New Tuition"
        icon={Plus}
        onButtonClick={() => navigate("/parent/post-tuition")}
      />

      {/* 2. SUMMARY STATS TILES */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Posts */}
        <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <BookOpen size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">Total Posts</p>
            <p className="text-xl sm:text-2xl font-black text-slate-900">{stats.total}</p>
          </div>
        </div>

        {/* Active Listings */}
        <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">Active Listings</p>
            <p className="text-xl sm:text-2xl font-black text-slate-900">{stats.active}</p>
          </div>
        </div>

        {/* Pending Approval */}
        <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
            <Clock size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">Pending</p>
            <p className="text-xl sm:text-2xl font-black text-slate-900">{stats.pending}</p>
          </div>
        </div>

        {/* Closed Posts */}
        <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
            <Archive size={20} />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">Closed</p>
            <p className="text-xl sm:text-2xl font-black text-slate-900">{stats.closed}</p>
          </div>
        </div>
      </div>

      {/* 3. FILTER TABS & SEARCH CONTROLS */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-3.5 sm:p-4 shadow-xs space-y-3.5">
        
        {/* Top: Filter status pill tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            {[
              { id: "All", label: "All Posts", count: stats.total },
              { id: "Active", label: "Active", count: stats.active },
              { id: "Pending", label: "Pending", count: stats.pending },
              { id: "Closed", label: "Closed", count: stats.closed },
            ].map((tab) => {
              const isActive = selectedStatus === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedStatus(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-bold transition-all ${
                    isActive
                      ? "bg-slate-900 text-white shadow-xs"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-slate-200/80 text-slate-600"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 self-end sm:self-auto">
            <ArrowUpDown size={14} className="text-slate-400" />
            <span className="font-semibold text-slate-400 uppercase tracking-wider text-[11px]">
              Sort:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-bold text-slate-800 outline-none cursor-pointer hover:border-slate-300 focus:border-indigo-500"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="fee-high">Budget: High to Low</option>
              <option value="fee-low">Budget: Low to High</option>
            </select>
          </div>
        </div>

        {/* Bottom: Search Input */}
        <div className="relative">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search posts by subject, grade class, board, or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-10 sm:h-11 w-full rounded-xl border border-slate-200 bg-slate-50/70 pl-10 pr-9 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 outline-none transition duration-200 focus:border-indigo-500 focus:bg-white focus:ring-3 focus:ring-indigo-500/10"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-600"
              title="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* 4. POSTS GRID */}
      {authError ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white py-16 px-6 text-center shadow-xs"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
            <ShieldCheck size={30} />
          </div>

          <h3 className="mt-4 text-xl font-bold text-slate-900">
            Parent Sign In Required
          </h3>

          <p className="mt-1 max-w-sm text-sm text-slate-500">
            Please sign in to your parent account to view and manage your tuition postings.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => navigate("/parent-login")}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md transition hover:bg-indigo-700 active:scale-95"
            >
              Sign In as Parent
            </button>
            <button
              onClick={() => navigate("/post-tuition")}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 active:scale-95"
            >
              Post New Tuition
            </button>
          </div>
        </motion.div>
      ) : totalItems === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white py-16 px-6 text-center shadow-xs"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <BookOpen size={28} />
          </div>

          <h3 className="mt-4 text-lg sm:text-xl font-bold text-slate-900">
            No Tuition Posts Found
          </h3>

          <p className="mt-1 max-w-md text-xs sm:text-sm text-slate-500 leading-relaxed">
            {search || selectedStatus !== "All"
              ? "No posts match your current search criteria or filter. Try clearing your filters."
              : "You haven't posted any tuition requirements yet. Post your first requirement to get matched with verified tutors."}
          </p>

          <button
            onClick={() => {
              if (search || selectedStatus !== "All") {
                setSearch("");
                setSelectedStatus("All");
              } else {
                navigate("/parent/post-tuition");
              }
            }}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition hover:bg-slate-800 active:scale-95"
          >
            {search || selectedStatus !== "All" ? "Clear All Filters" : "Post New Tuition"}
          </button>
        </motion.div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {currentPosts.map((post, index) => {
              const statusKey = (post.status || "active").toLowerCase();
              const currentStatus = statusConfig[statusKey] || statusConfig.active;
              const subjectText = Array.isArray(post.subject)
                ? post.subject.join(", ")
                : post.subject || "Tuition Requirement";

              return (
                <TuitionCard
                  key={post._id || index}
                  post={post}
                  subjectText={subjectText}
                  currentStatus={currentStatus}
                  onView={() => navigate(`/parent/dashboard/posts/${post._id}`)}
                  onEdit={() => navigate(`/parent/dashboard/posts/${post._id}/edit`)}
                  onDelete={() => {
                    setSelectedPost(post);
                    setDeleteModal(true);
                  }}
                />
              );
            })}
          </div>

          {/* 5. PAGINATION BAR */}
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-200/80">
              <p className="text-xs sm:text-sm font-medium text-slate-500">
                Showing <span className="font-bold text-slate-900">{startIndex + 1}</span> to{" "}
                <span className="font-bold text-slate-900">{endIndex}</span> of{" "}
                <span className="font-bold text-slate-900">{totalItems}</span> posts
              </p>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={currentPage <= 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft size={14} />
                  <span>Prev</span>
                </button>

                <div className="flex items-center gap-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                    const isActive = currentPage === pageNum;
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => handlePageChange(pageNum)}
                        className={`h-8 w-8 rounded-xl text-xs font-bold transition-all ${
                          isActive
                            ? "bg-slate-900 text-white shadow-xs"
                            : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  disabled={currentPage >= totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* 6. DELETE CONFIRMATION MODAL */}
      <AnimatePresence>
        {deleteModal && selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeleteModal(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-6 shadow-2xl z-10 space-y-5"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
                  <AlertTriangle size={22} />
                </div>

                <button
                  onClick={() => setDeleteModal(false)}
                  className="rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-slate-900">
                  Delete Tuition Post?
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  Are you sure you want to remove{" "}
                  <strong className="text-slate-800">
                    {Array.isArray(selectedPost.subject)
                      ? selectedPost.subject.join(", ")
                      : selectedPost.subject}
                  </strong>{" "}
                  (Class {selectedPost.studentClass})? Tutors will no longer be able to discover or apply for this tuition requirement.
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setDeleteModal(false)}
                  className="flex-1 rounded-xl border border-slate-200 bg-white py-2.5 text-xs sm:text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Keep Post
                </button>

                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleDelete}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition hover:bg-rose-700 active:scale-95 disabled:opacity-50"
                >
                  {deleting ? "Deleting..." : "Confirm Delete"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

/* ---------------- PREMIUM TUITION POST CARD ---------------- */

function TuitionCard({ post, subjectText, currentStatus, onView, onEdit, onDelete }) {
  // Location string formatting
  const formatLocation = (addr) => {
    if (!addr) return "Location Not Specified";
    const parts = [addr.area, addr.city, addr.state].filter(Boolean);
    if (parts.length) return parts.join(", ");
    return addr.city || addr.country || "Location Specified";
  };

  const formattedDate = post.startDate
    ? new Date(post.startDate).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Immediate";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:border-indigo-300 hover:shadow-lg hover:shadow-slate-200/60"
    >
      {/* 
        NO TOP ACCENT BORDER LINE!
        Clean, uniform white card with refined border and shadow.
      */}

      <div className="space-y-3.5">
        
        {/* TOP ROW: SUBJECT TITLE, CLASS BADGE & STATUS */}
        <div className="flex items-start justify-between gap-2.5">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3
                onClick={onView}
                className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1 cursor-pointer"
                title={subjectText}
              >
                {subjectText}
              </h3>
              <span className="shrink-0 rounded-md bg-indigo-50 border border-indigo-100/80 px-2 py-0.5 text-[11px] font-bold text-indigo-700">
                Class {post.studentClass || "N/A"}
              </span>
            </div>

            {/* Board & Teaching Mode Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-slate-500">
              <span className="font-semibold text-slate-700">
                {post.board || "Standard"} Board
              </span>
              <span>•</span>
              <span className="inline-flex items-center gap-1 font-medium capitalize text-slate-600">
                <GraduationCap size={13} className="text-indigo-500" />
                {post.teachingMode || "Offline"}
              </span>
              {post.preferredTutorGender && (
                <>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 font-medium capitalize text-slate-600">
                    <UserRound size={12} className="text-slate-400" />
                    {post.preferredTutorGender}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Status Badge */}
          <span
            className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold capitalize ${currentStatus.badge}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${currentStatus.dot}`} />
            {currentStatus.label}
          </span>
        </div>

        {/* DESCRIPTION (IF AVAILABLE) */}
        {post.description && (
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed bg-slate-50/70 p-2.5 rounded-xl border border-slate-100">
            {post.description}
          </p>
        )}

        {/* LOCATION & TIMELINE META */}
        <div className="space-y-1.5 pt-0.5 text-xs text-slate-500">
          <div className="flex items-center gap-1.5 truncate">
            <MapPin size={13} className="text-slate-400 shrink-0" />
            <span className="truncate">{formatLocation(post.address)}</span>
            {post.address?.pincode && (
              <span className="text-slate-400 font-mono text-[11px]">
                ({post.address.pincode})
              </span>
            )}
          </div>

          <div className="flex items-center gap-3 text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={13} className="text-slate-400" />
              <span>Starts:</span>
              <strong className="font-semibold text-slate-700">{formattedDate}</strong>
            </span>

            {post.classesPerWeek && (
              <>
                <span className="text-slate-300">•</span>
                <span>{post.classesPerWeek} classes/wk</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* FOOTER: MONTHLY BUDGET & ACTION BUTTONS */}
      <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
        {/* Budget */}
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
            Budget
          </span>
          <div className="flex items-baseline gap-1">
            <span className="text-base sm:text-lg font-black text-slate-900">
              {post.fee ? `₹${Number(post.fee).toLocaleString("en-IN")}` : "Negotiable"}
            </span>
            {post.fee && (
              <span className="text-[11px] font-medium text-slate-400">/mo</span>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onView}
            className="inline-flex items-center gap-1 rounded-xl bg-slate-100 hover:bg-slate-200/80 px-2.5 py-1.5 text-xs font-bold text-slate-700 transition-colors"
            title="View Details"
          >
            <Eye size={13} />
            <span className="hidden sm:inline">View</span>
          </button>

          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center gap-1 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 px-2.5 py-1.5 text-xs font-bold text-indigo-700 transition-colors"
            title="Edit Post"
          >
            <Pencil size={13} />
            <span className="hidden sm:inline">Edit</span>
          </button>

          <button
            type="button"
            onClick={onDelete}
            className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-100 transition-colors"
            title="Delete Post"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}