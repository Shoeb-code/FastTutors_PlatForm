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
      className="scroll-mt-32 rounded-2xl border border-[#E6E2DA] bg-white p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <ReviewsStar3D className="h-11 w-11 shrink-0" />
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#B9684D]">
              Verified Feedback
            </p>
            <h2
              id="student-reviews-heading"
              className="text-xl font-bold tracking-tight text-[#192B3A] sm:text-2xl"
            >
              {sectionCopy?.reviewsTitle || "Student Reviews"}
            </h2>
          </div>
        </div>

        {totalReviews > 0 && averageRating > 0 && (
          <div className="flex items-center gap-2 rounded-full border border-[#E6E2DA] bg-[#F7F5F0] px-4 py-1.5">
            <Star className="h-4 w-4 fill-[#B9684D] text-[#B9684D]" aria-hidden="true" />
            <span className="text-base font-bold text-[#192B3A] tabular-nums">
              {averageRating.toFixed(1)}
            </span>
            <span className="text-xs font-medium text-[#65717C]">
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
                className="rounded-xl border border-[#E6E2DA] bg-[#F7F5F0]/65 p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold text-[#192B3A]">
                    {review?.reviewerName || review?.name || "Student / Parent"}
                  </h3>
                  {ratingValue > 0 && (
                    <div className="flex items-center gap-1 text-xs font-semibold text-[#192B3A]">
                      <Star
                        className="h-3.5 w-3.5 fill-[#B9684D] text-[#B9684D]"
                        aria-hidden="true"
                      />
                      <span>{ratingValue.toFixed(1)}</span>
                    </div>
                  )}
                </div>

                {review?.comment && (
                  <p className="mt-2.5 text-sm leading-relaxed text-[#192B3A]/90">
                    {review.comment}
                  </p>
                )}

                {reviewDate && (
                  <p className="mt-2.5 text-xs text-[#65717C]">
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
        <div className="mt-6 rounded-xl border border-dashed border-[#E6E2DA] bg-[#F7F5F0]/55 px-6 py-8 text-center">
          <p className="text-sm font-medium text-[#65717C]">
            {sectionCopy?.reviewsEmpty || "No reviews available yet."}
          </p>
        </div>
      )}
    </section>
  );
}
