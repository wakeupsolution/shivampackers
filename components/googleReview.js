"use client";

import { useState } from "react";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";

import reviews from "@/app/data/reviews.json";

const GOOGLE_REVIEW_LINK =
  "https://g.page/r/CVM0CaD3aGnUEBE/review";

function GoogleLogo({ size = 25 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-15Z"
      />
      <path
        fill="#34A853"
        d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.6-5.1c-1.8 1.2-4 2-6.9 2-5.3 0-9.8-3.6-11.4-8.5H5.8v5.3C9.2 39.5 16 44 24 44Z"
      />
      <path
        fill="#FBBC05"
        d="M12.6 27.5a12 12 0 0 1 0-7v-5.3H5.8a20 20 0 0 0 0 17.6l6.8-5.3Z"
      />
      <path
        fill="#EA4335"
        d="M24 12.1c3 0 5.7 1 7.8 3.1l5.9-5.9C34.1 6 29.5 4 24 4 16 4 9.2 8.5 5.8 15.2l6.8 5.3c1.6-4.9 6.1-8.4 11.4-8.4Z"
      />
    </svg>
  );
}

export default function GoogleReviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedReviews, setExpandedReviews] = useState({});

  const totalReviews = reviews.length;

  if (!totalReviews) return null;

  const validRatings = reviews
    .map((review) => Number(review.rating))
    .filter(
      (rating) =>
        Number.isFinite(rating) && rating >= 1 && rating <= 5
    );

  const averageRating =
    validRatings.length > 0
      ? (
          validRatings.reduce((sum, rating) => sum + rating, 0) /
          validRatings.length
        ).toFixed(1)
      : null;

  const visibleReviews = Array.from({
    length: Math.min(3, totalReviews),
  }).map((_, position) => {
    return reviews[(activeIndex + position) % totalReviews];
  });

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % totalReviews);
  };

  const prevSlide = () => {
    setActiveIndex((prev) =>
      prev === 0 ? totalReviews - 1 : prev - 1
    );
  };

  const toggleReadMore = (id) => {
    setExpandedReviews((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      aria-labelledby="google-reviews-heading"
      className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
    >
      {/* BACKGROUND DECORATION */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-blue-100/50 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-orange-100/40 blur-[100px]"
      />

      <div className="relative mx-auto max-w-[1450px] px-5 lg:px-10">

        {/* SECTION HEADING */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-5 py-2">
            <GoogleLogo size={19} />

            <span className="text-xs font-bold uppercase tracking-[1.5px] text-[#04367d]">
              Google Customer Reviews
            </span>
          </div>

          <h2
            id="google-reviews-heading"
            className="text-3xl font-black text-[#082f65] sm:text-4xl lg:text-5xl"
          >
            Trusted by Our Customers
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            Real customer experiences that reflect our commitment to safe,
            reliable and stress-free relocation.
          </p>
        </div>

        {/* MAIN REVIEW LAYOUT */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[300px_1fr] lg:gap-12">

          {/* LEFT RATING PANEL */}
          <div className="flex flex-col items-center justify-center text-center">

            <div className="mb-3 text-sm font-extrabold uppercase tracking-[2px] text-[#a66b00]">
              {averageRating ? "Excellent" : "Customer Feedback"}
            </div>

            {averageRating ? (
              <>
                <div className="text-6xl font-black leading-none text-[#082f65]">
                  {averageRating}
                  <span className="text-2xl text-gray-500">/5</span>
                </div>

                <div
                  className="mt-5 flex gap-2 text-[#ffad0a]"
                  aria-label={`${averageRating} out of 5 stars`}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={29}
                      fill={
                        star <= Math.round(Number(averageRating))
                          ? "currentColor"
                          : "none"
                      }
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="mt-5 text-sm font-semibold text-gray-700">
                  Based on{" "}
                  <span className="underline underline-offset-2">
                    {validRatings.length} rated reviews
                  </span>
                </p>
              </>
            ) : (
              <>
                <div className="text-5xl font-black text-[#082f65]">
                  59
                </div>

                <p className="mt-3 text-sm font-semibold text-gray-700">
                  Customer reviews
                </p>

                <p className="mt-2 max-w-[230px] text-xs leading-6 text-gray-600">
                  Customer feedback shared about our packing and moving services.
                </p>
              </>
            )}

            {/* GOOGLE BRAND */}
            <div className="mt-9 flex items-center gap-2">
              <GoogleLogo size={36} />

              <span className="text-3xl font-extrabold tracking-tight text-[#202124]">
                Google
              </span>
            </div>

            <p className="mt-2 text-xs text-gray-600">
              Customer experiences
            </p>

            {/* NAVIGATION */}
            {totalReviews > 3 && (
              <div className="mt-9 flex items-center gap-4">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous reviews"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white text-[#082f65] shadow-sm transition hover:border-[#04367d] hover:bg-[#04367d] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#04367d] focus-visible:ring-offset-2"
                >
                  <ChevronLeft size={23} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next reviews"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-200 bg-white text-[#082f65] shadow-sm transition hover:border-[#04367d] hover:bg-[#04367d] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#04367d] focus-visible:ring-offset-2"
                >
                  <ChevronRight size={23} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* RIGHT REVIEW CARDS */}
          <div
            className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
            aria-live="polite"
            aria-label="Customer reviews"
          >
            {visibleReviews.map((review) => {
              const isExpanded = expandedReviews[review.id];

              const rating = Number(review.rating);

              const hasRating =
                Number.isFinite(rating) &&
                rating >= 1 &&
                rating <= 5;

              return (
                <article
                  key={review.id}
                  className="group flex min-h-[390px] flex-col rounded-[28px] border border-gray-100 bg-[#f5f5f5] p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_50px_rgba(0,0,0,0.09)] sm:p-7"
                >

                  {/* CUSTOMER DETAILS */}
                  <div className="flex items-center justify-between gap-3">

                    <div className="flex min-w-0 items-center gap-4">
                      {review.profileImage ? (
                        <img
                          src={review.profileImage}
                          alt={`${review.name || "Customer"} profile`}
                          width="58"
                          height="58"
                          loading="lazy"
                          decoding="async"
                          className="h-[58px] w-[58px] shrink-0 rounded-full object-cover"
                        />
                      ) : (
                        <div
                          aria-hidden="true"
                          className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-full bg-[#078bd1] text-2xl font-bold text-white"
                        >
                          {review.name?.charAt(0)?.toUpperCase() || "C"}
                        </div>
                      )}

                      <div className="min-w-0">
                        <h3 className="truncate text-base font-extrabold text-[#171717]">
                          {review.name || "Customer"}
                        </h3>

                        <p className="mt-1 text-xs text-gray-600">
                          {review.date}
                        </p>
                      </div>
                    </div>

                    <div className="shrink-0">
                      <GoogleLogo size={25} />
                    </div>
                  </div>

                  {/* STARS */}
                  <div className="mt-7 flex items-center gap-1.5">
                    {hasRating ? (
                      <>
                        <div
                          className="flex items-center gap-1"
                          aria-label={`${rating} out of 5 stars`}
                        >
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              size={19}
                              fill={
                                star <= rating
                                  ? "currentColor"
                                  : "none"
                              }
                              className="text-[#ffad0a]"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          ))}
                        </div>

                        <CheckCircle2
                          size={20}
                          aria-label="Verified review"
                          className="ml-1 fill-[#168df0] text-white"
                        />
                      </>
                    ) : (
                      <span className="text-xs font-semibold text-gray-600">
                        Customer review
                      </span>
                    )}
                  </div>

                  {/* REVIEW TEXT */}
                  <div className="mt-6 flex-1">
                    <p
                      className={`text-[15px] leading-[1.8] text-[#202124] ${
                        isExpanded ? "" : "line-clamp-5"
                      }`}
                    >
                      {review.text}
                    </p>

                    {review.text?.length > 150 && (
                      <button
                        type="button"
                        onClick={() => toggleReadMore(review.id)}
                        aria-expanded={Boolean(isExpanded)}
                        className="mt-3 inline-flex min-h-[44px] items-center text-sm font-bold text-[#04367d] transition hover:text-[#bd1117] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#04367d] focus-visible:ring-offset-2"
                      >
                        {isExpanded ? "Read less" : "Read more"}
                      </button>
                    )}
                  </div>

                  {/* CARD FOOTER */}
                  <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-5">
                    <span className="truncate text-xs font-medium text-gray-600">
                      {review.location || "Chennai"}
                    </span>

                    <span className="ml-3 shrink-0 text-xs font-bold text-[#1a5fc4]">
                      Google Review
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* BOTTOM CTA */}
        <div className="mt-14 text-center">
          <p className="mb-5 text-sm text-gray-600">
            Had a great experience with Shivam Packers and Movers Chennai?
          </p>

          <a
            href={GOOGLE_REVIEW_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#04367d] px-8 py-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#bd1117] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#04367d] focus-visible:ring-offset-2"
          >
            Write a Google Review
            <GoogleLogo size={20} />
          </a>
        </div>
      </div>
    </section>
  );
}