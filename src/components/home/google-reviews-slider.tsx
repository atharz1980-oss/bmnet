"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, ExternalLink, Star } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { usePublicLocale } from "@/context/public-locale";

export interface ReviewSlideItem {
  id: string;
  initial: string;
  name: string;
  role: string;
  quote: string;
  rating?: number;
  relativeTime?: string;
}

interface GoogleReviewsApiPayload {
  configured: boolean;
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string | null;
  reviews?: {
    id: string;
    author: string;
    initial: string;
    rating: number;
    relativeTime: string;
    quote: string;
  }[];
}

const GOOGLE_REVIEWS_FALLBACK_URL =
  "https://www.google.com/search?q=%D8%A8%D9%8A%D8%AA+%D8%A7%D9%84%D9%85%D8%B5%D9%88%D8%B1+%D8%AC%D8%AF%D8%A9";

function GoogleMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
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

function StarRow({ count = 5 }: { count?: number }) {
  const filled = Math.max(1, Math.min(5, Math.round(count)));
  return (
    <div className="flex items-center gap-0.5" aria-label={`${filled} / 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={`h-4 w-4 ${
            i < filled ? "fill-[#FBBC05] text-[#FBBC05]" : "text-white/20"
          }`}
        />
      ))}
    </div>
  );
}

export function GoogleReviewsSlider({
  title,
  fallbackItems,
}: {
  title: string;
  fallbackItems: ReviewSlideItem[];
}) {
  const { isEn } = usePublicLocale();
  const [api, setApi] = useState<CarouselApi>();
  const [activeIndex, setActiveIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [googleData, setGoogleData] = useState<GoogleReviewsApiPayload | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/google-reviews")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GoogleReviewsApiPayload | null) => {
        if (active && data?.configured && data.reviews && data.reviews.length > 0) {
          setGoogleData(data);
        }
      })
      .catch(() => {
        /* تجاهل فشل الشبكة والاعتماد على المراجعات الافتراضية */
      });
    return () => {
      active = false;
    };
  }, []);

  const slides: ReviewSlideItem[] = useMemo(() => {
    if (googleData?.configured && googleData.reviews && googleData.reviews.length > 0) {
      return googleData.reviews.map((r) => ({
        id: r.id,
        initial: r.initial,
        name: r.author,
        role: r.relativeTime
          ? `${isEn ? "Google Review" : "تقييم جوجل"} · ${r.relativeTime}`
          : isEn
            ? "Google Review"
            : "تقييم جوجل",
        quote: r.quote,
        rating: r.rating,
        relativeTime: r.relativeTime,
      }));
    }
    return fallbackItems;
  }, [fallbackItems, googleData, isEn]);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => {
      setActiveIndex(api.selectedScrollSnap());
      setSnapCount(api.scrollSnapList().length);
    };
    onSelect();
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
      api.off("reInit", onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api || isPaused || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      api.scrollNext();
    }, 5500);
    return () => window.clearInterval(timer);
  }, [api, isPaused, slides.length]);

  const ratingValue = googleData?.rating ? googleData.rating.toFixed(1) : "4.9";
  const googleLink = googleData?.googleMapsUri || GOOGLE_REVIEWS_FALLBACK_URL;

  return (
    <div
      className="mt-14 sm:mt-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* ترويسة القسم مع شارة جوجل وأزرار التنقل */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-white">
            <GoogleMark className="h-4 w-4 shrink-0" />
            <span>{isEn ? "Google Reviews" : "تقييمات جوجل"}</span>
            <span className="font-bold text-[#FBBC05]" dir="ltr">
              {ratingValue}
            </span>
            <StarRow count={5} />
          </div>

          <h3 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {title}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={googleLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 text-xs font-semibold text-[var(--bm-gray-200)] transition-colors hover:border-[var(--bm-orange)]/60 hover:bg-white/10 hover:text-white"
          >
            <GoogleMark className="h-3.5 w-3.5 shrink-0" />
            <span>{isEn ? "View on Google" : "عرض على جوجل"}</span>
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>

          {slides.length > 1 && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => api?.scrollPrev()}
                aria-label={isEn ? "Previous review" : "التقييم السابق"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[var(--bm-orange)] hover:bg-[var(--bm-orange)]"
              >
                {isEn ? (
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => api?.scrollNext()}
                aria-label={isEn ? "Next review" : "التقييم التالي"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[var(--bm-orange)] hover:bg-[var(--bm-orange)]"
              >
                {isEn ? (
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                ) : (
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* السلايدر */}
      <Carousel
        key={isEn ? "ltr" : "rtl"}
        setApi={setApi}
        opts={{
          direction: isEn ? "ltr" : "rtl",
          loop: true,
          align: "start",
        }}
        className="mt-6 sm:mt-8"
      >
        <CarouselContent className="-ms-4">
          {slides.map((item) => (
            <CarouselItem
              key={item.id}
              className="ps-4 md:basis-1/2 lg:basis-1/3"
            >
              <article className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition-colors hover:border-[var(--bm-orange)]/40 sm:p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <StarRow count={item.rating ?? 5} />
                    <GoogleMark className="h-4 w-4 shrink-0 opacity-85" />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--bm-gray-100)] sm:text-base">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--bm-orange)] text-sm font-bold text-white">
                    {item.initial}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-white">
                      {item.name}
                    </p>
                    <p className="truncate text-xs text-[var(--bm-gray-200)]">
                      {item.role}
                    </p>
                  </div>
                </div>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      {/* نقاط المؤشر */}
      {snapCount > 1 && (
        <div
          className="mt-5 flex items-center justify-center gap-2"
          role="tablist"
          aria-label={isEn ? "Review slides" : "شرائح الآراء"}
        >
          {Array.from({ length: snapCount }).map((_, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={isEn ? `Slide ${idx + 1}` : `الشريحة ${idx + 1}`}
                onClick={() => api?.scrollTo(idx)}
                className={`h-2 rounded-full transition-all ${
                  active
                    ? "w-7 bg-[var(--bm-orange)]"
                    : "w-2 bg-white/25 hover:bg-white/45"
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
