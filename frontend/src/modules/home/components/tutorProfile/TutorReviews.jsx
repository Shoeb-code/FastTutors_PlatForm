import { motion } from "framer-motion";

import {
  Star,
  MessageCircle,
  UserCircle2,
} from "lucide-react";

export default function TutorReviews({ tutor }) {

  // Temporary dummy reviews
  const reviews = [
    {
      id: 1,
      name: "Rahul Sharma",
      rating: 5,
      comment:
        "Excellent tutor! My son's mathematics score improved significantly within two months.",
      date: "2 weeks ago",
    },
    {
      id: 2,
      name: "Priya Singh",
      rating: 4,
      comment:
        "Very patient and explains concepts clearly. Highly recommended.",
      date: "1 month ago",
    },
  ];

  return (
    <motion.section
      id="reviews"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm lg:p-7"
    >
      {/* Header */}

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">

          <div className="rounded-2xl bg-yellow-50 p-3">

            <MessageCircle
              size={22}
              className="text-yellow-600"
            />

          </div>

          <div>

            <h2 className="text-2xl font-black text-slate-900">
              Parent Reviews
            </h2>

            <p className="text-sm text-slate-500">
              Feedback from parents & students
            </p>

          </div>

        </div>

        <div className="hidden rounded-2xl bg-slate-50 px-5 py-3 md:block">

          <div className="flex items-center gap-2">

            <Star
              size={18}
              className="fill-yellow-400 text-yellow-400"
            />

            <span className="text-lg font-bold text-slate-900">
              {Number(tutor.averageRating || 0).toFixed(1)}
            </span>

            <span className="text-slate-500">
              ({tutor.totalReviews || 0})
            </span>

          </div>

        </div>

      </div>

      {/* Empty State */}

      {!reviews.length && (

        <div className="mt-8 rounded-2xl bg-slate-50 p-8 text-center">

          <MessageCircle
            size={40}
            className="mx-auto text-slate-300"
          />

          <h3 className="mt-4 text-lg font-semibold text-slate-900">
            No Reviews Yet
          </h3>

          <p className="mt-2 text-slate-500">
            Reviews will appear after students complete classes.
          </p>

        </div>

      )}

      {/* Review Cards */}

      <div className="mt-8 space-y-4">

        {reviews.map((review) => (

          <div
            key={review.id}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
          >

            <div className="flex items-start justify-between gap-4">

              <div className="flex gap-3">

                <UserCircle2
                  size={46}
                  className="text-slate-400"
                />

                <div>

                  <h3 className="font-bold text-slate-900">
                    {review.name}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {review.date}
                  </p>

                </div>

              </div>

              <div className="flex items-center gap-1">

                {Array.from({ length: review.rating }).map((_, i) => (

                  <Star
                    key={i}
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />

                ))}

              </div>

            </div>

            <p className="mt-4 leading-7 text-slate-600">
              {review.comment}
            </p>

          </div>

        ))}

      </div>

    </motion.section>
  );
}