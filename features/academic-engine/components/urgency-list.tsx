"use client";

import { useUrgencyScores } from "../selectors";
import { cn } from "@/lib/utils";

export function UrgencyList({ className }: { className?: string }) {
  const scores = useUrgencyScores();

  if (scores.length === 0) {
    return (
      <div className={cn("rounded-xl border border-border bg-card p-6 text-center", className)}>
        <p className="text-sm text-muted-foreground">No items to display.</p>
      </div>
    );
  }

  return (
    <div className={cn("rounded-xl border border-border bg-card shadow-xs", className)}>
      <div className="px-4 py-3 border-b border-border">
        <p className="text-sm font-semibold text-foreground">Urgency-Sorted Tasks</p>
      </div>
      <div className="divide-y divide-border">
        {scores.slice(0, 10).map((s) => (
          <div key={s.id} className="flex items-center gap-3 px-4 py-3">
            <div
              className={cn(
                "flex size-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold",
                s.score >= 80 ? "bg-error/10 text-error" :
                s.score >= 60 ? "bg-warning/10 text-warning" :
                "bg-primary/10 text-primary",
              )}
            >
              {s.score}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{s.label}</p>
              <p className="text-xs text-muted-foreground">{s.courseCode} &middot; {s.type}</p>
            </div>
            <div className="text-xs text-muted-foreground whitespace-nowrap">
              {s.factors.daysRemaining > 0 ? `${s.factors.daysRemaining}d left` : "Overdue"}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
