"use client";

import { useEffect } from "react";
import { persistRefCode, readRefCodeFromLocation } from "@/lib/affiliates/client";

/**
 * يلتقط معامل ?ref=CODE عند دخول الزائر لصفحة الورشة:
 * - يحفظه في localStorage + Cookie لمدة 30 يوماً
 * - يسجّل زيارة واحدة لكل جلسة عبر /api/affiliates/visit
 */
export function AffiliateTracker() {
  useEffect(() => {
    const code = readRefCodeFromLocation(window.location.search);
    if (!code) return;

    persistRefCode(code);

    const sessionKey = `bm_ref_visited_${code}`;
    try {
      if (window.sessionStorage.getItem(sessionKey)) return;
      window.sessionStorage.setItem(sessionKey, "1");
    } catch {
      /* تجاهل أخطاء sessionStorage */
    }

    fetch("/api/affiliates/visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
      keepalive: true,
    }).catch(() => {
      /* لا نُعطّل تجربة الزائر إن فشل التتبع */
    });
  }, []);

  return null;
}
