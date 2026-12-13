import { Star } from "lucide-react";
import { ReviewsStar3D } from "./TutorProfile3DIcons";

export default function TutorReviewsSection({ tutor = {}, sectionCopy }) {
  const reviewsList = Array.isArray(tutor?.reviews) ? tutor.reviews : [];
  const totalReviews = Number(tutor?.totalReviews || reviewsList.length || 0);
  const averageRating = Number(tutor?.averageRating || 0);

  return (
    <section
      id="reviews"
      aria-labelledby="student-reviews-heading"
      className="scroll-mt-32 rounded-2xl border border-slate-200/90 bg-white p-6 shadow-2xs sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <ReviewsStar3D className="h-11 w-11 shrink-0" />
          <div>
            <h2
              id="student-reviews-heading"
              className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
            >
              {sectionCopy?.reviewsTitle || "Student Reviews"}
            </h2>
            <p className="text-xs text-slate-500 sm:text-sm">
              Verified student and parent feedback
            </p>
          </div>
        </div>

        {totalReviews > 0 && averageRating > 0 && (
          <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-2">
            <Star className="h-4 w-4 fill-amber-400 text-amber-500" aria-hidden="true" />
            <span className="text-base font-bold text-slate-900 tabular-nums">
              {averageRating.toFixed(1)}
            </span>
            <span className="text-xs font-medium text-slate-600">
              ({totalReviews} {totalReviews === 1 ? "review" : "reviews"})
            </span>
          </div>
        )}
      </div>

      {reviewsList.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {reviewsList.map((review, index) => {
            const ratingValue = Number(review?.rating || 0);
            const reviewDate = review?.createdAt || review?.date;
            return (
              <article
                key={review?._id || review?.id || index}
                className="rounded-xl border border-slate-200/80 bg-slate-50/60 p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold text-slate-900">
                    {review?.reviewerName || review?.name || "Student / Parent"}
                  </h3>
                  {ratingValue > 0 && (
                    <div className="flex items-center gap-1 text-xs font-semibold text-slate-800">
                      <Star
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-500"
                        aria-hidden="true"
                      />
                      <span>{ratingValue.toFixed(1)}</span>
                    </div>
                  )}
                </div>

                {review?.comment && (
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                    {review.comment}
                  </p>
                )}

                {reviewDate && (
                  <p className="mt-2.5 text-xs text-slate-500">
                    {new Date(reviewDate).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-8 text-center">
          <p className="text-sm font-medium text-slate-600">
            {sectionCopy?.reviewsEmpty || "No reviews available yet."}
          </p>
        </div>
      )}
    </section>
  );
}
