"use client";

import { Languages } from "lucide-react";
import { usePublicLocale } from "@/context/public-locale";
import { cn } from "@/lib/utils";

/** مفتاح تبديل لطيف بين العربية والإنجليزية في أعلى الموقع */
export function LanguageSwitch({ className }: { className?: string }) {
  const { isEn, toggleLocale } = usePublicLocale();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isEn}
      aria-label={isEn ? "Switch to Arabic" : "التبديل إلى اللغة الإنجليزية"}
      onClick={toggleLocale}
      className={cn(
        "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 text-xs font-semibold text-[var(--bm-gray-200)] transition-colors hover:border-[var(--bm-orange)]/60 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--bm-white)]",
        className,
      )}
    >
      <Languages aria-hidden="true" className="h-3.5 w-3.5 text-[var(--bm-orange)]" />
      <span className={cn(!isEn ? "text-white" : "text-[var(--bm-gray-200)]/70")}>ع</span>
      <span
        aria-hidden="true"
        className={cn(
          "relative inline-flex h-4 w-7 items-center rounded-full bg-white/15 p-0.5 transition-all",
          isEn ? "justify-end" : "justify-start",
        )}
      >
        <span className="h-3 w-3 rounded-full bg-[var(--bm-orange)] transition-transform duration-200" />
      </span>
      <span className={cn(isEn ? "text-white" : "text-[var(--bm-gray-200)]/70")}>EN</span>
    </button>
  );
}
