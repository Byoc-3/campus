"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, CheckCircle } from "lucide-react";
import { AuthLayout } from "@/features/auth/components/auth-layout";
import { AuthPageTransition } from "@/features/auth/components/auth-page-transition";
import { Button } from "@/components/ui/button";

export default function VerifyEmailPage() {
  const [sending, setSending] = useState(false);
  const [resent, setResent] = useState(false);

  const handleResend = async () => {
    setSending(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setSending(false);
    setResent(true);
    setTimeout(() => setResent(false), 4000);
  };

  return (
    <AuthLayout
      title="Verify your email"
      subtitle="We've sent a verification link to your email"
    >
      <AuthPageTransition>
        <div className="text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10">
            <Mail className="size-8 text-primary" />
          </div>

          <div className="mt-6 space-y-3 text-left">
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-sm font-medium text-foreground">
                Step 1: Check your inbox
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                We sent an email to the address you provided. Click the link
                inside to verify your account.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-sm font-medium text-foreground">
                Step 2: Come back here
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Once verified, you&apos;ll be able to continue to the
                onboarding flow and start using Campus Brain.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-sm font-medium text-foreground">
                Tip
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Didn&apos;t see the email? Check your spam folder or use the
                resend button below.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <Button
              variant="outline"
              className="w-full"
              disabled={sending || resent}
              onClick={handleResend}
              loading={sending}
            >
              {sending ? "Sending..." : resent ? "Sent!" : "Resend verification email"}
            </Button>

            {resent && (
              <p className="flex items-center justify-center gap-1.5 text-xs text-success">
                <CheckCircle className="size-3" />
                Verification email resent successfully
              </p>
            )}

            <p className="text-sm text-muted-foreground">
              <Link
                href="/login"
                className="font-medium text-primary hover:text-primary/80 transition-colors"
              >
                Back to sign in
              </Link>
            </p>
          </div>
        </div>
      </AuthPageTransition>
    </AuthLayout>
  );
}
