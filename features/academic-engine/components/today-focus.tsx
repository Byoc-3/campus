"use client";

import { motion } from "framer-motion";
import { Brain, Calendar, FileText, BookOpen, CheckCircle } from "lucide-react";
import { useTodayFocus } from "../selectors";
import { cn } from "@/lib/utils";

export function TodayFocusCard({ className }: { className?: string }) {
  const focus = useTodayFocus();

  const iconMap = {
    exam: <FileText className="size-5" />,
    assignment: <BookOpen className="size-5" />,
    class: <Calendar className="size-5" />,
    review: <Brain className="size-5" />,
    free: <CheckCircle className="size-5" />,
  };

  const borderMap = {
    critical: "border-error/30 bg-error/5",
    high: "border-warning/30 bg-warning/5",
    medium: "border-primary/20 bg-primary/5",
    low: "border-border bg-card",
  };

  const badgeMap = {
    critical: "bg-error/10 text-error",
    high: "bg-warning/10 text-warning",
    medium: "bg-primary/10 text-primary",
    low: "bg-muted text-muted-foreground",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("rounded-xl border p-5 shadow-xs", borderMap[focus.priority], className)}
    >
      <div className="flex items-center gap-3 mb-3">
        <div className={cn("flex size-10 items-center justify-center rounded-lg", badgeMap[focus.priority])}>
          {iconMap[focus.type]}
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Today's Focus
          </p>
          <p className="text-lg font-semibold text-foreground">{focus.title}</p>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-3">{focus.description}</p>
      <div className="flex items-center gap-2">
        <span className={cn("text-xs font-medium px-2 py-1 rounded-full", badgeMap[focus.priority])}>
          {focus.priority}
        </span>
        <span className="text-xs text-muted-foreground">{focus.action}</span>
      </div>
    </motion.div>
  );
}
