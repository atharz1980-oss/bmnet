"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { usePublicLocale } from "@/context/public-locale";
import { useToast } from "@/hooks/use-toast";
import { safeInternalNext } from "@/lib/cms/result";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

function GoogleIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

/** زر تسجيل الدخول أو إنشاء حساب عبر Google OAuth (Supabase) */
export function GoogleSignInButton({ next }: { next: string | null }) {
  const { isEn } = usePublicLocale();
  const { toast } = useToast();
  const [busy, setBusy] = useState(false);

  async function handleGoogleSignIn() {
    if (busy) return;
    setBusy(true);
    try {
      const supabase = getSupabaseBrowserClient();
      const targetNext = safeInternalNext(next) ?? "/community";
      const redirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(targetNext)}`;
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo },
      });
      if (error) {
        toast({
          title: isEn ? "Google Sign-In failed" : "تعذر تسجيل الدخول عبر Google",
          description: error.message,
          variant: "destructive",
        });
        setBusy(false);
      }
    } catch {
      toast({
        title: isEn ? "Google Sign-In failed" : "تعذر تسجيل الدخول عبر Google",
        description: isEn
          ? "Please try again in a moment."
          : "حدث خطأ غير متوقع، حاول مرة أخرى.",
        variant: "destructive",
      });
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <Button
        type="button"
        variant="outline"
        onClick={handleGoogleSignIn}
        disabled={busy}
        className="h-11 w-full gap-2.5 border-white/20 bg-white/5 font-semibold text-white hover:bg-white/10 hover:text-white"
      >
        {busy ? <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" /> : <GoogleIcon />}
        <span>{isEn ? "Continue with Google" : "المتابعة بحساب Google"}</span>
      </Button>

      <div className="relative flex items-center justify-center">
        <span aria-hidden="true" className="w-full border-t border-white/15" />
        <span className="bg-card px-3 text-xs text-muted-foreground">
          {isEn ? "OR" : "أو"}
        </span>
      </div>
    </div>
  );
}
