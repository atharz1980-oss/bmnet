/**
 * /admin/affiliates — لوحة تحكم المسوقين بالعمولة (10%)
 *
 * تعرض المسوقين، الزيارات، المبيعات المؤكدة عبر روابطهم، والعمولات المستحقة/المصروفة.
 * العرض بصلاحية `payments:view` والإجراءات بصلاحية `payments:manage`.
 */

import Link from "next/link";

import { AdminPageHeader } from "@/components/admin/ui/admin-page-header";
import {
  CopyAffiliateLinkButton,
  MarkCommissionPaidButton,
  ToggleAffiliateStatusButton,
} from "@/components/admin/affiliates/affiliate-actions";
import { listAffiliateCommissions, listAffiliatesWithStats } from "@/lib/affiliates";
import { riyadhDateTime } from "@/lib/admin/guest-orders-csv";
import { requirePermission } from "@/lib/admin/session";
import { formatSaudiMobile } from "@/lib/landing/guest-validation";

export const dynamic = "force-dynamic";

function sar(halalas: number): string {
  return `${(halalas / 100).toFixed(2)} ر.س`;
}

const COMMISSION_STATUS_LABELS: Record<"pending" | "paid" | "cancelled", string> = {
  pending: "بانتظار الصرف",
  paid: "تم الصرف",
  cancelled: "ملغاة",
};

