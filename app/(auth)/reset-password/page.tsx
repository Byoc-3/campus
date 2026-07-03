"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, CheckCircle } from "lucide-react";
import { AuthLayout } from "@/features/auth/components/auth-layout";
import { AuthPageTransition } from "@/features/auth/components/auth-page-transition";
import { PasswordStrengthIndicator } from "@/features/auth/components/password-strength-indicator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/features/auth/hooks/use-auth-context";
import {
  resetPasswordSchema,
  type ResetPasswordSchema,
} from "@/features/auth/validation/auth-schemas";

export default function ResetPasswordPage() {
  const { updatePassword, error, clearError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordSchema>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });

  const passwordValue = watch("password");

  const onSubmit = async (data: ResetPasswordSchema) => {
    const { error: updateError } = await updatePassword(data.password);
    if (!updateError) {
      setSuccess(true);
    }
  };

  if (success) {
    return (
      <AuthLayout title="Password reset" showBack>
        <AuthPageTransition>
          <div className="text-center">
            <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-success/10">
              <CheckCircle className="size-7 text-success" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-foreground">
              Password updated
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Your password has been successfully reset. You can now sign in
              with your new password.
            </p>
            <div className="mt-8">
              <Button className="w-full" asChild>
                <Link href="/login">Sign in with new password</Link>
              </Button>
            </div>
          </div>
        </AuthPageTransition>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Set new password"
      subtitle="Must be at least 8 characters"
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
              htmlFor="reset-password"
              className="text-sm font-medium text-foreground"
            >
              New password
            </label>
            <div className="relative">
              <Input
                id="reset-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                autoComplete="new-password"
                disabled={isSubmitting}
                error={errors.password?.message}
                {...register("password", { onChange: clearError })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            <PasswordStrengthIndicator password={passwordValue} />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="reset-confirm"
              className="text-sm font-medium text-foreground"
            >
              Confirm new password
            </label>
            <div className="relative">
              <Input
                id="reset-confirm"
                type={showConfirm ? "text" : "password"}
                placeholder="Re-enter new password"
                autoComplete="new-password"
                disabled={isSubmitting}
                error={errors.confirmPassword?.message}
                {...register("confirmPassword", { onChange: clearError })}
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
                tabIndex={-1}
              >
                {showConfirm ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            size="xl"
            className="w-full"
            loading={isSubmitting}
          >
            {isSubmitting ? "Resetting..." : "Reset password"}
          </Button>
        </form>
      </AuthPageTransition>
    </AuthLayout>
  );
}
