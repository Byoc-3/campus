"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { PartyPopper, GraduationCap } from "lucide-react";
import { useAuth } from "@/features/auth/hooks/use-auth-context";
import { useUserStore } from "@/store/user-store";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { WELCOME_GOALS } from "@/constants/goals";

export default function WelcomePage() {
  const { user, isAuthenticated, isInitializing } = useAuth();
  const router = useRouter();
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const welcomeCompleted = useUserStore((s) => s.welcomeCompleted);
  const onboardingCompleted = useUserStore((s) => s.onboardingCompleted);
  const hydrated = useUserStore((s) => s.hydrated);
  const setWelcomeCompleted = useUserStore((s) => s.setWelcomeCompleted);
  const setGoals = useUserStore((s) => s.setOnboardingData);

  const firstName = user?.user_metadata?.full_name?.split(" ")[0] || user?.email?.split("@")[0] || "";

  useEffect(() => {
    if (isInitializing || !hydrated) return;
    if (!isAuthenticated) {
      router.replace("/login");
      return;
    }
    if (welcomeCompleted && onboardingCompleted) {
      router.replace("/dashboard");
    } else if (welcomeCompleted) {
      router.replace("/onboarding");
    }
  }, [isInitializing, isAuthenticated, hydrated, welcomeCompleted, onboardingCompleted, router]);

  const toggleGoal = (value: string) => {
    setSelectedGoals((prev) =>
      prev.includes(value)
        ? prev.filter((g) => g !== value)
        : [...prev, value],
    );
  };

  const handleContinue = async () => {
    setSaving(true);
    setGoals({ goals: selectedGoals });
    setWelcomeCompleted(true);
    router.replace("/onboarding");
  };

  if (isInitializing || !hydrated) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="size-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  if (welcomeCompleted) return null;

  const allSelected = selectedGoals.length;

  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCap className="size-4" />
          </div>
          <span className="text-sm font-semibold text-foreground">Campus Brain</span>
        </Link>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-8">
        <div className="w-full max-w-lg">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
              className="mx-auto flex size-20 items-center justify-center rounded-2xl bg-primary/10"
            >
              <PartyPopper className="size-10 text-primary" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
            >
              {firstName ? (
                <>
                  Welcome, {firstName} <span className="inline-block">👋</span>
                </>
              ) : (
                "Welcome to Campus Brain!"
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-3 text-base text-muted-foreground"
            >
              Your account has been verified successfully. Let&apos;s set up your
              experience so you can make the most of this semester.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-10"
          >
            <h2 className="text-center text-lg font-semibold text-foreground">
              What would you like Campus Brain to help you with?
            </h2>
            <p className="mt-1 text-center text-sm text-muted-foreground">
              Select all that apply. You can change these anytime.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {WELCOME_GOALS.map((goal, i) => {
                const selected = selectedGoals.includes(goal.value);
                return (
                  <motion.button
                    key={goal.value}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 + i * 0.04 }}
                    type="button"
                    onClick={() => toggleGoal(goal.value)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-all",
                      selected
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "border-border bg-card hover:border-foreground/20",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-5 shrink-0 items-center justify-center rounded-full border transition-all",
                        selected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-muted-foreground",
                      )}
                    >
                      {selected && (
                        <svg className="size-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      )}
                    </span>
                    <span className="text-foreground">{goal.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-8 text-center"
          >
            <Button
              size="xl"
              className="w-full sm:w-auto px-10"
              onClick={handleContinue}
              disabled={saving}
              loading={saving}
            >
              {allSelected > 0
                ? `Continue (${allSelected} selected)`
                : "Skip — I'll decide later"}
            </Button>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
