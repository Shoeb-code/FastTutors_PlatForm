import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  Users,
  Clock3,
  CheckCircle2,
  Plus,
  Bookmark,
  MapPin,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Search,
} from "lucide-react";

import { useAuth } from "../../../context/AuthContext";
import RecentPosts from "../components/dashboard/RecentPosts";
import StatsCards from "../components/dashboard/StatsCards";
import { getParentDashboard } from "../services/parentApi.js";
import { DashboardSkeleton } from "../../../shared/ui/Skeleton";

export default function DashboardHome() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [recentPosts, setRecentPosts] = useState([]);
  const [stats, setStats] = useState([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await getParentDashboard();
        const dashboard = response.data || {};
        setRecentPosts(dashboard.recentPosts || []);
        setStats([
          {
            title: "Active Posts",
            value: dashboard.stats?.activePosts || 0,
            icon: BookOpen,
          },
          {
            title: "Tutor Responses",
            value: dashboard.stats?.tutorResponses || 0,
            icon: Users,
          },
          {
            title: "Pending",
            value: dashboard.stats?.pendingPosts || 0,
            icon: Clock3,
          },
          {
            title: "Matched",
            value: dashboard.stats?.matchedTutors || 0,
            icon: CheckCircle2,
          },
        ]);
      } catch (error) {
        console.error("Dashboard fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <DashboardSkeleton />;
  }

  const parentFirstName = user?.name ? user.name.split(" ")[0] : "Parent";

  return (
    <div className="mx-auto max-w-7xl space-y-7 px-1 sm:px-2 pb-8">
      
      {/* 1. HERO WELCOME HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-7 shadow-xs"
      >
        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-100/80 px-3 py-1 text-xs font-bold text-indigo-700">
              <Sparkles size={13} className="text-indigo-600" />
              <span>Parent Portal Dashboard</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 pt-1">
              Welcome back, {parentFirstName} 👋
            </h1>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed">
              Track your active tuition enquiries, review incoming tutor proposals, and find certified educators for your child.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => navigate("/parent/posts")}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-xs sm:text-sm font-semibold text-slate-700 shadow-xs transition hover:bg-slate-50 hover:text-slate-900 active:scale-95"
            >
              <BookOpen size={16} />
              <span>My Tuitions</span>
            </button>

            <button
              onClick={() => navigate("/parent/post-tuition")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3 text-xs sm:text-sm font-semibold text-white shadow-md shadow-slate-900/10 transition hover:bg-slate-800 active:scale-95"
            >
              <Plus size={16} />
              <span>Post New Tuition</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* 2. OVERVIEW STATS ROW */}
      <StatsCards stats={stats} />

      {/* 3. QUICK ACTION TILES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
        {/* Post Tuition */}
        <div
          onClick={() => navigate("/parent/post-tuition")}
          className="group cursor-pointer rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs transition-all hover:border-indigo-400 hover:shadow-md flex items-center justify-between"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <Plus size={20} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                Post Tuition
              </h3>
              <p className="text-xs text-slate-500">
                Match with local tutors in minutes
              </p>
            </div>
          </div>
          <ArrowRight
            size={16}
            className="text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all"
          />
        </div>

        {/* Saved Tutors */}
        <div
          onClick={() => navigate("/parent/saved-tutors")}
          className="group cursor-pointer rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs transition-all hover:border-amber-400 hover:shadow-md flex items-center justify-between"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 border border-amber-100 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <Bookmark size={19} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-amber-600 transition-colors">
                Saved Tutors
              </h3>
              <p className="text-xs text-slate-500">
                Shortlisted educators for your child
              </p>
            </div>
          </div>
          <ArrowRight
            size={16}
            className="text-slate-400 group-hover:text-amber-600 group-hover:translate-x-0.5 transition-all"
          />
        </div>

        {/* Profile & Live Location */}
        <div
          onClick={() => navigate("/parent/profile")}
          className="group cursor-pointer rounded-2xl border border-slate-200/90 bg-white p-4.5 shadow-xs transition-all hover:border-blue-400 hover:shadow-md flex items-center justify-between sm:col-span-2 lg:col-span-1"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <MapPin size={19} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                Location & Profile
              </h3>
              <p className="text-xs text-slate-500">
                Update GPS address for nearby matching
              </p>
            </div>
          </div>
          <ArrowRight
            size={16}
            className="text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-all"
          />
        </div>
      </div>

      {/* 4. RECENT TUITION POSTS SECTION */}
      <RecentPosts posts={recentPosts} />

      {/* 5. PARENT TRUST & GUARANTEE BANNER */}
      <div className="rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
              <ShieldCheck size={22} />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                FastTutors Parent Protection
              </h3>
              <p className="text-xs text-slate-500">
                100% verified educators, background checks, and zero parent commission.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-indigo-600" />
              Verified Profiles
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-indigo-600" />
              Direct Contacts
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 size={14} className="text-indigo-600" />
              Quick Support
            </span>
          </div>
        </div>
      </div>

    </div>
  );
}