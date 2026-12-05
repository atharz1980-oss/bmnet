/**
 * أدوات قراءة وحفظ كود المسوق على المتصفح (Client-side).
 */

export const REF_STORAGE_KEY = "bm_beauty_ref";
const REF_COOKIE_NAME = "bm_ref";
const CODE_REGEX = /^[A-Z0-9_-]{3,24}$/;

export function cleanClientRefCode(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const cleaned = raw.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
  return CODE_REGEX.test(cleaned) ? cleaned : null;
}

export function readRefCodeFromLocation(search: string): string | null {
  const params = new URLSearchParams(search);
  return cleanClientRefCode(params.get("ref"));
}

export function readActiveRefCode(search: string): string | null {
  const fromUrl = readRefCodeFromLocation(search);
  if (fromUrl) return fromUrl;
  if (typeof window === "undefined") return null;
  try {
    return cleanClientRefCode(window.localStorage.getItem(REF_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function persistRefCode(code: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(REF_STORAGE_KEY, code);
    const maxAge = 60 * 60 * 24 * 30; // 30 يوماً
    document.cookie = `${REF_COOKIE_NAME}=${encodeURIComponent(code)}; path=/; max-age=${maxAge}; SameSite=Lax`;
  } catch {
    /* تجاهل أخطاء التخزين في التصفح الخاص */
  }
}
