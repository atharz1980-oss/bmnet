"use client";

import { useActionState, useState } from "react";
import { Check, Copy, Loader2, LogIn } from "lucide-react";

import {
  openMarketerDashboardAction,
  type MarketerLoginState,
} from "@/app/lp/beauty/affiliate/dashboard/actions";

const INITIAL: MarketerLoginState = { error: null };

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
