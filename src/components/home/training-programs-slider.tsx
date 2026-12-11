"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, type LucideIcon } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from "@/components/ui/carousel";
import { usePublicLocale } from "@/context/public-locale";

export interface TrainingProgramItem {
  icon: LucideIcon;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
}

export function TrainingProgramsSlider({
  programs,
}: {
  programs: TrainingProgramItem[];
}) {
  const { isEn } = usePublicLocale();
  const [api, setApi] = useState<CarouselApi>();
  const [activeIndex, setActiveIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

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
    if (!api || isPaused || programs.length <= 1) return;
    const timer = window.setInterval(() => {
      api.scrollNext();
    }, 4200);
    return () => window.clearInterval(timer);
  }, [api, isPaused, programs.length]);

  return (
    <div
      className="mt-8 sm:mt-10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* أزرار التنقل */}
      <div className="mb-4 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => api?.scrollPrev()}
          aria-label={isEn ? "Previous program" : "البرنامج السابق"}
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
          aria-label={isEn ? "Next program" : "البرنامج التالي"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[var(--bm-orange)] hover:bg-[var(--bm-orange)]"
        >
          {isEn ? (
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
          ) : (
            <ChevronLeft aria-hidden="true" className="h-4 w-4" />
          )}
        </button>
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
      >
        <CarouselContent className="-ms-4">
          {programs.map((program) => {
            const Icon = program.icon;
            return (
              <CarouselItem
                key={program.titleAr}
                className="basis-[88%] ps-4 sm:basis-1/2 lg:basis-1/3"
              >
                <Link
                  href="/courses"
                  className="group block h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:border-[var(--bm-orange)]/60 sm:p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--bm-orange)] text-white shadow-lg shadow-[var(--bm-orange)]/20 transition-transform group-hover:scale-105">
                    <Icon aria-hidden="true" className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white group-hover:text-[var(--bm-orange)]">
                    {isEn ? program.titleEn : program.titleAr}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--bm-gray-200)]">
                    {isEn ? program.descEn : program.descAr}
                  </p>
                </Link>
              </CarouselItem>
            );
          })}
        </CarouselContent>
      </Carousel>

      {/* نقاط المؤشر */}
      {snapCount > 1 && (
        <div
          className="mt-5 flex items-center justify-center gap-2"
          role="tablist"
          aria-label={isEn ? "Training program slides" : "شرائح البرامج التدريبية"}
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
