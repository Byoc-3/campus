"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, ArrowLeft } from "lucide-react";
import { AuthLayout } from "@/features/auth/components/auth-layout";
import { AuthPageTransition } from "@/features/auth/components/auth-page-transition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/features/auth/hooks/use-auth-context";
import {
  forgotPasswordSchema,
  type ForgotPasswordSchema,
} from "@/features/auth/validation/auth-schemas";

export default function ForgotPasswordPage() {
  const { resetPassword, error, clearError } = useAuth();
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordSchema>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (data: ForgotPasswordSchema) => {
    const { error: resetError } = await resetPassword(data.email);
    if (!resetError) {
      setSent(true);
    }
  };

  if (sent) {
    return (
      <AuthLayout title="Check your email" showBack>
        <AuthPageTransition>
          <div className="text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-success/10">
              <CheckCircle className="size-7 text-success" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-foreground">
              Reset link sent
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              If an account with that email exists, we&apos;ve sent a password
              reset link. Please check your inbox and spam folder.
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              Didn&apos;t receive the email?{" "}
              <button
                type="button"
                onClick={() => setSent(false)}
                className="font-medium text-primary hover:text-primary/80 transition-colors"
              >
                Try again
              </button>
            </p>
            <div className="mt-8">
              <Button variant="outline" className="w-full" asChild>
                <Link href="/login">
                  <ArrowLeft className="size-4" />
                  Back to sign in
                </Link>
              </Button>
            </div>
          </div>
        </AuthPageTransition>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Forgot password?"
      subtitle="Enter your email and we'll send you a reset link"
      showBack
    >
      <AuthPageTransition>
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          {error && (
            <div
              className="rounded-lg border border-error/20 bg-error/5 px-4 py-3 text-sm text-error"
              role="alert"
            >
              {error.message}
            </div>
          )}

          <div className="space-y-2">
            <label
              htmlFor="forgot-email"
              className="text-sm font-medium text-foreground"
            >
              Email
            </label>
            <Input
              id="forgot-email"
              type="email"
              placeholder="you@university.edu"
              autoComplete="email"
              disabled={isSubmitting}
              error={errors.email?.message}
              {...register("email", { onChange: clearError })}
            />
          </div>

          <Button
            type="submit"
            size="xl"
            className="w-full"
            loading={isSubmitting}
          >
            {isSubmitting ? "Sending..." : "Send reset link"}
          </Button>

          <p className="text-center text-sm text-muted-foreground">
            Remember your password?{" "}
            <Link
              href="/login"
              className="font-medium text-primary hover:text-primary/80 transition-colors"
            >
              Sign in
            </Link>
          </p>
        </form>
      </AuthPageTransition>
    </AuthLayout>
  );
}
