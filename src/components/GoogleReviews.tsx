import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Star } from 'lucide-react';
import googleReviewsData from '../data/googleReviews.json';

export interface GoogleReviewItem {
  id: string;
  author: string;
  initials: string;
  location: string;
  service: string;
  rating: number;
  date: string;
  quote: string;
}

export interface GoogleReviewsProps {
  reviews?: GoogleReviewItem[];
  rating?: number;
  ratingDisplay?: string;
  googleReviewsUrl?: string;
  leaveReviewUrl?: string;
}

function GoogleMarkIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function StarRow({ count, sizeClass = 'w-4 h-4' }: { count: number; sizeClass?: string }) {
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, idx) => (
        <Star
          key={idx}
          className={`${sizeClass} fill-[#ffb000] text-[#ffb000]`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function GoogleReviews({
  reviews = googleReviewsData.reviews,
  rating = googleReviewsData.summary.rating,
  ratingDisplay = googleReviewsData.summary.ratingDisplay,
  googleReviewsUrl = googleReviewsData.summary.googleReviewsUrl,
  leaveReviewUrl = googleReviewsData.summary.leaveReviewUrl,
}: GoogleReviewsProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [activeDot, setActiveDot] = useState(0);

  const handleScrollByCard = (direction: 'prev' | 'next') => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const firstCard = container.querySelector<HTMLElement>('[data-review-card="true"]');
    const step = firstCard ? firstCard.offsetWidth + 24 : 380;

    container.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const handleContainerScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const firstCard = container.querySelector<HTMLElement>('[data-review-card="true"]');
    const step = firstCard ? firstCard.offsetWidth + 24 : 380;
    const index = Math.round(container.scrollLeft / step);
    setActiveDot(Math.max(0, Math.min(reviews.length - 1, index)));
  };

  return (
    <section
      className="bg-white py-14 sm:py-16 lg:py-20 border-b border-slate-200"
      aria-labelledby="google-reviews-heading"
    >
      {/*
        PRODUCTION SEO / PHP CONVERSION PLACEHOLDER:
        Inject dynamic LocalBusiness + AggregateRating + Review JSON-LD structured data here in PHP
        (populated from the cached Google Places API JSON feed):
        <script type="application/ld+json">
        {
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Quantico Security Solutions (Pty) Ltd",
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "5.0",
            "reviewCount": "5"
          },
          "review": [ ...mapped from cached Google Places reviews... ]
        }
        </script>
      */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Section Header + Google Summary Badge */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-sm font-bold tracking-wider uppercase text-[#0e4da4]">
              {googleReviewsData.eyebrow}
            </p>
            <h2
              id="google-reviews-heading"
              className="text-3xl sm:text-4xl font-extrabold text-[#082452] tracking-tight text-balance"
            >
              {googleReviewsData.heading}
            </h2>
          </div>

          {/* Summary Badge */}
          <div className="bg-[#f4f8fc] border border-slate-200 rounded-xl p-4 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-lg bg-white border border-slate-200 flex items-center justify-center shadow-2xs shrink-0">
                <GoogleMarkIcon className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-extrabold text-[#082452] tabular-nums">
                    {ratingDisplay}
                  </span>
                  <StarRow count={Math.round(rating)} sizeClass="w-4 h-4" />
                </div>
                <p className="text-sm font-semibold text-slate-600">
                  Google Rating · Top 5 Reviews
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:border-l sm:border-slate-200 sm:pl-4">
              <a
                href={googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#082452] hover:bg-[#0e4da4] px-4 py-2 text-sm font-bold text-white transition-colors"
              >
                <span>Read all reviews on Google</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href={leaveReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white hover:border-[#082452] hover:bg-slate-50 px-4 py-2 text-sm font-bold text-[#082452] transition-colors"
              >
                Leave a Review
              </a>
            </div>
          </div>
        </div>

        {/* 3-Column Desktop Carousel / Mobile Swipeable Track */}
        <div className="relative space-y-5">
          <div
            ref={scrollContainerRef}
            onScroll={handleContainerScroll}
            className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-2 scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {reviews.map((review) => (
              <article
                key={review.id}
                data-review-card="true"
                className="w-[86%] sm:w-[calc(50%-12px)] lg:w-[calc((100%-48px)/3)] shrink-0 snap-start bg-white rounded-xl border border-slate-200 p-6 shadow-xs hover:border-[#082452] transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-4">
                  {/* Top row: Avatar, Name/Date, and Google 'G' attribution */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-11 h-11 rounded-full bg-[#082452] text-white font-extrabold text-sm flex items-center justify-center shrink-0"
                        aria-hidden="true"
                      >
                        {review.initials}
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-extrabold text-[#082452] truncate">
                          {review.author}
                        </h3>
                        <p className="text-sm text-slate-600">{review.date}</p>
                      </div>
                    </div>

                    <span
                      className="w-7 h-7 rounded-full bg-[#f4f8fc] border border-slate-200 flex items-center justify-center shrink-0"
                      title="Verified Google Review"
                    >
                      <GoogleMarkIcon className="w-4 h-4" />
                    </span>
                  </div>

                  {/* 5 Gold Stars */}
                  <StarRow count={review.rating} sizeClass="w-4 h-4" />

                  {/* Review Quote */}
                  <blockquote className="text-base text-slate-700 leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                </div>

                {/* Footer meta */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2 text-sm">
                  <span className="font-bold text-[#0e4da4]">{review.service}</span>
                  <span className="text-slate-600">{review.location}</span>
                </div>
              </article>
            ))}
          </div>

          {/* Navigation Controls & Progress Indicator */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2" role="group" aria-label="Review carousel position">
              {reviews.map((review, index) => (
                <button
                  key={review.id}
                  type="button"
                  aria-label={`View review ${index + 1} of ${reviews.length}`}
                  onClick={() => {
                    const container = scrollContainerRef.current;
                    if (!container) return;
                    const firstCard = container.querySelector<HTMLElement>('[data-review-card="true"]');
                    const step = firstCard ? firstCard.offsetWidth + 24 : 380;
                    container.scrollTo({ left: step * index, behavior: 'smooth' });
                  }}
                  className={`h-2 rounded-sm transition-all cursor-pointer ${
                    index === activeDot ? 'w-7 bg-[#082452]' : 'w-3 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleScrollByCard('prev')}
                aria-label="Previous Google reviews"
                className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white text-[#082452] hover:bg-[#f4f8fc] hover:border-[#082452] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollByCard('next')}
                aria-label="Next Google reviews"
                className="w-11 h-11 inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white text-[#082452] hover:bg-[#f4f8fc] hover:border-[#082452] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
