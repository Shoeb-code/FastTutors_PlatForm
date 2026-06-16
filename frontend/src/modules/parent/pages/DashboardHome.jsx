import {
  motion,
} from "framer-motion";

import {
  BookOpen,
  Users,
  Clock3,
  CheckCircle2,
  Plus,
} from "lucide-react";

import {
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
} from "react-router-dom";

import RecentPosts from "../components/dashboard/RecentPosts";
import StatsCards from "../components/dashboard/StatsCards";

import {
  getParentDashboard,
} from "../services/parentApi.js";

export default function DashboardHome() {

  const navigate =
    useNavigate();

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    recentPosts,
    setRecentPosts,
  ] = useState([]);

  const [
    stats,
    setStats,
  ] = useState([]);

  useEffect(() => {

    const fetchDashboard =
      async () => {

        try {

          const response =
            await getParentDashboard();

          const dashboard =
            response.data;

          setRecentPosts(
            dashboard
              .recentPosts ||
              []
          );

          setStats([
            {
              title:
                "Active Posts",

              value:
                dashboard.stats
                  ?.activePosts ||
                0,

              icon:
                BookOpen,
            },

            {
              title:
                "Responses",

              value:
                dashboard.stats
                  ?.tutorResponses ||
                0,

              icon:
                Users,
            },

            {
              title:
                "Pending",

              value:
                dashboard.stats
                  ?.pendingPosts ||
                0,

              icon:
                Clock3,
            },

            {
              title:
                "Matched",

              value:
                dashboard.stats
                  ?.matchedTutors ||
                0,

              icon:
                CheckCircle2,
            },
          ]);

        } catch (
          error
        ) {

          console.log(
            error
          );

        } finally {

          setLoading(
            false
          );
        }
      };

    fetchDashboard();

  }, []);

  /* LOADING */
  if (loading) {

    return (
      <div className="flex min-h-[300px] items-center justify-center">

        <div className="space-y-3 text-center">

          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-300 border-t-slate-900" />

          <p className="text-sm text-slate-500">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-1 sm:px-2">

      {/* HEADER */}
      <div className="rounded-[30px] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          {/* LEFT */}
          <div>

            <h1 className="text-2xl font-black text-slate-900 sm:text-3xl">
              Welcome back 👋
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              Manage your tuition
              enquiries, tutor
              responses and student
              requirements easily.
            </p>
          </div>

          {/* BUTTON */}
          <button
            onClick={() =>
              navigate(
                "/parent/post-tuition"
              )
            }
            className="flex h-14 items-center justify-center gap-2 rounded-[22px] bg-gradient-to-r from-slate-900 to-slate-700 px-6 font-semibold text-white shadow-lg transition hover:scale-[1.02]"
          >

            <Plus
              size={18}
            />

            Post Tuition
          </button>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

        {stats.map(
          (
            item,
            index
          ) => {

            const Icon =
              item.icon;

            return (

              <motion.div
                key={
                  item.title
                }

                initial={{
                  opacity: 0,
                  y: 20,
                }}

                animate={{
                  opacity: 1,
                  y: 0,
                }}

                transition={{
                  delay:
                    index *
                    0.06,
                }}

                whileHover={{
                  y: -4,
                }}

                className="rounded-[28px] border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-lg sm:p-5"
              >

                <div className="flex items-start justify-between">

                  <div>

                    <p className="text-xs font-medium text-slate-500 sm:text-sm">
                      {
                        item.title
                      }
                    </p>

                    <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">
                      {
                        item.value
                      }
                    </h2>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-slate-100 sm:h-14 sm:w-14">

                    <Icon
                      size={22}
                      className="text-slate-700"
                    />
                  </div>
                </div>
              </motion.div>
            );
          }
        )}
      </div>

      {/* RECENT POSTS */}
      <div className="rounded-[30px] border border-slate-200 bg-white p-4 shadow-sm sm:p-6">

        <div className="mb-5 flex items-center justify-between">

          <div>

            <h2 className="text-lg font-black text-slate-900 sm:text-xl">
              Recent Tuition Posts
            </h2>

            <p className="text-sm text-slate-500">
              Latest tuition
              enquiries created by
              you.
            </p>
          </div>
        </div>

        <RecentPosts
          posts={
            recentPosts
          }
        />
      </div>

      {/* EXTRA STATS */}
      <StatsCards
        stats={stats}
      />
    </div>
  );
}