"use client";

import { useState, useTransition } from "react";
import { Check, Copy } from "lucide-react";

import {
  markCommissionPaidAction,
  toggleAffiliateStatusAction,
} from "@/app/admin/actions/affiliates";

const btnClass =
  "inline-flex h-8 items-center gap-1 rounded-md border border-border bg-background px-2.5 text-xs font-medium hover:bg-surface-muted disabled:opacity-60";

export function CopyAffiliateLinkButton({ link }: { link: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      className={btnClass}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(link);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          /* ignore */
        }
      }}
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
      {copied ? "تم النسخ" : "نسخ الرابط"}
    </button>
  );
}

export function ToggleAffiliateStatusButton({
  affiliateId,
  status,
}: {
  affiliateId: string;
  status: "active" | "paused";
}) {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const nextStatus = status === "active" ? "paused" : "active";

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        className={btnClass}
        disabled={pending}
        onClick={() => {
          start(async () => {
            const res = await toggleAffiliateStatusAction(affiliateId, nextStatus);
            if (!res.ok) setError(res.error);
            else setError(null);
          });
        }}
      >
        {status === "active" ? "إيقاف مؤقت" : "تفعيل"}
      </button>
      {error && <span className="text-[11px] text-red-600">{error}</span>}
    </div>
  );
}

export function MarkCommissionPaidButton({ commissionId }: { commissionId: string }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-1">
      <button
        type="button"
        className="inline-flex h-8 items-center rounded-md bg-[#E65A2E] px-2.5 text-xs font-semibold text-white hover:bg-[#C84E27] disabled:opacity-60"
        disabled={pending}
        onClick={() => {
          if (!window.confirm("تأكيد تسجيل صرف هذه العمولة للمسوق؟")) return;
          start(async () => {
            const res = await markCommissionPaidAction(commissionId);
            if (!res.ok) setError(res.error);
            else setError(null);
          });
        }}
      >
        {pending ? "جارٍ الحفظ…" : "تسجيل صرف العمولة"}
      </button>
      {error && <span className="text-[11px] text-red-600">{error}</span>}
    </div>
  );
}
