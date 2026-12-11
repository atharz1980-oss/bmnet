"use client";

import { useMemo } from "react";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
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
  const marqueeItems = useMemo(() => [...programs, ...programs], [programs]);

  return (
    <div
      dir="ltr"
      className="group relative mt-8 overflow-hidden py-1 sm:mt-10"
      aria-label={isEn ? "Training programs marquee" : "شريط البرامج التدريبية"}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[var(--bm-ink)] to-transparent sm:w-16"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[var(--bm-ink)] to-transparent sm:w-16"
      />

      <div className="bm-marquee-track gap-4">
        {marqueeItems.map((program, idx) => {
          const Icon = program.icon;
          return (
            <Link
              key={`${program.titleAr}-${idx}`}
              href="/courses"
              dir={isEn ? "ltr" : "rtl"}
              className="group/card block w-[280px] shrink-0 rounded-2xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur transition-all duration-200 hover:-translate-y-1 hover:border-[var(--bm-orange)]/60 sm:w-[320px] sm:p-7 lg:w-[340px]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--bm-orange)] text-white shadow-lg shadow-[var(--bm-orange)]/20 transition-transform group-hover/card:scale-105">
                <Icon aria-hidden="true" className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-white group-hover/card:text-[var(--bm-orange)]">
                {isEn ? program.titleEn : program.titleAr}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--bm-gray-200)]">
                {isEn ? program.descEn : program.descAr}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
