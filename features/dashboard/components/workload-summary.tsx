"use client";

import { AlertTriangle, BookOpen, CalendarDays, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { formatDuration } from "@/features/daily-planner/utils";
import type { WorkloadMetrics } from "@/features/daily-planner/types";

interface WorkloadSummaryProps {
  workload: WorkloadMetrics;
  className?: string;
}

const levelConfig = {
  light: { color: "bg-emerald-500/10 text-emerald-600", label: "Light" },
  moderate: { color: "bg-amber-500/10 text-amber-600", label: "Moderate" },
  heavy: { color: "bg-orange-500/10 text-orange-600", label: "Heavy" },
  overloaded: { color: "bg-rose-500/10 text-rose-600", label: "Overloaded" },
};

export function WorkloadSummary({ workload, className }: WorkloadSummaryProps) {
  const level = levelConfig[workload.workloadLevel];

  return (
    <Card className={cn(className)}>
      <CardHeader className="flex-row items-center justify-between">
        <CardTitle>Workload</CardTitle>
        <Badge variant="outline" size="sm" className={cn("font-normal", level.color)}>
          {level.label}
        </Badge>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Clock className="size-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                ~{formatDuration(workload.estimatedStudyMinutesToday)}
              </p>
              <p className="text-xs text-muted-foreground">Study time today</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600">
              <BookOpen className="size-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                {workload.totalPendingAssignments}
              </p>
              <p className="text-xs text-muted-foreground">Pending assignments</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex size-8 items-center justify-center rounded-lg bg-rose-500/10 text-rose-600">
              <CalendarDays className="size-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">
                {workload.upcomingExamsCount}
              </p>
              <p className="text-xs text-muted-foreground">Upcoming exams</p>
            </div>
          </div>

          {workload.overdueCount > 0 && (
            <div className="flex items-center gap-3">
              <div className="flex size-8 items-center justify-center rounded-lg bg-rose-500/10 text-rose-600">
                <AlertTriangle className="size-4" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {workload.overdueCount}
                </p>
                <p className="text-xs text-muted-foreground">Overdue</p>
              </div>
            </div>
          )}

          {workload.weeklyStudyMinutes > 0 && (
            <div className="flex items-center gap-3">
              <div className="flex size-8 items-center justify-center rounded-lg bg-violet-500/10 text-violet-600">
                <Clock className="size-4" />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  ~{formatDuration(workload.weeklyStudyMinutes)} this week
                </p>
                <p className="text-xs text-muted-foreground">Weekly study estimate</p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
