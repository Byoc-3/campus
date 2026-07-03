"use client";

import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useFreeTimeAnalysis } from "../selectors";

export function FreeTimeBlocks({ className }: { className?: string }) {
  const analysis = useFreeTimeAnalysis();

  if (analysis.blocks.length === 0) {
    return (
      <div className={cn("rounded-xl border border-border bg-card p-6 text-center", className)}>
        <p className="text-sm text-muted-foreground">No free time today.</p>
      </div>
    );
  }

  const formatDuration = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
  };

  return (
    <div className={cn("rounded-xl border border-border bg-card shadow-xs", className)}>
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        <Clock className="size-4 text-primary" />
        <p className="text-sm font-semibold text-foreground">Free Time Today</p>
        <span className="ml-auto text-xs text-muted-foreground">
          {formatDuration(analysis.totalFreeMinutes)} total
        </span>
      </div>
      <div className="divide-y divide-border">
        {analysis.blocks.map((block, i) => (
          <div key={i} className="flex items-center justify-between px-4 py-2.5">
            <div className="flex items-center gap-3">
              <div className="flex size-2 rounded-full bg-primary/40" />
              <div>
                <p className="text-sm text-foreground">{block.start} &ndash; {block.end}</p>
                <p className="text-xs text-muted-foreground">
                  {formatDuration(block.durationMinutes)}
                  {block.durationMinutes >= 30 ? " &middot; Study window" : " &middot; Short break"}
                </p>
              </div>
            </div>
            <div
              className="h-2 rounded-full bg-primary/10"
              style={{ width: `${Math.min(60, (block.durationMinutes / analysis.longestBlockMinutes) * 60)}px` }}
            >
              <div
                className="h-full w-full rounded-full bg-primary/60"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
