"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import {
  markAffiliateCommissionPaid,
  setAffiliateStatus,
} from "@/lib/affiliates";
import { requirePermission } from "@/lib/admin/session";
import { fail, ok, type ActionResult } from "@/lib/cms/result";

const PATH = "/admin/affiliates";
const uuid = z.string().uuid("معرّف غير صالح.");

export async function markCommissionPaidAction(
  commissionId: unknown,
): Promise<ActionResult<null>> {
  const gate = await requirePermission("payments", "manage");
  if (!gate.ok) return gate;
  const parsed = uuid.safeParse(commissionId);
  if (!parsed.success) return fail("معرّف العمولة غير صالح.");

  const result = await markAffiliateCommissionPaid(parsed.data);
  if (!result.ok) return fail(result.error);
  revalidatePath(PATH);
  return ok(null);
}

export async function toggleAffiliateStatusAction(
  affiliateId: unknown,
  nextStatus: unknown,
): Promise<ActionResult<null>> {
  const gate = await requirePermission("payments", "manage");
  if (!gate.ok) return gate;
  const parsedId = uuid.safeParse(affiliateId);
  if (!parsedId.success) return fail("معرّف المسوق غير صالح.");
  if (nextStatus !== "active" && nextStatus !== "paused") {
    return fail("حالة غير صالحة.");
  }

  const result = await setAffiliateStatus(parsedId.data, nextStatus);
  if (!result.ok) return fail(result.error);
  revalidatePath(PATH);
  return ok(null);
}
