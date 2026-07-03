import { useMemo } from "react";
import { useNotificationStore } from "../store/notification-store";
import type { Reminder, ReminderPriority } from "../types";
import { getToday } from "../utils";

function isReminderActive(r: Reminder, now: Date): boolean {
  if (r.status !== "pending") return false;
  if (r.snoozedUntil && new Date(r.snoozedUntil) > now) return false;
  return true;
}

export function useReminders(): Reminder[] {
  return useNotificationStore((s) => s.reminders);
}

export function usePendingReminders(): Reminder[] {
  const reminders = useNotificationStore((s) => s.reminders);
  return useMemo(() => {
    const now = new Date();
    return reminders.filter((r) => isReminderActive(r, now));
  }, [reminders]);
}

export function useTodayReminders(): Reminder[] {
  const reminders = useNotificationStore((s) => s.reminders);
  return useMemo(() => {
    const today = getToday();
    const now = new Date();
    return reminders.filter(
      (r) => r.triggerAt.startsWith(today) && isReminderActive(r, now),
    );
  }, [reminders]);
}

export function useUpcomingReminders(): Reminder[] {
  const reminders = useNotificationStore((s) => s.reminders);
  return useMemo(() => {
    const now = new Date();
    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);
    return reminders
      .filter(
        (r) =>
          r.status === "pending" &&
          new Date(r.triggerAt) > now &&
          new Date(r.triggerAt) <= todayEnd,
      )
      .sort((a, b) => new Date(a.triggerAt).getTime() - new Date(b.triggerAt).getTime());
  }, [reminders]);
}

export function useActiveReminders(): Reminder[] {
  const reminders = useNotificationStore((s) => s.reminders);
  return useMemo(() => {
    const now = new Date();
    return reminders
      .filter((r) => {
        if (r.status !== "pending") return false;
        if (r.snoozedUntil && new Date(r.snoozedUntil) > now) return false;
        return new Date(r.triggerAt) <= now;
      })
      .sort((a, b) => new Date(a.triggerAt).getTime() - new Date(b.triggerAt).getTime());
  }, [reminders]);
}

export function useNextReminder(): Reminder | null {
  const reminders = useNotificationStore((s) => s.reminders);
  return useMemo(() => {
    const now = new Date();
    return reminders
      .filter(
        (r) =>
          r.status === "pending" &&
          (!r.snoozedUntil || new Date(r.snoozedUntil) <= now),
      )
      .sort((a, b) => new Date(a.triggerAt).getTime() - new Date(b.triggerAt).getTime())[0] || null;
  }, [reminders]);
}

export function useUnreadCount(): number {
  const reminders = useNotificationStore((s) => s.reminders);
  return useMemo(
    () => reminders.filter((r) => !r.isRead && r.status === "pending").length,
    [reminders],
  );
}

export function useUrgentReminders(): Reminder[] {
  const reminders = useNotificationStore((s) => s.reminders);
  return useMemo(() => {
    const now = new Date();
    return reminders.filter(
      (r) =>
        ["critical", "high"].includes(r.priority) &&
        isReminderActive(r, now),
    );
  }, [reminders]);
}

export function useNotificationPreferences() {
  return useNotificationStore((s) => s.preferences);
}

export function useRemindersBySource(source: Reminder["source"]): Reminder[] {
  const reminders = useNotificationStore((s) => s.reminders);
  return useMemo(() => {
    const now = new Date();
    return reminders.filter(
      (r) => r.source === source && isReminderActive(r, now),
    );
  }, [reminders, source]);
}
