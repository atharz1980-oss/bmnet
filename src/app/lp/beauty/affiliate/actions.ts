"use server";

import { headers } from "next/headers";

import { registerAffiliate } from "@/lib/affiliates";
import { checkRateLimit, requesterKey } from "@/lib/cms/rate-limit";
import type { GuestField } from "@/lib/landing/guest-validation";

export interface AffiliateRegisterState {
  error: string | null;
  fieldErrors?: Partial<Record<GuestField | "preferredCode", string>>;
  result?: {
    existing: boolean;
    name: string;
    code: string;
    commissionRate: number;
    link: string;
  };
}

export async function registerBeautyAffiliateAction(
  _previous: AffiliateRegisterState,
  form: FormData,
): Promise<AffiliateRegisterState> {
  const limit = checkRateLimit(
    requesterKey(await headers(), "beauty-affiliate-register"),
    10,
    10 * 60 * 1000,
  );
  if (!limit.allowed) {
    const minutes = Math.max(1, Math.ceil(limit.retryAfterSeconds / 60));
    return { error: `محاولات كثيرة خلال وقت قصير. انتظر ${minutes} دقيقة ثم أعد المحاولة.` };
  }

  /* حقل الفخ */
  const trap = form.get("website");
  if (typeof trap === "string" && trap.trim() !== "") {
    return { error: "تعذر إتمام التسجيل." };
  }

  const res = await registerAffiliate({
    name: form.get("name"),
    phone: form.get("phone"),
    email: form.get("email"),
    preferredCode: form.get("preferredCode"),
  });

  if (!res.ok) {
    return { error: res.error, fieldErrors: res.fieldErrors };
  }

  return {
    error: null,
    result: {
      existing: res.existing,
      name: res.affiliate.name,
      code: res.affiliate.code,
      commissionRate: res.affiliate.commissionRate,
      link: res.affiliate.link,
    },
  };
}
