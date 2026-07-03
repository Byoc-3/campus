"use client";

import { Bell, AlertTriangle, Calendar, Clock, BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useActiveReminders, useUrgentReminders, useUpcomingReminders, useUnreadCount } from "../selectors";
import { useNotificationStore } from "../store/notification-store";
import { formatTime12h } from "../utils";
import type { Reminder } from "../types";

function ReminderItem({ reminder, onDismiss }: { reminder: Reminder; onDismiss: (id: string) => void }) {
  const priorityColors: Record<string, string> = {
    critical: "border-l-rose-500 bg-rose-500/5",
    high: "border-l-orange-500 bg-orange-500/5",
    medium: "border-l-amber-500 bg-amber-500/5",
    low: "border-l-muted-foreground/30 bg-muted/30",
  };

  const priorityBadge: Record<string, { variant: "error" | "warning" | "secondary"; label: string }> = {
    critical: { variant: "error", label: "Critical" },
    high: { variant: "warning", label: "High" },
    medium: { variant: "secondary", label: "Medium" },
    low: { variant: "secondary", label: "Low" },
  };

  const timeStr = reminder.triggerAt.split("T")[1]?.slice(0, 5) || "";

  return (
    <div
      className={cn(
        "flex flex-col gap-2 rounded-lg border border-border p-3.5 border-l-4 transition-all duration-150 hover:border-foreground/10 hover:shadow-sm",
        priorityColors[reminder.priority] || priorityColors.low,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-medium text-foreground">{reminder.title}</span>
            <Badge variant={priorityBadge[reminder.priority]?.variant || "secondary"} size="sm">
              {priorityBadge[reminder.priority]?.label || reminder.priority}
            </Badge>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">{reminder.description}</p>
          {timeStr && (
            <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="size-3" />
              {formatTime12h(timeStr)}
            </p>
          )}
        </div>
        <button
          onClick={() => onDismiss(reminder.id)}
          className="shrink-0 text-xs text-muted-foreground hover:text-foreground transition-colors"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}

export function ReminderPanel() {
  const activeReminders = useActiveReminders();
  const urgentReminders = useUrgentReminders();
  const upcomingReminders = useUpcomingReminders();
  const unreadCount = useUnreadCount();
  const dismissReminder = useNotificationStore((s) => s.dismissReminder);

  const showUrgent = urgentReminders.length > 0;

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between">
        <div className="flex items-center gap-2">
          <CardTitle>Reminders</CardTitle>
          {unreadCount > 0 && (
            <Badge variant="error" size="sm">{unreadCount}</Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        {activeReminders.length === 0 ? (
          <div className="py-6 text-center">
            <Bell className="mx-auto size-8 text-muted-foreground/40" />
            <p className="mt-2 text-sm text-muted-foreground">No pending reminders</p>
            <p className="text-xs text-muted-foreground/60">
              Reminders will appear here automatically
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {showUrgent && (
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                  <AlertTriangle className="size-3.5" />
                  Urgent
                </div>
                {urgentReminders.map((r) => (
                  <ReminderItem key={r.id} reminder={r} onDismiss={dismissReminder} />
                ))}
                <hr className="border-border my-2" />
              </div>
            )}

            <div className="space-y-2">
              {!showUrgent && (
                <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Bell className="size-3.5" />
                  Active
                </div>
              )}
              {activeReminders
                .filter((r) => r.priority !== "critical" && r.priority !== "high")
                .map((r) => (
                  <ReminderItem key={r.id} reminder={r} onDismiss={dismissReminder} />
                ))}
            </div>
          </div>
        )}

        {upcomingReminders.length > 0 && (
          <div className="mt-4 pt-3 border-t border-border">
            <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground mb-2">
              <Calendar className="size-3.5" />
              Later Today
            </div>
            <div className="space-y-1.5">
              {upcomingReminders.slice(0, 3).map((r) => {
                const timeStr = r.triggerAt.split("T")[1]?.slice(0, 5) || "";
                return (
                  <div key={r.id} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="size-3 shrink-0" />
                    <span className="shrink-0 font-medium">{formatTime12h(timeStr)}</span>
                    <span className="truncate">{r.title}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
