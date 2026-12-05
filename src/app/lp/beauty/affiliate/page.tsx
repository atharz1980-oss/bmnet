import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgePercent, CheckCircle2 } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { AffiliateRegisterForm } from "@/components/landing/beauty/affiliate-register-form";
import { BEAUTY_PATH, BEAUTY_PRICING } from "@/data/landing/beauty";

export const metadata: Metadata = {
  title: { absolute: "برنامج التسويق بالعمولة (10%) | ورشة البيوتي — بيت المصور" },
  description:
    "سجّل كمسوّق بالعمولة لورشة البيوتي بحلّتها الجديدة واحصل على رابط إحالة خاص وعمولة 10% على كل اشتراك مكتمل.",
  robots: { index: false, follow: false },
};

export default function BeautyAffiliatePage() {
  const sampleCommission = Math.round(BEAUTY_PRICING.tier1Sar * 0.1);

  return (
    <div className="min-h-[100dvh] bg-[#0A0A0C] text-white" dir="rtl">
      <header className="border-b border-white/10 bg-[#0A0A0C]/90 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href={BEAUTY_PATH} className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white">
            <ArrowRight className="h-4 w-4 text-[#E65A2E]" />
            <span>العودة لصفحة الورشة</span>
          </Link>
          <Logo variant="master" mode="light-on-dark" height={28} alt="بيت المصور" />
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* التعريف بالبرنامج */}
          <div className="space-y-6 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E65A2E]/30 bg-[#E65A2E]/10 px-3.5 py-1.5 text-xs font-semibold text-[#E65A2E]">
              <BadgePercent className="h-4 w-4" />
              <span>برنامج التسويق بالعمولة — عمولة 10%</span>
            </div>

            <h1 className="text-2xl font-black leading-snug sm:text-3xl">
              سوّق لورشة البيوتي واربح <span className="text-[#E65A2E]">10%</span> عن كل اشتراك
            </h1>

            <p className="text-sm leading-relaxed text-gray-400">
              سجّل بياناتك الآن لتحصل فوراً على رابط إحالة فريد خاص بك. أي شخص يشترك عبر رابطك وتكتمل عملية دفعه تُسجَّل لك عمولة 10% تلقائياً.
            </p>

            <ul className="space-y-3 rounded-2xl border border-white/10 bg-[#121216] p-5 text-sm text-gray-200">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E65A2E]" />
                <span>عمولة 10% صافية ({sampleCommission} ريال على كل مقعد بسعر {BEAUTY_PRICING.tier1Sar.toLocaleString("ar-SA")} ريال).</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E65A2E]" />
                <span>تتبع تلقائي للزيارات والمبيعات عبر الرابط لمدة 30 يوماً.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E65A2E]" />
                <span>
                  <strong className="text-white">تحويل العمولات مضمون كل يوم أحد من كل أسبوع</strong> مباشرة إلى حسابك البنكي المسجل.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E65A2E]" />
                <span>ربط فوري بلوحة تحكم بيت المصوّر لضمان حقك في كل عملية بيع.</span>
              </li>
            </ul>
          </div>

          {/* نموذج التسجيل */}
          <div className="rounded-3xl border border-white/10 bg-[#121216] p-6 shadow-xl sm:p-8 lg:col-span-7">
            <h2 className="mb-1 text-lg font-bold text-white">إنشاء رابط مسوّق جديد</h2>
            <p className="mb-6 text-xs text-gray-400">
              إذا كنت مسجلاً مسبقاً، أدخل نفس بريدك أو جوالك لاسترجاع رابطك الحالي، أو{" "}
              <Link href={`${BEAUTY_PATH}/affiliate/dashboard`} className="font-semibold text-[#E65A2E] hover:underline">
                افتح لوحة متابعة أرباحك مباشرة
              </Link>
              .
            </p>
            <AffiliateRegisterForm />
          </div>
        </div>
      </main>
    </div>
  );
}
