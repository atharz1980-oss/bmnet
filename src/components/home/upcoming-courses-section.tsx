"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  MapPin,
} from "lucide-react";
import { brandTokens } from "@/components/brand/brand-tokens";
import { Container } from "@/components/shared/container";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { getCategoryName } from "@/data/categories";
import { getPublishedCourses } from "@/data/courses";
import { usePublicLocale } from "@/context/public-locale";
import { coursePriceDisplay } from "@/lib/courses/commercial";
import { formatSeats, formatShortDate } from "@/lib/format";
import type { Course } from "@/types";

export function UpcomingCoursesSection({
  cmsCourses,
}: {
  cmsCourses?: Course[];
}) {
  const { isEn } = usePublicLocale();
  const [api, setApi] = useState<CarouselApi>();
  const [isPaused, setIsPaused] = useState(false);

  const upcomingCourses = useMemo(() => {
    const source = cmsCourses && cmsCourses.length > 0 ? cmsCourses : getPublishedCourses();
    const withSessions = source.filter(
      (c) => c.upcomingSessions && c.upcomingSessions.length > 0,
    );
    const list = withSessions.length > 0 ? withSessions : source;
    return list.slice(0, 6);
  }, [cmsCourses]);

  useEffect(() => {
    if (!api || isPaused || upcomingCourses.length <= 1) return;
    const timer = window.setInterval(() => {
      api.scrollNext();
    }, 3800);
    return () => window.clearInterval(timer);
  }, [api, isPaused, upcomingCourses.length]);

  if (upcomingCourses.length === 0) return null;

  return (
    <section
      id="upcoming-courses"
      style={brandTokens}
      aria-labelledby="upcoming-courses-title"
      className="overflow-x-clip border-t border-white/10 bg-[var(--bm-ink)] py-12 text-white sm:py-16 lg:py-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--bm-orange)]">
              {isEn ? "UPCOMING" : "قريباً"}
            </p>
            <h2
              id="upcoming-courses-title"
              className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {isEn ? "Upcoming Courses" : "الدورات القادمة"}
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--bm-gray-200)] sm:text-base">
              {isEn
                ? "Reserve your seat in our next hands-on photography and content creation cohorts."
                : "احجز مقعدك في الدفعات التدريبية القادمة في التصوير وصناعة المحتوى."}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/courses"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 text-xs font-semibold text-white transition-colors hover:border-[var(--bm-orange)] hover:bg-[var(--bm-orange)]"
            >
              <span>{isEn ? "All Courses" : "جميع الدورات"}</span>
              {isEn ? (
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              ) : (
                <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
              )}
            </Link>

            {upcomingCourses.length > 1 && (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => api?.scrollPrev()}
                  aria-label={isEn ? "Previous course" : "الدورة السابقة"}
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
                  aria-label={isEn ? "Next course" : "الدورة التالية"}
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

        <Carousel
          key={isEn ? "ltr" : "rtl"}
          setApi={setApi}
          opts={{
            direction: isEn ? "ltr" : "rtl",
            loop: upcomingCourses.length > 1,
            align: "start",
          }}
          className="mt-7 sm:mt-9"
        >
          <CarouselContent className="-ms-4">
            {upcomingCourses.map((course) => {
              const nextSession = course.upcomingSessions?.[0];
              const price = coursePriceDisplay(course);
              return (
                <CarouselItem
                  key={course.id}
                  className="basis-[85%] ps-4 sm:basis-1/2 lg:basis-1/3"
                >
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--bm-orange)]/60">
                    <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
                      <Image
                        src={course.image}
                        alt={course.imageAlt}
                        fill
                        sizes="(max-width: 640px) 88vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute end-3 top-3 rounded-full bg-black/75 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                        {getCategoryName(course.category)}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-lg font-bold leading-snug text-white group-hover:text-[var(--bm-orange)]">
                        <Link href={`/courses/${course.slug}`}>
                          {course.name}
                        </Link>
                      </h3>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--bm-gray-200)]">
                        {course.shortDescription}
                      </p>

                      <ul className="mt-4 space-y-2 text-xs text-[var(--bm-gray-200)]">
                        {nextSession ? (
                          <li className="flex items-center gap-2">
                            <CalendarDays
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0 text-[var(--bm-orange)]"
                            />
                            <span>
                              {formatShortDate(nextSession.startDate)}
                              {nextSession.seatsLeft > 0 && nextSession.seatsLeft <= 5
                                ? ` · ${isEn ? `${nextSession.seatsLeft} seats left` : `متبقي ${formatSeats(nextSession.seatsLeft)}`}`
                                : ""}
                            </span>
                          </li>
                        ) : null}
                        <li className="flex items-center gap-2">
                          <Clock3
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 text-[var(--bm-orange)]"
                          />
                          <span>
                            {course.durationDays} {isEn ? "days" : "أيام"} · {course.totalHours}{" "}
                            {isEn ? "hrs" : "ساعة"}
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <MapPin
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0 text-[var(--bm-orange)]"
                          />
                          <span className="line-clamp-1">{course.location}</span>
                        </li>
                      </ul>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                        <span className="text-base font-bold text-white">
                          {price.label}
                        </span>
                        <Link
                          href={`/courses/${course.slug}`}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[var(--bm-orange)] px-4 text-xs font-bold text-white transition-colors hover:bg-white hover:text-[var(--bm-ink)]"
                        >
                          <span>{isEn ? "Book Now" : "احجز الآن"}</span>
                          {isEn ? (
                            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                          ) : (
                            <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
                          )}
                        </Link>
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </Carousel>
      </Container>
    </section>
  );
}
