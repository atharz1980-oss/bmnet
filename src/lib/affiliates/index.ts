import "server-only";

/**
 * نظام التسويق بالعمولة (Affiliate System) — ورشة البيوتي
 *
 * - تسجيل المسوقين وإنشاء كود إحالة فريد (?ref=CODE)
 * - تتبع الزيارات القادمة من رابط المسوق
 * - ربط الطلب المؤكد بالمسوق وحساب عمولة 10% تلقائياً عند إتمام الدفع
 * - استعلامات وتحديثات لوحة التحكم (/admin/affiliates)
 */

import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

import { BEAUTY_PATH } from "@/data/landing/beauty";
import { siteConfig } from "@/data/site";
import { validateGuestContact, type GuestField } from "@/lib/landing/guest-validation";
import { getServiceSupabase } from "@/lib/supabase/service";

export const AFFILIATE_DEFAULT_RATE = 10;

const CODE_REGEX = /^[A-Z0-9_-]{3,24}$/;

export interface AffiliateRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  code: string;
  commissionRate: number;
  status: "active" | "paused";
  visitsCount: number;
  bankAccountName: string | null;
  bankName: string | null;
  bankAccountNumber: string | null;
  createdAt: string;
}

export interface AffiliateWithStats extends AffiliateRecord {
  link: string;
  totalOrdersCount: number;
  paidOrdersCount: number;
  totalSalesHalalas: number;
  totalCommissionHalalas: number;
  pendingCommissionHalalas: number;
  paidCommissionHalalas: number;
}

export interface AffiliateCommissionView {
  id: string;
  affiliateId: string;
  affiliateName: string;
  affiliateCode: string;
  orderId: string;
  customerName: string;
  customerPhone: string;
  workshopSlug: string;
  orderAmountHalalas: number;
  commissionRate: number;
  commissionAmountHalalas: number;
  status: "pending" | "paid" | "cancelled";
  paidAt: string | null;
  createdAt: string;
}

export function normalizeAffiliateCode(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const cleaned = raw.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
  return CODE_REGEX.test(cleaned) ? cleaned : null;
}

export function buildAffiliateLink(code: string): string {
  const url = new URL(BEAUTY_PATH, siteConfig.url);
  url.searchParams.set("ref", code);
  return url.toString();
}

function dashboardSecret(): string {
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!secret) throw new Error("SUPABASE_SECRET_KEY missing");
  return secret;
}

export function createAffiliateDashboardToken(affiliateId: string): string {
  const sig = createHmac("sha256", dashboardSecret())
    .update(`affiliate-dash:${affiliateId}`)
    .digest("base64url")
    .slice(0, 24);
  return `${affiliateId}.${sig}`;
}

export function verifyAffiliateDashboardToken(token: string): string | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [affiliateId, sig] = parts;
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(affiliateId)) {
    return null;
  }
  const expected = createAffiliateDashboardToken(affiliateId).split(".")[1];
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  return affiliateId;
}

export function buildAffiliateDashboardUrl(affiliateId: string): string {
  const url = new URL(`${BEAUTY_PATH}/affiliate/dashboard`, siteConfig.url);
  url.searchParams.set("t", createAffiliateDashboardToken(affiliateId));
  return url.toString();
}

function generateFallbackCode(name: string): string {
  const ascii = name
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 6);
  const suffix = randomBytes(2).toString("hex").toUpperCase();
  const base = ascii.length >= 3 ? ascii : "BM";
  return `${base}${suffix}`;
}

export type AffiliateFormField =
  | GuestField
  | "preferredCode"
  | "bankAccountName"
  | "bankName"
  | "bankAccountNumber";

export type RegisterAffiliateResult =
  | {
      ok: true;
      existing: boolean;
      affiliate: {
        id: string;
        name: string;
        code: string;
        commissionRate: number;
        link: string;
        dashboardUrl: string;
      };
    }
  | {
      ok: false;
      error: string | null;
      fieldErrors?: Partial<Record<AffiliateFormField, string>>;
    };

/**
 * يسجّل مسوقاً جديداً أو يُرجع بيانات المسوق القائم إذا كان مسجلاً بنفس البريد أو الجوال.
 */
export async function registerAffiliate(input: {
  name: unknown;
  phone: unknown;
  email: unknown;
  preferredCode?: unknown;
  bankAccountName?: unknown;
  bankName?: unknown;
  bankAccountNumber?: unknown;
}): Promise<RegisterAffiliateResult> {
  const parsed = validateGuestContact({
    name: input.name,
    phone: input.phone,
    email: input.email,
  });
  const fieldErrors: Partial<Record<AffiliateFormField, string>> = parsed.ok
    ? {}
    : { ...parsed.errors };

  const bankAccountName =
    typeof input.bankAccountName === "string" ? input.bankAccountName.trim() : "";
  const bankName = typeof input.bankName === "string" ? input.bankName.trim() : "";
  const bankAccountNumber =
    typeof input.bankAccountNumber === "string"
      ? input.bankAccountNumber.trim().replace(/\s+/g, " ")
      : "";

  if (bankAccountName.length < 3) {
    fieldErrors.bankAccountName = "يرجى كتابة الاسم الثلاثي أو الرباعي كما هو في البنك.";
  }
  if (bankName.length < 2) {
    fieldErrors.bankName = "يرجى كتابة اسم البنك (مثال: بنك الراجحي).";
  }
  if (bankAccountNumber.replace(/\s+/g, "").length < 8) {
    fieldErrors.bankAccountNumber = "يرجى إدخال رقم الحساب البنكي أو الآيبان (IBAN) بشكل صحيح.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, error: null, fieldErrors };
  }
  if (!parsed.ok) {
    return { ok: false, error: null, fieldErrors: parsed.errors };
  }

  const rawPreferred = typeof input.preferredCode === "string" ? input.preferredCode.trim() : "";
  let preferredCode: string | null = null;
  if (rawPreferred !== "") {
    preferredCode = normalizeAffiliateCode(rawPreferred);
    if (!preferredCode) {
      return {
        ok: false,
        error: null,
        fieldErrors: {
          preferredCode: "الكود يجب أن يكون من 3 إلى 24 حرفاً/رقماً إنجليزياً فقط (مثل: SARA10).",
        },
      };
    }
  }

  const svc = getServiceSupabase();

  /* إذا كان المسوق مسجلاً مسبقاً بنفس البريد أو الجوال نعيد كوده الحالي */
  for (const [col, val] of [
    ["email", parsed.contact.email],
    ["phone", parsed.contact.phone],
  ] as const) {
    const { data: existing } = await svc
      .from("affiliates")
      .select("id, name, code, commission_rate")
      .eq(col, val)
      .limit(1)
      .maybeSingle();
    if (existing) {
      await svc
        .from("affiliates")
        .update({
          bank_account_name: bankAccountName,
          bank_name: bankName,
          bank_account_number: bankAccountNumber,
        })
        .eq("id", existing.id);
      return {
        ok: true,
        existing: true,
        affiliate: {
          id: existing.id,
          name: existing.name,
          code: existing.code,
          commissionRate: Number(existing.commission_rate),
          link: buildAffiliateLink(existing.code),
          dashboardUrl: buildAffiliateDashboardUrl(existing.id),
        },
      };
    }
  }

  /* التحقق من توفر الكود المفضّل أو توليد كود فريد */
  let code = preferredCode ?? generateFallbackCode(parsed.contact.name);
  if (preferredCode) {
    const { data: taken } = await svc
      .from("affiliates")
      .select("id")
      .eq("code", preferredCode)
      .maybeSingle();
    if (taken) {
      return {
        ok: false,
        error: null,
        fieldErrors: {
          preferredCode: "هذا الكود مستخدم بالفعل. اختر كوداً آخر أو اتركه فارغاً للتوليد التلقائي.",
        },
      };
    }
  } else {
    for (let attempt = 0; attempt < 5; attempt++) {
      const { data: taken } = await svc
        .from("affiliates")
        .select("id")
        .eq("code", code)
        .maybeSingle();
      if (!taken) break;
      code = generateFallbackCode(parsed.contact.name);
    }
  }

  const { data: created, error } = await svc
    .from("affiliates")
    .insert({
      name: parsed.contact.name,
      phone: parsed.contact.phone,
      email: parsed.contact.email,
      code,
      commission_rate: AFFILIATE_DEFAULT_RATE,
      status: "active",
      bank_account_name: bankAccountName,
      bank_name: bankName,
      bank_account_number: bankAccountNumber,
    })
    .select("id, name, code, commission_rate")
    .maybeSingle();

  if (error || !created) {
    return { ok: false, error: "تعذر إنشاء حساب المسوق حالياً. حاول مرة أخرى." };
  }

  return {
    ok: true,
    existing: false,
    affiliate: {
      id: created.id,
      name: created.name,
      code: created.code,
      commissionRate: Number(created.commission_rate),
      link: buildAffiliateLink(created.code),
      dashboardUrl: buildAffiliateDashboardUrl(created.id),
    },
  };
}

export async function resolveActiveAffiliate(
  rawCode: unknown,
): Promise<{ id: string; code: string; commissionRate: number } | null> {
  const code = normalizeAffiliateCode(rawCode);
  if (!code) return null;
  const { data, error } = await getServiceSupabase()
    .from("affiliates")
    .select("id, code, commission_rate, status")
    .eq("code", code)
    .eq("status", "active")
    .maybeSingle();
  if (error || !data) return null;
  return {
    id: data.id,
    code: data.code,
    commissionRate: Number(data.commission_rate),
  };
}

export async function trackAffiliateVisit(rawCode: unknown): Promise<boolean> {
  const code = normalizeAffiliateCode(rawCode);
  if (!code) return false;
  const svc = getServiceSupabase();
  const { data } = await svc
    .from("affiliates")
    .select("id, visits_count")
    .eq("code", code)
    .eq("status", "active")
    .maybeSingle();
  if (!data) return false;
  const { error } = await svc
    .from("affiliates")
    .update({ visits_count: (data.visits_count ?? 0) + 1 })
    .eq("id", data.id);
  return !error;
}

/**
 * يسجّل عمولة المسوق تلقائياً عند اكتمال دفع الطلب (idempotent عبر order_id unique).
 */
export async function recordAffiliateCommissionForOrder(orderId: string): Promise<void> {
  const svc = getServiceSupabase();
  const { data: order } = await svc
    .from("workshop_orders")
    .select("id, workshop_slug, status, paid_amount, affiliate_id")
    .eq("id", orderId)
    .maybeSingle();

  const row = order as {
    id: string;
    workshop_slug: string;
    status: string;
    paid_amount: number;
    affiliate_id: string | null;
  } | null;

  if (!row || !row.affiliate_id || row.status !== "paid" || row.paid_amount <= 0) return;

  const { data: affiliate } = await svc
    .from("affiliates")
    .select("id, commission_rate")
    .eq("id", row.affiliate_id)
    .maybeSingle();

  const rate = affiliate ? Number(affiliate.commission_rate) : AFFILIATE_DEFAULT_RATE;
  const commissionAmount = Math.round((row.paid_amount * rate) / 100);

  await svc.from("affiliate_commissions").upsert(
    {
      affiliate_id: row.affiliate_id,
      order_id: row.id,
      workshop_slug: row.workshop_slug,
      order_amount: row.paid_amount,
      commission_rate: rate,
      commission_amount: commissionAmount,
      status: "pending",
    },
    { onConflict: "order_id", ignoreDuplicates: true },
  );
}

export async function cancelAffiliateCommissionForOrder(orderId: string): Promise<void> {
  await getServiceSupabase()
    .from("affiliate_commissions")
    .update({ status: "cancelled" })
    .eq("order_id", orderId)
    .eq("status", "pending");
}

export async function listAffiliatesWithStats(): Promise<AffiliateWithStats[]> {
  const svc = getServiceSupabase();
  const [{ data: affiliates }, { data: commissions }, { data: orders }] = await Promise.all([
    svc.from("affiliates").select("*").order("created_at", { ascending: false }),
    svc.from("affiliate_commissions").select("affiliate_id, order_amount, commission_amount, status"),
    svc.from("workshop_orders").select("id, affiliate_id, status").not("affiliate_id", "is", null),
  ]);

  const orderCounts = new Map<string, { total: number; paid: number }>();
  for (const o of (orders ?? []) as Array<{ affiliate_id: string | null; status: string }>) {
    if (!o.affiliate_id) continue;
    const cur = orderCounts.get(o.affiliate_id) ?? { total: 0, paid: 0 };
    cur.total += 1;
    if (o.status === "paid") cur.paid += 1;
    orderCounts.set(o.affiliate_id, cur);
  }

  const commStats = new Map<
    string,
    { sales: number; totalComm: number; pendingComm: number; paidComm: number }
  >();
  for (const c of commissions ?? []) {
    if (c.status === "cancelled") continue;
    const cur = commStats.get(c.affiliate_id) ?? {
      sales: 0,
      totalComm: 0,
      pendingComm: 0,
      paidComm: 0,
    };
    cur.sales += c.order_amount;
    cur.totalComm += c.commission_amount;
    if (c.status === "paid") cur.paidComm += c.commission_amount;
    else cur.pendingComm += c.commission_amount;
    commStats.set(c.affiliate_id, cur);
  }

  return (affiliates ?? []).map((a) => {
    const oc = orderCounts.get(a.id) ?? { total: 0, paid: 0 };
    const cs = commStats.get(a.id) ?? { sales: 0, totalComm: 0, pendingComm: 0, paidComm: 0 };
    return {
      id: a.id,
      name: a.name,
      phone: a.phone,
      email: a.email,
      code: a.code,
      commissionRate: Number(a.commission_rate),
      status: a.status === "paused" ? "paused" : "active",
      visitsCount: a.visits_count ?? 0,
      bankAccountName: a.bank_account_name ?? null,
      bankName: a.bank_name ?? null,
      bankAccountNumber: a.bank_account_number ?? null,
      createdAt: a.created_at,
      link: buildAffiliateLink(a.code),
      totalOrdersCount: oc.total,
      paidOrdersCount: oc.paid,
      totalSalesHalalas: cs.sales,
      totalCommissionHalalas: cs.totalComm,
      pendingCommissionHalalas: cs.pendingComm,
      paidCommissionHalalas: cs.paidComm,
    };
  });
}

export async function listAffiliateCommissions(limit = 300): Promise<AffiliateCommissionView[]> {
  const svc = getServiceSupabase();
  const { data: commissions } = await svc
    .from("affiliate_commissions")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (!commissions || commissions.length === 0) return [];

  const affiliateIds = Array.from(new Set(commissions.map((c) => c.affiliate_id)));
  const orderIds = Array.from(new Set(commissions.map((c) => c.order_id)));

  const [{ data: affiliates }, { data: orders }] = await Promise.all([
    svc.from("affiliates").select("id, name, code").in("id", affiliateIds),
    svc.from("workshop_orders").select("id, customer_name, phone").in("id", orderIds),
  ]);

  const affiliateMap = new Map((affiliates ?? []).map((a) => [a.id, a]));
  const orderMap = new Map(
    ((orders ?? []) as Array<{ id: string; customer_name: string; phone: string }>).map((o) => [
      o.id,
      o,
    ]),
  );

  return commissions.map((c) => {
    const aff = affiliateMap.get(c.affiliate_id);
    const ord = orderMap.get(c.order_id);
    return {
      id: c.id,
      affiliateId: c.affiliate_id,
      affiliateName: aff?.name ?? "—",
      affiliateCode: aff?.code ?? "—",
      orderId: c.order_id,
      customerName: ord?.customer_name ?? "—",
      customerPhone: ord?.phone ?? "",
      workshopSlug: c.workshop_slug,
      orderAmountHalalas: c.order_amount,
      commissionRate: Number(c.commission_rate),
      commissionAmountHalalas: c.commission_amount,
      status: c.status === "paid" ? "paid" : c.status === "cancelled" ? "cancelled" : "pending",
      paidAt: c.paid_at,
      createdAt: c.created_at,
    };
  });
}

export async function markAffiliateCommissionPaid(
  commissionId: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const { data } = await getServiceSupabase()
    .from("affiliate_commissions")
    .update({ status: "paid", paid_at: new Date().toISOString() })
    .eq("id", commissionId)
    .eq("status", "pending")
    .select("id");
  return (data ?? []).length === 1
    ? { ok: true }
    : { ok: false, error: "العمولة ليست بانتظار الصرف أو تم صرفها مسبقاً." };
}

export async function setAffiliateStatus(
  affiliateId: string,
  status: "active" | "paused",
): Promise<{ ok: true } | { ok: false; error: string }> {
  const { data } = await getServiceSupabase()
    .from("affiliates")
    .update({ status })
    .eq("id", affiliateId)
    .select("id");
  return (data ?? []).length === 1
    ? { ok: true }
    : { ok: false, error: "تعذر تحديث حالة المسوق." };
}

export interface MarketerDashboardData {
  id: string;
  name: string;
  code: string;
  link: string;
  dashboardUrl: string;
  commissionRate: number;
  status: "active" | "paused";
  visitsCount: number;
  paidOrdersCount: number;
  pendingCommissionHalalas: number;
  paidCommissionHalalas: number;
  bankAccountName: string | null;
  bankName: string | null;
  bankAccountNumber: string | null;
  commissions: Array<{
    id: string;
    orderAmountHalalas: number;
    commissionRate: number;
    commissionAmountHalalas: number;
    status: "pending" | "paid" | "cancelled";
    paidAt: string | null;
    createdAt: string;
  }>;
}

export async function loadMarketerDashboardByToken(
  token: string,
): Promise<MarketerDashboardData | null> {
  const affiliateId = verifyAffiliateDashboardToken(token);
  if (!affiliateId) return null;

  const svc = getServiceSupabase();
  const [{ data: affiliate }, { data: commissions }] = await Promise.all([
    svc.from("affiliates").select("*").eq("id", affiliateId).maybeSingle(),
    svc
      .from("affiliate_commissions")
      .select("id, order_amount, commission_rate, commission_amount, status, paid_at, created_at")
      .eq("affiliate_id", affiliateId)
      .order("created_at", { ascending: false })
      .limit(200),
  ]);

  if (!affiliate) return null;

  const rows = commissions ?? [];
  let paidOrdersCount = 0;
  let pendingCommissionHalalas = 0;
  let paidCommissionHalalas = 0;

  for (const c of rows) {
    if (c.status === "cancelled") continue;
    paidOrdersCount += 1;
    if (c.status === "paid") paidCommissionHalalas += c.commission_amount;
    else pendingCommissionHalalas += c.commission_amount;
  }

  return {
    id: affiliate.id,
    name: affiliate.name,
    code: affiliate.code,
    link: buildAffiliateLink(affiliate.code),
    dashboardUrl: buildAffiliateDashboardUrl(affiliate.id),
    commissionRate: Number(affiliate.commission_rate),
    status: affiliate.status === "paused" ? "paused" : "active",
    visitsCount: affiliate.visits_count ?? 0,
    paidOrdersCount,
    pendingCommissionHalalas,
    paidCommissionHalalas,
    bankAccountName: affiliate.bank_account_name ?? null,
    bankName: affiliate.bank_name ?? null,
    bankAccountNumber: affiliate.bank_account_number ?? null,
    commissions: rows.map((c) => ({
      id: c.id,
      orderAmountHalalas: c.order_amount,
      commissionRate: Number(c.commission_rate),
      commissionAmountHalalas: c.commission_amount,
      status: c.status === "paid" ? "paid" : c.status === "cancelled" ? "cancelled" : "pending",
      paidAt: c.paid_at,
      createdAt: c.created_at,
    })),
  };
}

function phoneDigitsTail(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  return digits.length >= 9 ? digits.slice(-9) : digits;
}

export async function findMarketerDashboardTokenByCredentials(
  codeRaw: unknown,
  contactRaw: unknown,
): Promise<{ ok: true; token: string } | { ok: false; error: string }> {
  const code = normalizeAffiliateCode(codeRaw);
  const contact = typeof contactRaw === "string" ? contactRaw.trim() : "";
  if (!code || !contact) {
    return { ok: false, error: "يرجى إدخال كود الإحالة والبريد الإلكتروني أو رقم الجوال." };
  }

  const { data: affiliate } = await getServiceSupabase()
    .from("affiliates")
    .select("id, email, phone")
    .eq("code", code)
    .maybeSingle();

  if (!affiliate) {
    return { ok: false, error: "لم نجد مسوّقاً بهذه البيانات. تأكد من كود الإحالة والبريد أو الجوال." };
  }

  const normalizedEmail = contact.toLowerCase();
  const emailMatches = affiliate.email.toLowerCase() === normalizedEmail;
  const inputTail = phoneDigitsTail(contact);
  const storedTail = phoneDigitsTail(affiliate.phone);
  const phoneMatches = inputTail.length >= 9 && inputTail === storedTail;

  if (!emailMatches && !phoneMatches) {
    return { ok: false, error: "لم نجد مسوّقاً بهذه البيانات. تأكد من كود الإحالة والبريد أو الجوال." };
  }

  return { ok: true, token: createAffiliateDashboardToken(affiliate.id) };
}

export async function updateMarketerBankDetails(input: {
  token: unknown;
  bankAccountName: unknown;
  bankName: unknown;
  bankAccountNumber: unknown;
}): Promise<
  | { ok: true }
  | {
      ok: false;
      error: string | null;
      fieldErrors?: Partial<Record<"bankAccountName" | "bankName" | "bankAccountNumber", string>>;
    }
> {
  const token = typeof input.token === "string" ? input.token : "";
  const affiliateId = verifyAffiliateDashboardToken(token);
  if (!affiliateId) {
    return { ok: false, error: "جلسة غير صالحة. أعد فتح لوحة التحكم." };
  }

  const bankAccountName =
    typeof input.bankAccountName === "string" ? input.bankAccountName.trim() : "";
  const bankName = typeof input.bankName === "string" ? input.bankName.trim() : "";
  const bankAccountNumber =
    typeof input.bankAccountNumber === "string"
      ? input.bankAccountNumber.trim().replace(/\s+/g, " ")
      : "";

  const fieldErrors: Partial<Record<"bankAccountName" | "bankName" | "bankAccountNumber", string>> = {};
  if (bankAccountName.length < 3) {
    fieldErrors.bankAccountName = "يرجى كتابة الاسم الثلاثي أو الرباعي كما هو في البنك.";
  }
  if (bankName.length < 2) {
    fieldErrors.bankName = "يرجى كتابة اسم البنك (مثال: بنك الراجحي).";
  }
  if (bankAccountNumber.replace(/\s+/g, "").length < 8) {
    fieldErrors.bankAccountNumber = "يرجى إدخال رقم الحساب البنكي أو الآيبان بشكل صحيح.";
  }
  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, error: null, fieldErrors };
  }

  const { data } = await getServiceSupabase()
    .from("affiliates")
    .update({
      bank_account_name: bankAccountName,
      bank_name: bankName,
      bank_account_number: bankAccountNumber,
    })
    .eq("id", affiliateId)
    .select("id");

  return (data ?? []).length === 1
    ? { ok: true }
    : { ok: false, error: "تعذر حفظ البيانات البنكية. حاول مرة أخرى." };
}
