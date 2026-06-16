import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import {
  ArrowUpRight,
  MapPin,
  Pencil,
  Eye,
  BookOpen,
} from "lucide-react";

export default function RecentPosts({
  posts = [],
}) {

  const navigate =
    useNavigate();

  const statusColors = {
    Active:
      "bg-emerald-50 text-emerald-600",

    Pending:
      "bg-amber-50 text-amber-600",

    Closed:
      "bg-red-50 text-red-500",
  };

  return (
    <section className="rounded-[34px] border border-slate-200 bg-white p-5 shadow-sm md:p-6">

      {/* HEADER */}
      <div className="mb-6 flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-black text-slate-900">
            Recent Tuition Posts
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Recently posted
            tuition enquiries.
          </p>
        </div>

        <button
          onClick={() =>
            navigate(
              "/parent/dashboard/posts"
            )
          }
          className="flex items-center gap-2 font-semibold text-slate-700 transition hover:text-slate-900"
        >
          View All

          <ArrowUpRight
            size={18}
          />
        </button>
      </div>

      {/* EMPTY STATE */}
      {posts.length === 0 ? (

        <div className="rounded-[30px] border border-dashed border-slate-300 py-14 text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[24px] bg-slate-100">

            <BookOpen
              size={28}
              className="text-slate-500"
            />
          </div>

          <h3 className="mt-5 text-lg font-bold text-slate-900">
            No Tuition Posts Yet
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Start by posting
            your first tuition
            enquiry.
          </p>

          <button
            onClick={() =>
              navigate(
                "/post-tuition"
              )
            }
            className="mt-5 rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-800"
          >
            Post Tuition
          </button>
        </div>

      ) : (

        <div className="space-y-4">

          {posts
            .slice(0, 4)
            .map(
              (
                post,
                index
              ) => (

                <motion.div
                  key={
                    post._id ||
                    post.id
                  }
                  initial={{
                    opacity: 0,
                    y: 15,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay:
                      index *
                      0.05,
                  }}
                  whileHover={{
                    y: -2,
                  }}
                  className="rounded-[28px] border border-slate-200 p-5 transition hover:border-slate-300 hover:shadow-md"
                >

                  <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">

                    {/* LEFT */}
                    <div className="flex-1">

                      <div className="flex flex-wrap items-center gap-3">

                        <h3 className="text-xl font-bold text-slate-900">
                          {
                            post.subject
                          }
                        </h3>

                        <span
                          className={`rounded-full px-4 py-1 text-sm font-semibold ${
                            statusColors[
                              post
                                .status
                            ]
                          }`}
                        >
                          {
                            post.status
                          }
                        </span>
                      </div>

                      <p className="mt-2 text-slate-600">
                        {
                          post.classLevel
                        }{" "}
                        •{" "}
                        {
                          post.board
                        }
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-slate-500">

                        <div className="flex items-center gap-2">

                          <MapPin
                            size={16}
                          />

                          {
                            post.city
                          }
                        </div>

                        <span>
                          {
                            post.budget
                          }
                        </span>

                        <span>
                          {
                            post.responses
                          }{" "}
                          responses
                        </span>
                      </div>
                    </div>

                    {/* ACTIONS */}
                    <div className="flex flex-wrap gap-3">

                      <button className="flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 font-semibold text-slate-700 transition hover:bg-slate-100">

                        <Eye
                          size={18}
                        />

                        View
                      </button>

                      <button className="flex items-center gap-2 rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 font-semibold text-blue-600 transition hover:bg-blue-100">

                        <Pencil
                          size={18}
                        />

                        Edit
                      </button>
                    </div>
                  </div>
                </motion.div>
              )
            )}
        </div>
      )}
    </section>
  );
}