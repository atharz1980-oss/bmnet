"use client";

import { useActionState, useState } from "react";
import { Check, Copy, Loader2, LogIn, Pencil } from "lucide-react";

import {
  openMarketerDashboardAction,
  updateMarketerBankAction,
  type MarketerBankState,
  type MarketerLoginState,
} from "@/app/lp/beauty/affiliate/dashboard/actions";

const INITIAL: MarketerLoginState = { error: null };
const INITIAL_BANK: MarketerBankState = { error: null };

export function CopyValueButton({
  value,
  label = "نسخ",
}: {
  value: string;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          /* ignore */
        }
      }}
      className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#E65A2E] px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition hover:bg-[#C84E27]"
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      {copied ? "تم النسخ" : label}
    </button>
  );
}

export function MarketerLoginForm() {
  const [state, formAction, pending] = useActionState(openMarketerDashboardAction, INITIAL);

  return (
    <form action={formAction} noValidate className="space-y-4">
      <div>
        <label htmlFor="mk-code" className="mb-1.5 block text-xs font-semibold text-gray-200">
          كود الإحالة الخاص بك *
        </label>
        <input
          id="mk-code"
          name="code"
          type="text"
          dir="ltr"
          required
          placeholder="مثال: SARA10"
          disabled={pending}
          className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-left font-mono text-sm uppercase text-white placeholder:text-gray-500 outline-none transition focus:border-[#E65A2E]"
        />
      </div>

      <div>
        <label htmlFor="mk-contact" className="mb-1.5 block text-xs font-semibold text-gray-200">
          البريد الإلكتروني أو رقم الجوال المسجل *
        </label>
        <input
          id="mk-contact"
          name="contact"
          type="text"
          dir="ltr"
          required
          placeholder="you@email.com أو 05XXXXXXXX"
          disabled={pending}
          className="w-full rounded-xl border border-white/15 bg-black/40 px-4 py-3 text-left text-sm text-white placeholder:text-gray-500 outline-none transition focus:border-[#E65A2E]"
        />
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
        {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : <LogIn className="h-5 w-5" />}
        {pending ? "جارٍ الدخول…" : "عرض لوحة متابعة أرباحي"}
      </button>
    </form>
  );
}

export function MarketerBankSection({
  token,
  bankAccountName,
  bankName,
  bankAccountNumber,
}: {
  token: string;
  bankAccountName: string | null;
  bankName: string | null;
  bankAccountNumber: string | null;
}) {
  const hasBank = Boolean(bankAccountNumber);
  const [editing, setEditing] = useState(!hasBank);
  const [state, formAction, pending] = useActionState(updateMarketerBankAction, INITIAL_BANK);
  const [prevSaved, setPrevSaved] = useState(false);

  if (state.saved && !prevSaved) {
    setPrevSaved(true);
    if (editing) setEditing(false);
  }

  if (hasBank && !editing) {
    return (
      <div className="space-y-3">
        {state.saved && (
          <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-400">
            تم حفظ بيانات الحساب البنكي بنجاح — سيتم التحويل عليها كل يوم أحد.
          </p>
        )}
        <dl className="space-y-2 text-xs">
          <div className="flex justify-between gap-2">
            <dt className="text-gray-400">البنك:</dt>
            <dd className="font-semibold text-white">{bankName ?? "—"}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-gray-400">الاسم:</dt>
            <dd className="font-semibold text-white">{bankAccountName ?? "—"}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-gray-400">الحساب / الآيبان:</dt>
            <dd dir="ltr" className="font-mono text-gray-200">
              {bankAccountNumber}
            </dd>
          </div>
        </dl>
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E65A2E] hover:underline"
        >
          <Pencil className="h-3.5 w-3.5" />
          تعديل بيانات الحساب البنكي
        </button>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="space-y-3">
      <input type="hidden" name="token" value={token} />

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-gray-300">
          الاسم الكامل كما هو في البنك *
        </label>
        <input
          name="bankAccountName"
          type="text"
          required
          defaultValue={bankAccountName ?? ""}
          placeholder="مثال: سارة محمد العتيبي"
          disabled={pending}
          className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white placeholder:text-gray-500 outline-none focus:border-[#E65A2E]"
        />
        {state.fieldErrors?.bankAccountName && (
          <p className="mt-1 text-[11px] text-red-400">{state.fieldErrors.bankAccountName}</p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-gray-300">
          اسم البنك *
        </label>
        <input
          name="bankName"
          type="text"
          required
          defaultValue={bankName ?? ""}
          placeholder="بنك الراجحي"
          disabled={pending}
          className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white placeholder:text-gray-500 outline-none focus:border-[#E65A2E]"
        />
        {state.fieldErrors?.bankName && (
          <p className="mt-1 text-[11px] text-red-400">{state.fieldErrors.bankName}</p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-[11px] font-semibold text-gray-300">
          رقم الحساب البنكي / الآيبان (IBAN) *
        </label>
        <input
          name="bankAccountNumber"
          type="text"
          dir="ltr"
          required
          defaultValue={bankAccountNumber ?? ""}
          placeholder="SA00 0000 0000 0000 0000 0000"
          disabled={pending}
          className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-left font-mono text-xs text-white placeholder:text-gray-500 outline-none focus:border-[#E65A2E]"
        />
        {state.fieldErrors?.bankAccountNumber && (
          <p className="mt-1 text-[11px] text-red-400">{state.fieldErrors.bankAccountNumber}</p>
        )}
      </div>

      {state.error && <p className="text-xs text-red-400">{state.error}</p>}
      {state.saved && (
        <p className="text-xs font-semibold text-emerald-400">
          تم حفظ بيانات الحساب البنكي بنجاح — سيتم التحويل عليها كل يوم أحد.
        </p>
      )}

      <div className="flex items-center gap-2 pt-1">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#E65A2E] px-4 py-2 text-xs font-bold text-white hover:bg-[#C84E27] disabled:opacity-60"
        >
          {pending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          {pending ? "جارٍ الحفظ…" : "حفظ البيانات البنكية"}
        </button>
        {hasBank && (
          <button
            type="button"
            onClick={() => setEditing(false)}
            className="rounded-xl border border-white/15 px-3 py-2 text-xs text-gray-300 hover:bg-white/5"
          >
            إلغاء
          </button>
        )}
      </div>
    </form>
  );
}
