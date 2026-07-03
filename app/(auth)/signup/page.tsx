"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { AuthLayout } from "@/features/auth/components/auth-layout";
import { AuthPageTransition } from "@/features/auth/components/auth-page-transition";
import { AuthDivider } from "@/features/auth/components/auth-divider";
import { OAuthButtons } from "@/features/auth/components/oauth-buttons";
import { PasswordStrengthIndicator } from "@/features/auth/components/password-strength-indicator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/features/auth/hooks/use-auth-context";
import { signupSchema, type SignupSchema } from "@/features/auth/validation/auth-schemas";

export default function SignupPage() {
  const router = useRouter();
  const { signUp, error, clearError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    control,
    formState: { errors, isSubmitting },
  } = useForm<SignupSchema>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
  });

  const passwordValue = watch("password");

  const onSubmit = async (data: SignupSchema) => {
    const { error: signUpError } = await signUp({
      email: data.email,
      password: data.password,
      fullName: data.fullName,
    });
    if (!signUpError) {
      router.push("/verify-email");
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start organizing your semester in minutes"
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
              htmlFor="signup-name"
              className="text-sm font-medium text-foreground"
            >
              Full name
            </label>
            <Input
              id="signup-name"
              type="text"
              placeholder="Jane Doe"
              autoComplete="name"
              disabled={isSubmitting}
              error={errors.fullName?.message}
              {...register("fullName", { onChange: clearError })}
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="signup-email"
              className="text-sm font-medium text-foreground"
            >
              Email
            </label>
            <Input
              id="signup-email"
              type="email"
              placeholder="you@university.edu"
              autoComplete="email"
              disabled={isSubmitting}
              error={errors.email?.message}
              {...register("email", { onChange: clearError })}
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="signup-password"
              className="text-sm font-medium text-foreground"
            >
              Password
            </label>
            <div className="relative">
              <Input
                id="signup-password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a strong password"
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
              htmlFor="signup-confirm"
              className="text-sm font-medium text-foreground"
            >
              Confirm password
            </label>
            <div className="relative">
              <Input
                id="signup-confirm"
                type={showConfirm ? "text" : "password"}
                placeholder="Re-enter your password"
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

          <div className="flex items-start gap-2">
            <Controller
              name="acceptTerms"
              control={control}
              render={({ field }) => (
                <Checkbox
                  id="signup-terms"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  disabled={isSubmitting}
                  className="mt-0.5"
                />
              )}
            />
            <label
              htmlFor="signup-terms"
              className="text-sm text-muted-foreground cursor-pointer"
            >
              I accept the{" "}
              <Link href="/" className="text-primary hover:text-primary/80 transition-colors">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/" className="text-primary hover:text-primary/80 transition-colors">
                Privacy Policy
              </Link>
            </label>
          </div>
          {errors.acceptTerms && (
            <p className="text-xs text-error -mt-3" role="alert">
              {errors.acceptTerms.message}
            </p>
          )}

          <Button
            type="submit"
            size="xl"
            className="w-full"
            loading={isSubmitting}
          >
            {isSubmitting ? "Creating account..." : "Create account"}
          </Button>

          <AuthDivider />

          <OAuthButtons loading={isSubmitting} />

          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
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
