"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  TrendingUp,
  Bell,
  Layout,
  FileText,
  Calendar,
} from "lucide-react";
import { GOAL_LABELS, type Goal } from "@/features/onboarding/types";

interface StepGoalsProps {
  goals: string[];
  onSave: (goals: string[]) => void;
  onNext: () => void;
  onBack: () => void;
}

const GOAL_ICONS: Record<Goal, React.ReactNode> = {
  improve_gpa: <TrendingUp className="size-5" />,
  never_miss_deadlines: <Bell className="size-5" />,
  better_organization: <Layout className="size-5" />,
  exam_preparation: <FileText className="size-5" />,
  balanced_schedule: <Calendar className="size-5" />,
};

const ALL_GOALS = Object.keys(GOAL_LABELS) as Goal[];

export function StepGoals({ goals, onSave, onNext, onBack }: StepGoalsProps) {
  const toggle = (goal: string) => {
    const next = goals.includes(goal)
      ? goals.filter((g) => g !== goal)
      : [...goals, goal];
    onSave(next);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <h2 className="text-2xl font-bold text-foreground">What matters most?</h2>
      <p className="mt-1 text-sm text-muted-foreground mb-6">
        Pick your top priorities so we can tailor the experience for you.
      </p>

      <div className="space-y-2 mb-8">
        {ALL_GOALS.map((goal) => {
          const selected = goals.includes(goal);
          return (
            <button
              key={goal}
              type="button"
              onClick={() => toggle(goal)}
              className={cn(
                "w-full flex items-center gap-4 rounded-lg border p-4 text-left transition-all",
                selected
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border bg-card hover:border-foreground/20",
              )}
            >
              <div
                className={cn(
                  "flex size-10 items-center justify-center rounded-lg transition-colors",
                  selected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground",
                )}
              >
                {GOAL_ICONS[goal]}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">
                  {GOAL_LABELS[goal]}
                </p>
              </div>
              <div
                className={cn(
                  "flex size-5 items-center justify-center rounded-full border transition-all",
                  selected
                    ? "bg-primary border-primary text-primary-foreground"
                    : "border-muted-foreground",
                )}
              >
                {selected && (
                  <svg className="size-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext}>
          Continue
        </Button>
      </div>
    </motion.div>
  );
}
