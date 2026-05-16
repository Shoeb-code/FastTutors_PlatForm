// src/modules/tutors/components/TutorReviews.jsx

import {
    Star,
    MessageSquare,
  } from "lucide-react";
  
  export default function TutorReviews({
    reviews = [],
    averageRating = 4.9,
    totalReviews = 0,
  }) {
    return (
      <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
  
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-amber-50 p-3">
              <MessageSquare
                size={22}
                className="text-amber-500"
              />
            </div>
  
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Student Reviews
              </h2>
  
              <p className="text-sm text-slate-500">
                Feedback from students
              </p>
            </div>
          </div>
  
          {/* Rating Summary */}
          <div className="text-right">
            <div className="flex items-center justify-end gap-1">
              <Star
                size={18}
                className="fill-amber-400 text-amber-400"
              />
  
              <span className="text-lg font-bold text-slate-900">
                {averageRating}
              </span>
            </div>
  
            <p className="text-sm text-slate-500">
              {totalReviews} reviews
            </p>
          </div>
        </div>
  
        {/* Empty State */}
        {!reviews.length ? (
          <div className="rounded-3xl border border-dashed border-slate-200 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
              <MessageSquare
                size={28}
                className="text-slate-400"
              />
            </div>
  
            <h3 className="mt-4 text-lg font-semibold text-slate-800">
              No reviews yet
            </h3>
  
            <p className="mt-1 text-sm text-slate-500">
              Student feedback will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4 max-h-[420px] overflow-y-auto pr-2">
            {reviews.map(
              (review) => (
                <div
                  key={review.id}
                  className="rounded-[28px] border border-slate-200 bg-slate-50 p-5 transition hover:border-slate-300 hover:bg-white"
                >
                  {/* Top */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
  
                      {/* Avatar */}
                      <img
                        src={
                          review.avatar ||
                          `https://ui-avatars.com/api/?name=${review.studentName}`
                        }
                        alt={
                          review.studentName
                        }
                        className="h-14 w-14 rounded-full object-cover"
                      />
  
                      {/* Name */}
                      <div>
                        <h3 className="font-semibold text-slate-900">
                          {
                            review.studentName
                          }
                        </h3>
  
                        <p className="text-sm text-slate-500">
                          {
                            review.subject
                          }
                        </p>
                      </div>
                    </div>
  
                    {/* Rating */}
                    <div className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1">
                      <Star
                        size={16}
                        className="fill-amber-400 text-amber-400"
                      />
  
                      <span className="text-sm font-semibold text-slate-800">
                        {
                          review.rating
                        }
                      </span>
                    </div>
                  </div>
  
                  {/* Review */}
                  <p className="mt-4 leading-relaxed text-slate-600">
                    {
                      review.comment
                    }
                  </p>
  
                  {/* Date */}
                  <div className="mt-4 text-xs text-slate-400">
                    {
                      review.date
                    }
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </div>
    );
  }