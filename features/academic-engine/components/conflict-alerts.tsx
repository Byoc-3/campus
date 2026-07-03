"use client";

import { AlertTriangle, XCircle, Info } from "lucide-react";
import { useConflictDetection } from "../selectors";
import { cn } from "@/lib/utils";

const severityIcon = {
  critical: <XCircle className="size-4" />,
  warning: <AlertTriangle className="size-4" />,
  info: <Info className="size-4" />,
};

const severityStyle = {
  critical: "border-error/20 bg-error/5",
  warning: "border-warning/20 bg-warning/5",
  info: "border-border bg-card",
};

const severityBadge = {
  critical: "bg-error/10 text-error",
  warning: "bg-warning/10 text-warning",
  info: "bg-muted text-muted-foreground",
};

export function ConflictAlerts({ className }: { className?: string }) {
  const conflicts = useConflictDetection();

  if (conflicts.length === 0) {
    return (
      <div className={cn("rounded-xl border border-border bg-card p-6 text-center", className)}>
        <p className="text-sm text-muted-foreground">No conflicts detected.</p>
      </div>
    );
  }

  return (
    <div className={cn("space-y-2", className)}>
      {conflicts.slice(0, 5).map((c) => (
        <div
          key={c.id}
          className={cn("rounded-lg border p-3.5", severityStyle[c.severity])}
        >
          <div className="flex items-start gap-2.5">
            <div className={cn("flex size-7 shrink-0 items-center justify-center rounded-md mt-0.5", severityBadge[c.severity])}>
              {severityIcon[c.severity]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <p className="text-sm font-medium text-foreground">{c.date}</p>
                <span className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded-full uppercase", severityBadge[c.severity])}>
                  {c.severity}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{c.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
