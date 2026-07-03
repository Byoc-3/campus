"use client";

import { BookOpen, Brain, Clock, Coffee } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { TimelineBlock } from "@/features/daily-planner/types";
import { getCurrentMinutes, timeToMinutes } from "@/features/daily-planner/utils";

interface TodayPlanProps {
  timeline: TimelineBlock[];
  className?: string;
}

function formatTime12h(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const period = h >= 12 ? "pm" : "am";
  const hour = h % 12 || 12;
  return hour + ":" + m.toString().padStart(2, "0") + period;
}

const blockConfig = {
  class: {
    icon: BookOpen,
    border: "border-l-blue-500",
    bg: "bg-blue-500/5",
    label: "Class",
    labelBg: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  study: {
    icon: Brain,
    border: "border-l-emerald-500",
    bg: "bg-emerald-500/5",
    label: "Study",
    labelBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  free: {
    icon: Coffee,
    border: "border-l-muted-foreground/30",
    bg: "bg-muted/30",
    label: "Free",
    labelBg: "bg-muted text-muted-foreground",
  },
  break: {
    icon: Coffee,
    border: "border-l-amber-400",
    bg: "bg-amber-500/5",
    label: "Break",
    labelBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  exam: {
    icon: BookOpen,
    border: "border-l-rose-500",
    bg: "bg-rose-500/5",
    label: "Exam",
    labelBg: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
};

export function TodayPlan({ timeline, className }: TodayPlanProps) {
  const nowMinutes = getCurrentMinutes();

  if (timeline.length === 0) {
    return (
      <Card className={cn(className)}>
        <CardHeader>
          <CardTitle>Today&apos;s Plan</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No schedule data available.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={cn(className)}>
      <CardHeader>
        <CardTitle>Today&apos;s Plan</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="relative space-y-1">
          {timeline.map((block, index) => {
            const config = blockConfig[block.type] || blockConfig.free;
            const blockStart = timeToMinutes(block.startTime);
            const blockEnd = timeToMinutes(block.endTime);
            const isPast = blockEnd <= nowMinutes;
            const isCurrent = blockStart <= nowMinutes && blockEnd > nowMinutes;

            return (
              <div
                key={block.id}
                className={cn(
                  "group flex flex-col gap-2 rounded-lg border border-border p-3.5 transition-all duration-150 hover:border-foreground/10 hover:shadow-sm border-l-4",
                  config.border,
                  config.bg,
                  isPast && "opacity-50",
                  isCurrent && "ring-1 ring-primary/30",
                )}
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-background text-xs font-bold shadow-xs">
                    <config.icon className="size-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-medium text-foreground">
                        {block.title || block.type}
                      </span>
                      <Badge variant="outline" size="sm" className={cn("font-normal", config.labelBg)}>
                        {config.label}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {block.courseName || block.description}
                    </p>
                    <div className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                      <Clock className="size-3" />
                      <span>
                        {formatTime12h(block.startTime)} — {formatTime12h(block.endTime)}
                      </span>
                      <span className="text-muted-foreground/60">
                        ({block.durationMinutes}m)
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
