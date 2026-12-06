import { NextResponse } from "next/server";

import { resolveRecoveryOrigin } from "@/lib/auth/recovery";
import { safeInternalNext } from "@/lib/cms/result";
import { revalidateCommunity } from "@/lib/community/revalidate";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

/**
 * مهبط عودة Google OAuth عبر Supabase PKCE:
 * يبدّل رمز `code` بجلسة كوكيز خادمية ثم يعيد المستخدم إلى `next` أو `/community`.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const origin = resolveRecoveryOrigin(url.origin);
  const nextPath = safeInternalNext(url.searchParams.get("next")) ?? "/community";
  const code = url.searchParams.get("code");
  const oauthError = url.searchParams.get("error");

  if (oauthError || !code) {
    const failUrl = new URL("/community/login", origin);
    failUrl.searchParams.set("oauth_error", "1");
    return NextResponse.redirect(failUrl);
  }

  try {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) {
      const failUrl = new URL("/community/login", origin);
      failUrl.searchParams.set("oauth_error", "1");
      return NextResponse.redirect(failUrl);
    }

    revalidateCommunity();
    return NextResponse.redirect(new URL(nextPath, origin));
  } catch {
    const failUrl = new URL("/community/login", origin);
    failUrl.searchParams.set("oauth_error", "1");
    return NextResponse.redirect(failUrl);
  }
}
