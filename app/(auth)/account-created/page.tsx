"use client";

import Link from "next/link";
import { PartyPopper, ArrowRight } from "lucide-react";
import { AuthLayout } from "@/features/auth/components/auth-layout";
import { AuthPageTransition } from "@/features/auth/components/auth-page-transition";
import { Button } from "@/components/ui/button";

export default function AccountCreatedPage() {
  return (
    <AuthLayout title="Account created!" subtitle="You're all set to get started">
      <AuthPageTransition>
        <div className="text-center">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10">
            <PartyPopper className="size-8 text-primary" />
          </div>

          <h2 className="mt-6 text-lg font-semibold text-foreground">
            Welcome to Campus Brain
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Your account is ready. Let&apos;s get your semester organized in just
            a few steps.
          </p>

          <div className="mt-8 space-y-3">
            <Button size="xl" className="w-full" asChild>
              <Link href="/onboarding">
                Continue to onboarding
                <ArrowRight className="size-4" />
              </Link>
            </Button>

            <p className="text-sm text-muted-foreground">
              <Link
                href="/dashboard"
                className="font-medium text-primary hover:text-primary/80 transition-colors"
              >
                Skip for now
              </Link>
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 text-center">
            {[
              { value: "3", label: "Quick steps" },
              { value: "2", label: "Minutes to setup" },
              { value: "100%", label: "Free forever" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-lg font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </AuthPageTransition>
    </AuthLayout>
  );
}
