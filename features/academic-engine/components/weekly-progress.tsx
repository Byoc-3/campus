"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { useWeeklyProgress } from "../selectors";
import { cn } from "@/lib/utils";

export function WeeklyProgress({ className }: { className?: string }) {
  const progress = useWeeklyProgress();

  const trendIcon = {
    improving: <TrendingUp className="size-4 text-success" />,
    stable: <Minus className="size-4 text-muted-foreground" />,
    declining: <TrendingDown className="size-4 text-error" />,
  };

  const trendLabel = {
    improving: "Improving",
    stable: "Stable",
    declining: "Declining",
  };

  return (
    <div className={cn("rounded-xl border border-border bg-card shadow-xs", className)}>
      <div className="px-4 py-3 border-b border-border">
        <p className="text-sm font-semibold text-foreground">Weekly Progress</p>
      </div>
      <div className="p-4 space-y-4">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs text-muted-foreground">Completion</span>
            <span className="text-sm font-bold text-foreground">{progress.completionPercentage}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className={cn(
                "h-full rounded-full transition-all",
                progress.completionPercentage >= 80 ? "bg-success" :
                progress.completionPercentage >= 50 ? "bg-warning" :
                "bg-error",
              )}
              style={{ width: `${progress.completionPercentage}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-muted-foreground">Completed this week</p>
            <p className="text-lg font-bold text-foreground">{progress.totalCompletedThisWeek}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Upcoming deadlines</p>
            <p className="text-lg font-bold text-foreground">{progress.upcomingDeadlines}</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Trend:</span>
            <div className="flex items-center gap-1">
              {trendIcon[progress.assignmentTrend]}
              <span className="text-xs font-medium text-foreground">{trendLabel[progress.assignmentTrend]}</span>
            </div>
          </div>
          <span className="text-xs text-muted-foreground">
            {progress.studyConsistencyScore}% consistency
          </span>
        </div>
      </div>
    </div>
  );
}
