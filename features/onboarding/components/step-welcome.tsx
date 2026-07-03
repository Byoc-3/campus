"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StepWelcomeProps {
  onContinue: () => void;
  onSkip: () => void;
}

export function StepWelcome({ onContinue, onSkip }: StepWelcomeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -24 }}
      className="flex flex-col items-center text-center py-8"
    >
      <div className="flex size-20 items-center justify-center rounded-2xl bg-primary/10 mb-8">
        <Sparkles className="size-10 text-primary" />
      </div>

      <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
        Welcome to{" "}
        <span className="text-primary">Campus Brain</span>
      </h1>

      <p className="mt-4 text-lg text-muted-foreground max-w-md">
        Your all-in-one academic companion. Track courses, manage assignments,
        prepare for exams, and stay organized throughout the semester.
      </p>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-lg">
        {[
          { label: "Track Courses", desc: "Manage your semester courses" },
          { label: "Smart Schedule", desc: "Never miss a class or deadline" },
          { label: "AI Insights", desc: "Personalized study recommendations" },
        ].map((feature) => (
          <div
            key={feature.label}
            className="rounded-lg border border-border bg-card p-3 text-center"
          >
            <p className="text-sm font-semibold text-foreground">{feature.label}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{feature.desc}</p>
          </div>
        ))}
      </div>

      <p className="mt-8 text-sm text-muted-foreground max-w-sm">
        Set up your academic profile in under 5 minutes. We&apos;ll use this
        information to personalize your experience.
      </p>

      <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
        <Button size="xl" onClick={onContinue} className="px-8">
          Get Started
        </Button>
        <Button variant="ghost" size="xl" onClick={onSkip}>
          Skip onboarding
        </Button>
      </div>
    </motion.div>
  );
}
