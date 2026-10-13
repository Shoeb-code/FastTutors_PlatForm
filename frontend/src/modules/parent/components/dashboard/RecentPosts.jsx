import { useNavigate } from "react-router-dom";
import {
  Eye,
  Pencil,
  MapPin,
  CalendarDays,
  Users,
  GraduationCap,
  UserRound,
  ArrowRight,
  Plus,
  BookOpen,
} from "lucide-react";
import { motion } from "framer-motion";

const RecentPosts = ({ posts = [], loading, error }) => {
  const navigate = useNavigate();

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
    matched: {
      badge: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
      dot: "bg-indigo-600",
      label: "Matched",
    },
    closed: {
      badge: "bg-slate-100 text-slate-600 border-slate-200",
      dot: "bg-slate-400",
      label: "Closed",
    },
  };

  const formatLocation = (addr) => {
    if (!addr) return "Location Not Specified";
    const parts = [addr.area, addr.city, addr.state].filter(Boolean);
    if (parts.length) return parts.join(", ");
    return addr.city || addr.country || "Address Specified";
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-xs"
          >
            <div className="h-6 w-3/4 rounded-md bg-slate-200" />
            <div className="h-4 w-1/2 rounded bg-slate-100" />
            <div className="h-10 w-full rounded-xl bg-slate-50" />
            <div className="h-8 w-full rounded-lg bg-slate-100" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50/70 p-5 text-center text-sm font-semibold text-rose-700">
        {error}
      </div>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white p-8 sm:p-12 text-center shadow-xs">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
          <BookOpen size={26} />
        </div>
        <h3 className="mt-4 text-lg font-bold text-slate-900">
          No Recent Tuition Requirements
        </h3>
        <p className="mt-1 max-w-md text-xs sm:text-sm text-slate-500 leading-relaxed">
          You haven't posted any tuition requirements yet. Post your requirement to get matched with verified tutors in your area.
        </p>
        <button
          onClick={() => navigate("/parent/post-tuition")}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs transition hover:bg-slate-800 active:scale-95"
        >
          <Plus size={16} />
          Post New Tuition
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* SECTION HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
            Recent Tuition Requirements
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Your latest posted requirements and real-time application updates.
          </p>
        </div>

        <button
          onClick={() => navigate("/parent/posts")}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-indigo-600 hover:text-indigo-700 self-start sm:self-auto transition-colors group"
        >
          <span>View All Tuition Posts</span>
          <ArrowRight
            size={15}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </button>
      </div>

      {/* CARD GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {posts.map((post, index) => {
          const statusKey = (post.status || "active").toLowerCase();
          const currentStatus = statusConfig[statusKey] || statusConfig.active;
          const subjectText = Array.isArray(post.subject)
            ? post.subject.join(", ")
            : post.subject || "Tuition Requirement";
          const applicantsCount =
            (post.applicants && post.applicants.length) ||
            (post.responses && post.responses.length) ||
            0;

          const formattedDate = post.startDate
            ? new Date(post.startDate).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })
            : "Immediate";

          return (
            <motion.div
              key={post._id || index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              transition={{ delay: index * 0.04, duration: 0.2 }}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all duration-200 hover:border-indigo-300 hover:shadow-lg hover:shadow-slate-200/60"
            >
              <div className="space-y-3.5">
                {/* TOP HEADER: SUBJECT, CLASS, & STATUS */}
                <div className="flex items-start justify-between gap-2.5">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3
                        onClick={() =>
                          navigate(`/parent/dashboard/posts/${post._id}`)
                        }
                        className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1 cursor-pointer"
                        title={subjectText}
                      >
                        {subjectText}
                      </h3>
                      <span className="shrink-0 rounded-md bg-indigo-50 border border-indigo-100/80 px-2 py-0.5 text-[11px] font-bold text-indigo-700">
                        Class {post.studentClass || "N/A"}
                      </span>
                    </div>

                    {/* ACADEMIC & MODE CHIPS */}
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

                  {/* STATUS BADGE */}
                  <span
                    className={`shrink-0 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold capitalize ${currentStatus.badge}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${currentStatus.dot}`}
                    />
                    {currentStatus.label}
                  </span>
                </div>

                {/* APPLICANTS COUNTER CHIP */}
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-lg">
                    <Users size={12} className="text-indigo-600" />
                    {applicantsCount === 0
                      ? "Awaiting Tutors"
                      : `${applicantsCount} ${
                          applicantsCount === 1 ? "Tutor Applied" : "Tutors Applied"
                        }`}
                  </span>
                  {post.isNegotiable && (
                    <span className="text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-200/60 px-2 py-0.5 rounded-md">
                      Fee Negotiable
                    </span>
                  )}
                </div>

                {/* LOCATION & TIMELINE */}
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
                      <strong className="font-semibold text-slate-700">
                        {formattedDate}
                      </strong>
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

              {/* FOOTER: BUDGET & ACTION BUTTONS */}
              <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-3">
                {/* Budget */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Budget
                  </span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-base sm:text-lg font-black text-slate-900">
                      {post.fee
                        ? `₹${Number(post.fee).toLocaleString("en-IN")}`
                        : "Negotiable"}
                    </span>
                    {post.fee && (
                      <span className="text-[11px] font-medium text-slate-400">
                        /mo
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      navigate(`/parent/dashboard/posts/${post._id}`)
                    }
                    className="inline-flex items-center gap-1 rounded-xl bg-slate-100 hover:bg-slate-200/80 px-2.5 py-1.5 text-xs font-bold text-slate-700 transition-colors"
                    title="View Details"
                  >
                    <Eye size={13} />
                    <span className="hidden sm:inline">View</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      navigate(`/parent/dashboard/posts/${post._id}/edit`)
                    }
                    className="inline-flex items-center gap-1 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-100 px-2.5 py-1.5 text-xs font-bold text-indigo-700 transition-colors"
                    title="Edit Post"
                  >
                    <Pencil size={13} />
                    <span className="hidden sm:inline">Edit</span>
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentPosts;