import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarClock, Landmark, Share2, TrendingUp } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import {
  CopyValueButton,
  MarketerLoginForm,
} from "@/components/landing/beauty/marketer-dashboard-client";
import { BEAUTY_PATH } from "@/data/landing/beauty";
import { loadMarketerDashboardByToken } from "@/lib/affiliates";
import { riyadhDateTime } from "@/lib/admin/guest-orders-csv";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "لوحة تحكم المسوّق | ورشة البيوتي — بيت المصور" },
  robots: { index: false, follow: false },
  referrer: "strict-origin",
};

function sar(halalas: number): string {
  const amount = halalas / 100;
  return `${Number.isInteger(amount) ? amount : amount.toFixed(2)} ر.س`;
}

const STATUS_LABELS: Record<"pending" | "paid" | "cancelled", string> = {
  pending: "بانتظار التحويل (الأحد)",
  paid: "تم التحويل",
  cancelled: "ملغاة",
};

export default async function MarketerDashboardPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const rawToken = (await searchParams).t;
  const token = Array.isArray(rawToken) ? rawToken[0] : rawToken;
  const data = token ? await loadMarketerDashboardByToken(token) : null;

  return (
    <div className="min-h-[100dvh] bg-[#0A0A0C] text-white" dir="rtl">
      <header className="border-b border-white/10 bg-[#0A0A0C]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <Link
            href={`${BEAUTY_PATH}/affiliate`}
            className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white"
          >
            <ArrowRight className="h-4 w-4 text-[#E65A2E]" />
            <span>صفحة التسويق بالعمولة</span>
          </Link>
          <Logo variant="master" mode="light-on-dark" height={28} alt="بيت المصور" />
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
        {!data ? (
          <div className="mx-auto max-w-md rounded-3xl border border-white/10 bg-[#121216] p-6 shadow-xl sm:p-8">
            <div className="mb-6 space-y-2 text-center">
              <TrendingUp className="mx-auto h-9 w-9 text-[#E65A2E]" />
              <h1 className="text-xl font-black sm:text-2xl">لوحة تحكم المسوّق</h1>
              <p className="text-xs leading-relaxed text-gray-400">
                أدخل كود الإحالة الخاص بك والبريد الإلكتروني أو رقم الجوال المسجل لمتابعة الزيارات والمبيعات وعمولاتك.
              </p>
              {token && (
                <p className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
                  رابط الدخول غير صالح أو منتهٍ — سجّل الدخول ببياناتك أدناه.
                </p>
              )}
            </div>
            <MarketerLoginForm />
          </div>
        ) : (
          <div className="space-y-8">
            {/* ترحيب وحالة الحساب */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2.5">
                  <h1 className="text-2xl font-black sm:text-3xl">أهلاً يا {data.name}</h1>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      data.status === "active"
                        ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
                        : "bg-white/10 text-gray-400 border border-white/15"
                    }`}
                  >
                    {data.status === "active" ? "نشط" : "موقوف"}
                  </span>
                </div>
                <p className="mt-1 text-sm text-gray-400">
                  لوحة متابعة أداء رابطك — عمولة <span className="font-bold text-[#E65A2E]">{data.commissionRate}%</span> على كل اشتراك مكتمل
                </p>
              </div>

              <div className="inline-flex items-center gap-2 rounded-xl border border-[#E65A2E]/30 bg-[#E65A2E]/10 px-4 py-2.5 text-xs font-medium text-gray-200">
                <CalendarClock className="h-4 w-4 shrink-0 text-[#E65A2E]" />
                <span>تحويل العمولات يتم كل يوم أحد من كل أسبوع</span>
              </div>
            </div>

            {/* بطاقات الإحصائيات */}
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <StatCard label="إجمالي الزيارات" value={String(data.visitsCount)} />
              <StatCard label="المبيعات المكتملة" value={String(data.paidOrdersCount)} />
              <StatCard
                label="عمولات بانتظار التحويل"
                value={sar(data.pendingCommissionHalalas)}
                highlight
              />
              <StatCard
                label="إجمالي العمولات المحوَّلة"
                value={sar(data.paidCommissionHalalas)}
                success
              />
            </div>

            {/* رابط الإحالة + بيانات البنك */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-4 rounded-2xl border border-white/10 bg-[#121216] p-6 lg:col-span-7">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-white">رابط التسويق الخاص بك</h2>
                  <span dir="ltr" className="font-mono text-sm font-bold text-[#E65A2E]">
                    {data.code}
                  </span>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    readOnly
                    dir="ltr"
                    value={data.link}
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-xs sm:text-sm text-white outline-none"
                  />
                  <CopyValueButton value={data.link} label="نسخ الرابط" />
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(
                      `أرشح لك ورشة البيوتي بحلّتها الجديدة في جدة مع أحمد زغلول — تفاصيل الورشة والحجز من هنا:\n${data.link}`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    <Share2 className="h-3.5 w-3.5 text-[#E65A2E]" />
                    مشاركة عبر واتساب
                  </a>
                  <CopyValueButton value={data.dashboardUrl} label="نسخ رابط لوحتي" />
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-white/10 bg-[#121216] p-6 lg:col-span-5">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Landmark className="h-4 w-4 text-[#E65A2E]" />
                  <h2>الحساب البنكي المسجّل للتحويل</h2>
                </div>
                {data.bankAccountNumber ? (
                  <dl className="space-y-2 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-gray-400">البنك:</dt>
                      <dd className="font-semibold text-white">{data.bankName ?? "—"}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-gray-400">الاسم:</dt>
                      <dd className="font-semibold text-white">{data.bankAccountName ?? "—"}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-gray-400">الحساب / الآيبان:</dt>
                      <dd dir="ltr" className="font-mono text-gray-200">
                        {data.bankAccountNumber}
                      </dd>
                    </div>
                  </dl>
                ) : (
                  <p className="text-xs leading-relaxed text-gray-400">
                    لم تُضف بياناتك البنكية بعد. يمكنك إضافتها عبر إعادة التسجيل بنفس بريدك أو جوالك في{" "}
                    <Link href={`${BEAUTY_PATH}/affiliate`} className="text-[#E65A2E] underline">
                      نموذج المسوّق
                    </Link>
                    .
                  </p>
                )}
              </div>
            </div>

            {/* سجل العمولات */}
            <section className="space-y-3">
              <h2 className="text-base font-bold text-white">سجل المبيعات والعمولات</h2>
              {data.commissions.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/15 bg-[#121216] p-8 text-center text-sm text-gray-400">
                  لا توجد مبيعات مكتملة عبر رابطك حتى الآن — شارك رابطك وستظهر كل عملية بيع وعمولتك هنا فور إتمام الدفع.
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#121216]">
                  <table className="w-full min-w-[640px] text-sm">
                    <thead className="border-b border-white/10 bg-white/5 text-start text-xs text-gray-400">
                      <tr>
                        {["التاريخ", "قيمة الاشتراك", "النسبة", "عمولتك", "الحالة", "تاريخ التحويل"].map((h) => (
                          <th key={h} scope="col" className="px-4 py-3 text-start font-medium">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {data.commissions.map((c) => (
                        <tr key={c.id}>
                          <td className="whitespace-nowrap px-4 py-3 text-xs tabular-nums text-gray-300" dir="ltr">
                            {riyadhDateTime(c.createdAt)}
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 tabular-nums text-white">
                            {sar(c.orderAmountHalalas)}
                          </td>
                          <td className="px-4 py-3 tabular-nums text-gray-300">{c.commissionRate}%</td>
                          <td className="whitespace-nowrap px-4 py-3 font-bold tabular-nums text-[#E65A2E]">
                            {sar(c.commissionAmountHalalas)}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                c.status === "paid"
                                  ? "bg-emerald-500/15 text-emerald-400"
                                  : c.status === "cancelled"
                                    ? "bg-red-500/15 text-red-400"
                                    : "bg-amber-500/15 text-amber-300"
                              }`}
                            >
                              {STATUS_LABELS[c.status]}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-4 py-3 text-xs tabular-nums text-gray-400" dir="ltr">
                            {c.paidAt ? riyadhDateTime(c.paidAt) : "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

function StatCard({
  label,
  value,
  highlight = false,
  success = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
  success?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#121216] p-5">
      <p className="text-xs font-medium text-gray-400">{label}</p>
      <p
        className={`mt-2 text-2xl font-black tabular-nums ${
          highlight ? "text-[#E65A2E]" : success ? "text-emerald-400" : "text-white"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
