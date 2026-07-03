"use client";

import { motion } from "framer-motion";
import { Sparkles, BookOpen, Clock, Brain, Coffee } from "lucide-react";
import { useStudySuggestions } from "../selectors";
import { cn } from "@/lib/utils";

const iconMap = {
  exam_revision: <Brain className="size-4" />,
  assignment_work: <BookOpen className="size-4" />,
  catch_up: <Clock className="size-4" />,
  gap_utilization: <Clock className="size-4" />,
  relax: <Coffee className="size-4" />,
};

const bgMap = {
  exam_revision: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  assignment_work: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  catch_up: "bg-error/10 text-error",
  gap_utilization: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  relax: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
};

export function StudySuggestions({ className }: { className?: string }) {
  const suggestions = useStudySuggestions();

  return (
    <div className={cn("rounded-xl border border-border bg-card shadow-xs", className)}>
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        <Sparkles className="size-4 text-primary" />
        <p className="text-sm font-semibold text-foreground">Suggestions</p>
      </div>
      <div className="divide-y divide-border">
        {suggestions.map((s) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-start gap-3 px-4 py-3"
          >
            <div className={cn("flex size-8 shrink-0 items-center justify-center rounded-lg mt-0.5", bgMap[s.type])}>
              {iconMap[s.type]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-foreground">{s.message}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {s.action}
                {s.relatedCourse && <span> &middot; {s.relatedCourse}</span>}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
