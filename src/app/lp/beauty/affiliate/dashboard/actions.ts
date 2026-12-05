"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { BEAUTY_PATH } from "@/data/landing/beauty";
import {
  findMarketerDashboardTokenByCredentials,
  updateMarketerBankDetails,
} from "@/lib/affiliates";
import { checkRateLimit, requesterKey } from "@/lib/cms/rate-limit";

export interface MarketerLoginState {
  error: string | null;
}

export interface MarketerBankState {
  error: string | null;
  saved?: boolean;
  fieldErrors?: Partial<Record<"bankAccountName" | "bankName" | "bankAccountNumber", string>>;
}

export async function openMarketerDashboardAction(
  _previous: MarketerLoginState,
  form: FormData,
): Promise<MarketerLoginState> {
  const limit = checkRateLimit(
    requesterKey(await headers(), "marketer-dashboard-login"),
    15,
    10 * 60 * 1000,
  );
  if (!limit.allowed) {
    const minutes = Math.max(1, Math.ceil(limit.retryAfterSeconds / 60));
    return { error: `محاولات كثيرة. انتظر ${minutes} دقيقة ثم أعد المحاولة.` };
  }

  const res = await findMarketerDashboardTokenByCredentials(
    form.get("code"),
    form.get("contact"),
  );
  if (!res.ok) return { error: res.error };

  redirect(`${BEAUTY_PATH}/affiliate/dashboard?t=${encodeURIComponent(res.token)}`);
}

export async function updateMarketerBankAction(
  _previous: MarketerBankState,
  form: FormData,
): Promise<MarketerBankState> {
  const limit = checkRateLimit(
    requesterKey(await headers(), "marketer-bank-update"),
    15,
    10 * 60 * 1000,
  );
  if (!limit.allowed) {
    const minutes = Math.max(1, Math.ceil(limit.retryAfterSeconds / 60));
    return { error: `محاولات كثيرة. انتظر ${minutes} دقيقة ثم أعد المحاولة.` };
  }

  const res = await updateMarketerBankDetails({
    token: form.get("token"),
    bankAccountName: form.get("bankAccountName"),
    bankName: form.get("bankName"),
    bankAccountNumber: form.get("bankAccountNumber"),
  });

  if (!res.ok) {
    return { error: res.error, fieldErrors: res.fieldErrors };
  }

  revalidatePath(`${BEAUTY_PATH}/affiliate/dashboard`);
  return { error: null, saved: true };
}
