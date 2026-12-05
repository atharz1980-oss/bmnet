"use client";

import { useActionState, useId, useState } from "react";
import { Check, Copy, ExternalLink, Loader2, Share2, Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";
import { BEAUTY_PRICING } from "@/data/landing/beauty";
import {
  registerBeautyAffiliateAction,
  type AffiliateRegisterState,
} from "@/app/lp/beauty/affiliate/actions";

const INITIAL: AffiliateRegisterState = { error: null };

export function AffiliateRegisterForm() {
  const id = useId();
  const [state, formAction, pending] = useActionState(registerBeautyAffiliateAction, INITIAL);
  const [copied, setCopied] = useState(false);

  const commissionExampleSar = Math.round(BEAUTY_PRICING.tier1Sar * 0.1);

  const copyLink = async (link: string) => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* تجاهل إذا لم يدعم المتصفح */
    }
  };

  if (state.result) {
    const { existing, name, code, commissionRate, link, dashboardUrl } = state.result;
    const whatsappShare = `https://wa.me/?text=${encodeURIComponent(
      `أرشح لك ورشة البيوتي بحلّتها الجديدة في جدة مع أحمد زغلول — تفاصيل الورشة والحجز من هنا:\n${link}`,
    )}`;

    return (
      <div className="space-y-6">
        <div className="rounded-2xl border border-[#E65A2E]/40 bg-[#E65A2E]/10 p-5 text-center">
          <Sparkles aria-hidden="true" className="mx-auto mb-2 h-8 w-8 text-[#E65A2E]" />
          <h2 className="text-lg font-bold text-white">
            {existing ? `أهلاً بعودتك يا ${name}!` : `تم تفعيل حسابك كمسوّق بنجاح يا ${name}`}
          </h2>
          <p className="mt-1 text-sm text-gray-300">
            نسبة عمولتك هي <span className="font-bold text-[#E65A2E]">{commissionRate}%</span> على كل اشتراك مكتمل عبر رابطك
            ({commissionExampleSar} ريال حالياً على باقة {BEAUTY_PRICING.tier1Sar.toLocaleString("ar-SA")} ريال).
          </p>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold text-gray-400">كود الإحالة الخاص بك</label>
          <div
            dir="ltr"
            className="rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-center font-mono text-lg font-bold tracking-widest text-[#E65A2E]"
          >
            {code}
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold text-gray-400">رابط التسويق الخاص بك</label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              readOnly
              dir="ltr"
              value={link}
              onClick={(e) => e.currentTarget.select()}
              className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-3 text-xs sm:text-sm text-white outline-none"
            />
            <button
              type="button"
              onClick={() => copyLink(link)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#E65A2E] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#C84E27]"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "تم النسخ" : "نسخ الرابط"}
            </button>
          </div>
        </div>

        <a
          href={whatsappShare}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          <Share2 className="h-4 w-4 text-[#E65A2E]" />
          مشاركة الرابط عبر واتساب
        </a>

        <a
          href={dashboardUrl}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3.5 text-sm font-bold text-[#0A0A0C] transition hover:bg-gray-100"
        >
          <ExternalLink className="h-4 w-4 text-[#E65A2E]" />
          افتح لوحة تحكم المسوّق لمتابعة أرباحك
        </a>

        <p className="text-center text-xs leading-relaxed text-gray-400">
          يتم احتساب الزيارات والمبيعات تلقائياً عند دخول العميل من رابطك وإتمام الدفع، وتُحوَّل عمولاتك{" "}
          <span className="font-semibold text-white">يوم الأحد من كل أسبوع</span>{" "}
          مباشرة إلى حسابك البنكي المسجّل.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="space-y-4">
      <div>
        <label htmlFor={`${id}-name`} className="mb-1.5 block text-xs font-semibold text-gray-200">
          الاسم الكامل *
        </label>
        <input
          id={`${id}-name`}
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="مثال: سارة العتيبي"
          disabled={pending}
          className={cn(
            "w-full rounded-xl border bg-black/40 px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition focus:border-[#E65A2E]",
            state.fieldErrors?.name ? "border-red-500" : "border-white/15",
          )}
        />
        {state.fieldErrors?.name && (
          <p className="mt-1.5 text-xs text-red-400">{state.fieldErrors.name}</p>
        )}
      </div>

      <div>
        <label htmlFor={`${id}-phone`} className="mb-1.5 block text-xs font-semibold text-gray-200">
          رقم الجوال / الواتساب (للتواصل وصرف العمولات) *
        </label>
        <input
          id={`${id}-phone`}
          name="phone"
          type="tel"
          dir="ltr"
          required
          autoComplete="tel"
          placeholder="+966 5X XXX XXXX"
          disabled={pending}
          className={cn(
            "w-full rounded-xl border bg-black/40 px-4 py-3 text-left text-sm text-white placeholder:text-gray-500 outline-none transition focus:border-[#E65A2E]",
            state.fieldErrors?.phone ? "border-red-500" : "border-white/15",
          )}
        />
        {state.fieldErrors?.phone && (
          <p className="mt-1.5 text-xs text-red-400">{state.fieldErrors.phone}</p>
        )}
      </div>

      <div>
        <label htmlFor={`${id}-email`} className="mb-1.5 block text-xs font-semibold text-gray-200">
          البريد الإلكتروني *
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          dir="ltr"
          required
          autoComplete="email"
          placeholder="you@email.com"
          disabled={pending}
          className={cn(
            "w-full rounded-xl border bg-black/40 px-4 py-3 text-left text-sm text-white placeholder:text-gray-500 outline-none transition focus:border-[#E65A2E]",
            state.fieldErrors?.email ? "border-red-500" : "border-white/15",
          )}
        />
        {state.fieldErrors?.email && (
          <p className="mt-1.5 text-xs text-red-400">{state.fieldErrors.email}</p>
        )}
      </div>

      <div>
        <label htmlFor={`${id}-code`} className="mb-1.5 block text-xs font-semibold text-gray-200">
          كود الإحالة المفضّل (اختياري — أحرف إنجليزية وأرقام)
        </label>
        <input
          id={`${id}-code`}
          name="preferredCode"
          type="text"
          dir="ltr"
          placeholder="مثال: SARA10 (اتركه فارغاً للتوليد التلقائي)"
          disabled={pending}
          className={cn(
            "w-full rounded-xl border bg-black/40 px-4 py-3 text-left font-mono text-sm uppercase text-white placeholder:text-gray-500 outline-none transition focus:border-[#E65A2E]",
            state.fieldErrors?.preferredCode ? "border-red-500" : "border-white/15",
          )}
        />
        {state.fieldErrors?.preferredCode && (
          <p className="mt-1.5 text-xs text-red-400">{state.fieldErrors.preferredCode}</p>
        )}
      </div>

      {/* بيانات الحساب البنكي لتحويل العمولات كل يوم أحد */}
      <div className="space-y-4 rounded-2xl border border-white/10 bg-black/25 p-4">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <p className="text-xs font-bold text-[#E65A2E]">بيانات استلام العمولات البنكية</p>
          <span className="text-[11px] text-gray-300">التحويل كل يوم أحد أسبوعياً</span>
        </div>

        <div>
          <label htmlFor={`${id}-bank-account-name`} className="mb-1.5 block text-xs font-semibold text-gray-200">
            الاسم الكامل كما هو في البنك *
          </label>
          <input
            id={`${id}-bank-account-name`}
            name="bankAccountName"
            type="text"
            required
            placeholder="مثال: سارة محمد العتيبي"
            disabled={pending}
            className={cn(
              "w-full rounded-xl border bg-black/40 px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition focus:border-[#E65A2E]",
              state.fieldErrors?.bankAccountName ? "border-red-500" : "border-white/15",
            )}
          />
          {state.fieldErrors?.bankAccountName && (
            <p className="mt-1.5 text-xs text-red-400">{state.fieldErrors.bankAccountName}</p>
          )}
        </div>

        <div>
          <label htmlFor={`${id}-bank-name`} className="mb-1.5 block text-xs font-semibold text-gray-200">
            اسم البنك *
          </label>
          <input
            id={`${id}-bank-name`}
            name="bankName"
            type="text"
            required
            placeholder="بنك الراجحي"
            disabled={pending}
            className={cn(
              "w-full rounded-xl border bg-black/40 px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition focus:border-[#E65A2E]",
              state.fieldErrors?.bankName ? "border-red-500" : "border-white/15",
            )}
          />
          {state.fieldErrors?.bankName && (
            <p className="mt-1.5 text-xs text-red-400">{state.fieldErrors.bankName}</p>
          )}
        </div>

        <div>
          <label htmlFor={`${id}-bank-account-number`} className="mb-1.5 block text-xs font-semibold text-gray-200">
            رقم الحساب البنكي / الآيبان (IBAN) *
          </label>
          <input
            id={`${id}-bank-account-number`}
            name="bankAccountNumber"
            type="text"
            dir="ltr"
            required
            placeholder="SA00 0000 0000 0000 0000 0000"
            disabled={pending}
            className={cn(
              "w-full rounded-xl border bg-black/40 px-4 py-3 text-left font-mono text-sm text-white placeholder:text-gray-500 outline-none transition focus:border-[#E65A2E]",
              state.fieldErrors?.bankAccountNumber ? "border-red-500" : "border-white/15",
            )}
          />
          {state.fieldErrors?.bankAccountNumber && (
            <p className="mt-1.5 text-xs text-red-400">{state.fieldErrors.bankAccountNumber}</p>
          )}
        </div>
      </div>

      {/* حقل الفخ */}
      <div aria-hidden="true" className="sr-only">
        <label htmlFor={`${id}-trap`}>اترك هذا الحقل فارغاً</label>
        <input id={`${id}-trap`} name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      {state.error && (
        <p role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E65A2E] px-5 py-3.5 text-base font-bold text-white shadow-lg transition hover:bg-[#C84E27] disabled:opacity-60"
      >
        {pending && <Loader2 className="h-5 w-5 animate-spin" />}
        {pending ? "جارٍ إنشاء رابط الإحالة…" : "احصل على رابط المسوّق الآن"}
      </button>
    </form>
  );
}
