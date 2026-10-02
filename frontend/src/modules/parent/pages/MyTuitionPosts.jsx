import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  Search,
  Filter,
  MapPin,
  Pencil,
  Trash2,
  Plus,
  GraduationCap,
  UserRound,
  X,
  IndianRupee,
  CalendarDays,
 
  AlertTriangle,
  BookOpen,
  ShieldCheck,

} from "lucide-react";

import DashboardHeader from "../components/dashboard/DashboardHeader";
import { getMyEnquiries, deleteTuition } from "../services/parentApi";
import { Skeleton } from "../../../shared/ui/Skeleton";

export default function MyTuitionPosts() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [tuitionPosts, setTuitionPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [selectedPostId, setSelectedPostId] = useState(null);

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

  /* DELETE */
  const handleDelete = async () => {
    if (!selectedPostId) return;
    try {
      setDeleting(true);
      await deleteTuition(selectedPostId);

      setTuitionPosts((prev) =>
        prev.filter((post) => post._id !== selectedPostId)
      );
      toast.success("Tuition enquiry removed successfully");
      setDeleteModal(false);
    } catch (error) {
      toast.error(error.message || "Failed to delete post");
    } finally {
      setDeleting(false);
      setSelectedPostId(null);
    }
  };

  /* FILTER POSTS */
  const filteredPosts = useMemo(() => {
    return tuitionPosts.filter((post) => {
      const matchesSearch = (post.subject || "")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        selectedStatus === "All" ||
        (post.status || "Active") === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [tuitionPosts, search, selectedStatus]);

  const statusStyles = {
    Active: {
      badge: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
      dot: "bg-emerald-500",
    },
    Pending: {
      badge: "bg-amber-500/10 text-amber-700 border-amber-500/20",
      dot: "bg-amber-500",
    },
    Closed: {
      badge: "bg-rose-500/10 text-rose-700 border-rose-500/20",
      dot: "bg-rose-500",
    },
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl space-y-8 p-4 sm:p-6 lg:p-8 min-h-screen bg-slate-50/40">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <Skeleton className="h-8 w-56 rounded-xl" />
            <Skeleton className="h-4 w-80 rounded-md" />
          </div>
          <Skeleton className="h-11 w-36 rounded-xl" />
        </div>
        <Skeleton className="h-14 w-full rounded-3xl" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="rounded-3xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="flex justify-between items-start">
                <Skeleton className="h-6 w-28 rounded-full" />
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>
              <Skeleton className="h-6 w-3/4 rounded-lg" />
              <Skeleton className="h-4 w-full rounded-md" />
              <div className="pt-4 border-t border-slate-100 flex justify-between">
                <Skeleton className="h-8 w-24 rounded-lg" />
                <Skeleton className="h-8 w-20 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 p-4 sm:p-6 lg:p-8 min-h-screen bg-slate-50/40">
      {/* HEADER */}
      <DashboardHeader
        title="My Tuition Posts"
        subtitle="Track, manage, and edit your active tuition requirements."
        buttonText="Post New Tuition"
        icon={Plus}
        onButtonClick={() => navigate("/parent/post-tuition")}
      />

      {/* FILTER & SEARCH BAR */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-3 sm:p-4 shadow-sm backdrop-blur-md">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* SEARCH INPUT */}
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-indigo-600"
            />
            <input
              type="text"
              placeholder="Search by subject (e.g. Mathematics, Physics)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-12 w-full rounded-2xl border border-slate-200/80 bg-slate-50/60 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition duration-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200/60 hover:text-slate-600"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* FILTER DROPDOWN */}
          <div className="flex items-center gap-2.5 rounded-2xl border border-slate-200/80 bg-slate-50/60 px-4 h-12">
            <Filter size={16} className="text-slate-500" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Status:
            </span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-transparent text-sm font-semibold text-slate-700 outline-none cursor-pointer pr-2"
            >
              <option value="All">All Posts</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>
      </div>

      {/* POSTS GRID */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {authError ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="col-span-full flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white py-16 px-6 text-center shadow-sm"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
              <ShieldCheck size={30} />
            </div>

            <h3 className="mt-4 text-xl font-bold text-slate-900">
              Parent Sign In Required
            </h3>

            <p className="mt-1 max-w-sm text-sm text-slate-500">
              Please sign in to view and manage your posted tuition enquiries.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => navigate("/parent-login")}
                className="inline-flex items-center gap-2 rounded-2xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-indigo-700 active:scale-95"
              >
                Sign In as Parent
              </button>
              <button
                onClick={() => navigate("/post-tuition")}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 active:scale-95"
              >
                Post New Tuition
              </button>
            </div>
          </motion.div>
        ) : filteredPosts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="col-span-full flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white py-16 px-6 text-center shadow-sm"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <BookOpen size={30} />
            </div>

            <h3 className="mt-4 text-xl font-bold text-slate-900">
              No Tuition Posts Found
            </h3>

            <p className="mt-1 max-w-sm text-sm text-slate-500">
              {search || selectedStatus !== "All"
                ? "No listings match your current search criteria or status filter."
                : "You haven't posted any tuition requirements yet. Create your first listing to connect with tutors."}
            </p>

            <button
              onClick={() => navigate("/parent/post-tuition")}
              className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-slate-800 active:scale-95"
            >
              <Plus size={16} />
              Post New Tuition
            </button>
          </motion.div>
        ) : (
          filteredPosts.map((post, index) => {
            const currentStatus = statusStyles[post.status] || statusStyles.Active;

            return (
              <motion.div
                key={post._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, ease: "easeOut" }}
                whileHover={{ y: -4 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:border-slate-300 hover:shadow-xl hover:shadow-slate-200/50"
              >
                {/* Dynamic Top Accent Line */}
                <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-300 group-hover:h-2" />

                <div className="flex flex-col justify-between p-6 h-full space-y-5">
                  {/* CARD HEADER */}
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-xl font-bold text-slate-900 tracking-tight capitalize group-hover:text-indigo-600 transition-colors">
                            {post.subject}
                          </h2>
                        </div>
                        <p className="mt-1 text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                          <span>{post.studentClass || "Grade N/A"}</span>
                          <span>•</span>
                          <span className="text-indigo-600">{post.board || "Standard"}</span>
                        </p>
                      </div>

                      {/* Status Tag */}
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${currentStatus.badge}`}
                      >
                        <span className={`h-1.5 w-1.5 rounded-full ${currentStatus.dot}`} />
                        {post.status || "Active"}
                      </span>
                    </div>

                    {/* DESCRIPTION */}
                    {post.description && (
                      <p className="mt-3.5 line-clamp-2 text-xs leading-relaxed text-slate-500">
                        {post.description}
                      </p>
                    )}
                  </div>

                  {/* INFO GRID */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <MetaCard
                      icon={MapPin}
                      label="Location"
                      value={post.address?.city}
                    />
                    <MetaCard
                      icon={IndianRupee}
                      label="Monthly Fee"
                      value={post.fee ? `₹${post.fee}` : null}
                    />
                    <MetaCard
                      icon={GraduationCap}
                      label="Mode"
                      value={post.teachingMode}
                    />
                    <MetaCard
                      icon={UserRound}
                      label="Preferred Tutor"
                      value={post.preferredTutorGender}
                    />
                  </div>

                  {/* FOOTER ACTIONS & DATE */}
                  <div className="pt-2 border-t border-slate-100 space-y-4">
                    <div className="flex items-center justify-between text-xs font-medium text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <CalendarDays size={14} className="text-slate-400" />
                        <span>Starts:</span>
                        <span className="font-semibold text-slate-700">
                          {post.startDate
                            ? new Date(post.startDate).toLocaleDateString("en-IN", {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              })
                            : "Immediate"}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2.5">
                      <button
                        onClick={() => navigate(`/parent/post-tuition/${post._id}`)}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-bold text-slate-700 transition hover:border-slate-300 hover:bg-white hover:text-slate-900 active:scale-95"
                      >
                        <Pencil size={14} />
                        Edit Post
                      </button>

                      <button
                        onClick={() => {
                          setSelectedPostId(post._id);
                          setDeleteModal(true);
                        }}
                        className="flex items-center justify-center rounded-xl border border-rose-100 bg-rose-50/50 p-2.5 text-rose-600 transition hover:bg-rose-100 hover:text-rose-700 active:scale-95"
                        title="Delete Post"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {deleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeleteModal(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-md"
            />

            {/* Content Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white p-6 shadow-2xl z-10 space-y-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
                  <AlertTriangle size={22} />
                </div>

                <button
                  onClick={() => setDeleteModal(false)}
                  className="rounded-full p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-600"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-900">
                  Delete Tuition Post?
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Are you sure you want to remove this enquiry? Tutors will no longer be able to view or apply for this tuition requirement.
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={() => setDeleteModal(false)}
                  className="flex-1 rounded-2xl border border-slate-200 bg-white py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Keep Post
                </button>

                <button
                  disabled={deleting}
                  onClick={handleDelete}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-rose-600 py-3 text-sm font-semibold text-white shadow-md shadow-rose-600/20 transition hover:bg-rose-700 active:scale-95 disabled:opacity-50"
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

/* META INFORMATION CARD */
function MetaCard({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-2.5">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-slate-500 shadow-xs border border-slate-100">
        <Icon size={14} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-medium text-slate-400 uppercase tracking-wide">
          {label}
        </p>
        <p className="truncate text-xs font-bold text-slate-800 capitalize">
          {value || "N/A"}
        </p>
      </div>
    </div>
  );
}