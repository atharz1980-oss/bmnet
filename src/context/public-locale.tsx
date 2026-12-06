"use client";

import { useCallback, useEffect, useState } from "react";

export type PublicLocale = "ar" | "en";

const STORAGE_KEY = "bm_public_locale";
const EVENT_NAME = "bm:locale-change";

function readStoredLocale(): PublicLocale {
  if (typeof window === "undefined") return "ar";
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "ar";
  } catch {
    return "ar";
  }
}

const DEFAULT_TITLE_AR = "بيت المصور | مركز التدريب على التصوير وصناعة المحتوى – جدة";
const DEFAULT_TITLE_EN = "Bayt Al Mosawer | Photography & Content Creation Training Center – Jeddah";

function applyDocumentLocale(locale: PublicLocale) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = locale;
  document.documentElement.dir = locale === "en" ? "ltr" : "rtl";
  if (locale === "en" && document.title === DEFAULT_TITLE_AR) {
    document.title = DEFAULT_TITLE_EN;
  } else if (locale === "ar" && document.title === DEFAULT_TITLE_EN) {
    document.title = DEFAULT_TITLE_AR;
  }
}

/**
 * خطاف خفيف لتبديل لغة الواجهة العامة (عربي RTL / إنجليزي LTR)
 * متزامن بين الهيدر والفوتر ومحتوى الصفحة دون تعديل RootLayout.
 */
export function usePublicLocale() {
  const [locale, setLocaleState] = useState<PublicLocale>("ar");

  useEffect(() => {
    const sync = () => {
      const next = readStoredLocale();
      setLocaleState(next);
      applyDocumentLocale(next);
    };

    sync();
    window.addEventListener(EVENT_NAME, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT_NAME, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const setLocale = useCallback((next: PublicLocale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* تجاهل تعذر التخزين المحلي */
    }
    applyDocumentLocale(next);
    setLocaleState(next);
    window.dispatchEvent(new Event(EVENT_NAME));
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "ar" ? "en" : "ar");
  }, [locale, setLocale]);

  return {
    locale,
    isEn: locale === "en",
    setLocale,
    toggleLocale,
  };
}