export default async function AffiliatesAdminPage() {
  const gate = await requirePermission("payments", "view");
  if (!gate.ok) return <p className="p-8" role="alert">{gate.error}</p>;

  const [affiliates, commissions] = await Promise.all([
    listAffiliatesWithStats(),
    listAffiliateCommissions(),
  ]);

  const totalVisits = affiliates.reduce((s, a) => s + a.visitsCount, 0);
  const totalPaidOrders = affiliates.reduce((s, a) => s + a.paidOrdersCount, 0);
  const totalPendingComm = affiliates.reduce((s, a) => s + a.pendingCommissionHalalas, 0);
  const totalPaidComm = affiliates.reduce((s, a) => s + a.paidCommissionHalalas, 0);

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="التسويق"
        index="04"
        title="التسويق بالعمولة (الأفلييت)"
        description="متابعة روابط المسوقين لورشة البيوتي (/lp/beauty)، الزيارات، المبيعات المؤكدة، وحساب عمولة 10% تلقائياً عند إتمام الدفع."
      />

      {/* بطاقات الملخص */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <SummaryCard label="إجمالي المسوقين" value={String(affiliates.length)} />
        <SummaryCard label="إجمالي الزيارات" value={String(totalVisits)} />
        <SummaryCard label="المبيعات المكتملة" value={String(totalPaidOrders)} />
        <SummaryCard
          label="عمولات بانتظار الصرف (10%)"
          value={sar(totalPendingComm)}
          sub={`المصروف سابقاً: ${sar(totalPaidComm)}`}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-white px-4 py-3 text-sm">
        <span className="text-charcoal-600">
          صفحة تسجيل المسوقين الجدد:{" "}
          <code dir="ltr" className="rounded bg-surface px-2 py-0.5 font-mono text-xs">
            /lp/beauty/affiliate
          </code>
        </span>
        <Link
          href="/lp/beauty/affiliate"
          target="_blank"
          className="font-semibold text-[#E65A2E] hover:underline"
        >
          فتح نموذج تسجيل المسوقين ↗
        </Link>
      </div>

      {/* جدول المسوقين */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-charcoal-900">المسوقون وأداء الروابط</h2>
        {affiliates.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-charcoal-500">
            لا يوجد مسوقون مسجلون بعد.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-border bg-white">
            <table className="w-full min-w-[1100px] text-sm">
              <thead className="bg-surface text-start text-charcoal-600">
                <tr>
                  {[
                    "المسوق",
                    "الكود",
                    "الجوال",
                    "الحساب البنكي",
                    "الزيارات",
                    "المبيعات المكتملة",
                    "إجمالي المبيعات",
                    "بانتظار الصرف (10%)",
                    "تم صرفه",
                    "الحالة",
                    "إجراءات",
                  ].map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 text-start font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {affiliates.map((a) => (
                  <tr key={a.id} className="align-top">
                    <td className="px-4 py-3">
                      <div className="font-medium text-charcoal-900">{a.name}</div>
                      <div className="text-xs text-charcoal-500" dir="ltr">
                        {a.email}
                      </div>
                    </td>
                    <td className="px-4 py-3 font-mono font-bold text-[#E65A2E]" dir="ltr">
                      {a.code}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3" dir="ltr">
                      {formatSaudiMobile(a.phone)}
                    </td>
                    <td className="min-w-[12rem] px-4 py-3 text-xs">
                      {a.bankAccountNumber ? (
                        <div className="space-y-0.5">
                          <div className="font-semibold text-charcoal-900">{a.bankName ?? "—"}</div>
                          <div className="text-charcoal-600">{a.bankAccountName ?? "—"}</div>
                          <div className="font-mono text-charcoal-700" dir="ltr">
                            {a.bankAccountNumber}
                          </div>
                        </div>
                      ) : (
                        <span className="text-charcoal-400">غير مسجل</span>
                      )}
                    </td>
                    <td className="px-4 py-3 tabular-nums">{a.visitsCount}</td>
                    <td className="px-4 py-3 tabular-nums">
                      {a.paidOrdersCount}
                      {a.totalOrdersCount > a.paidOrdersCount && (
                        <span className="ms-1 text-xs text-charcoal-400">
                          (من {a.totalOrdersCount} محاولة)
                        </span>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 tabular-nums">
                      {sar(a.totalSalesHalalas)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-semibold tabular-nums text-[#E65A2E]">
                      {sar(a.pendingCommissionHalalas)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 tabular-nums text-emerald-700">
                      {sar(a.paidCommissionHalalas)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          a.status === "active"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {a.status === "active" ? "نشط" : "موقوف"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1.5">
                        <CopyAffiliateLinkButton link={a.link} />
                        <ToggleAffiliateStatusButton affiliateId={a.id} status={a.status} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* سجل العمولات */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-charcoal-900">سجل العمولات والمبيعات</h2>
        {commissions.length === 0 ? (
          <p className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-charcoal-500">
            لا توجد عمولات مسجلة بعد — تُحتسب العمولة تلقائياً فور تأكيد الدفع من بوابة ميسّر.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-border bg-white">
            <table className="w-full min-w-[1000px] text-sm">
              <thead className="bg-surface text-start text-charcoal-600">
                <tr>
                  {[
                    "المسوق",
                    "العميل",
                    "قيمة الاشتراك",
                    "النسبة",
                    "العمولة",
                    "الحالة",
                    "التاريخ",
                    "إجراء",
                  ].map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 text-start font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {commissions.map((c) => (
                  <tr key={c.id} className="align-top">
                    <td className="px-4 py-3">
                      <div className="font-medium text-charcoal-900">{c.affiliateName}</div>
                      <div className="font-mono text-xs text-[#E65A2E]" dir="ltr">
                        {c.affiliateCode}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div>{c.customerName}</div>
                      {c.customerPhone && (
                        <div className="text-xs text-charcoal-500" dir="ltr">
                          {formatSaudiMobile(c.customerPhone)}
                        </div>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 tabular-nums">
                      {sar(c.orderAmountHalalas)}
                    </td>
                    <td className="px-4 py-3 tabular-nums">{c.commissionRate}%</td>
                    <td className="whitespace-nowrap px-4 py-3 font-bold tabular-nums text-[#E65A2E]">
                      {sar(c.commissionAmountHalalas)}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          c.status === "paid"
                            ? "bg-emerald-50 text-emerald-700"
                            : c.status === "cancelled"
                              ? "bg-red-50 text-red-700"
                              : "bg-amber-50 text-amber-800"
                        }`}
                      >
                        {COMMISSION_STATUS_LABELS[c.status]}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 tabular-nums" dir="ltr">
                      {riyadhDateTime(c.createdAt)}
                    </td>
                    <td className="px-4 py-3">
                      {c.status === "pending" ? (
                        <MarkCommissionPaidButton commissionId={c.id} />
                      ) : c.paidAt ? (
                        <span className="text-xs text-charcoal-500" dir="ltr">
                          {riyadhDateTime(c.paidAt)}
                        </span>
                      ) : (
                        "—"
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

function SummaryCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-white p-5">
      <p className="text-xs font-medium text-charcoal-500">{label}</p>
      <p className="mt-2 text-2xl font-black tabular-nums text-charcoal-900">{value}</p>
      {sub && <p className="mt-1 text-xs text-charcoal-500">{sub}</p>}
    </div>
  );
}
