import { create } from "zustand";
import { persist } from "zustand/middleware";
import { useAssignmentStore } from "@/store/assignment-store";
import { useExamStore } from "@/store/exam-store";
import { useTimetableStore } from "@/store/timetable-store";
import type { Reminder, ReminderPreferences } from "../types";
import { DEFAULT_REMINDER_PREFERENCES } from "../types";
import { runAutomation } from "../services/automation.service";

interface NotificationState {
  reminders: Reminder[];
  preferences: ReminderPreferences;
}

interface NotificationActions {
  addReminder: (reminder: Reminder) => void;
  dismissReminder: (id: string) => void;
  completeReminder: (id: string) => void;
  snoozeReminder: (id: string, until: string) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  updatePreferences: (prefs: Partial<ReminderPreferences>) => void;
  resetPreferences: () => void;
  reset: () => void;
  refreshReminders: () => void;
}

type NotificationStore = NotificationState & NotificationActions;

export const useNotificationStore = create<NotificationStore>()(
  persist(
    (set, get) => ({
      reminders: [],
      preferences: { ...DEFAULT_REMINDER_PREFERENCES },

      addReminder: (reminder) =>
        set((s) => ({
          reminders: [...s.reminders, reminder],
        })),

      dismissReminder: (id) =>
        set((s) => ({
          reminders: s.reminders.map((r) =>
            r.id === id ? { ...r, status: "dismissed" as const, updatedAt: new Date().toISOString() } : r,
          ),
        })),

      completeReminder: (id) =>
        set((s) => ({
          reminders: s.reminders.map((r) =>
            r.id === id ? { ...r, status: "completed" as const, isRead: true, updatedAt: new Date().toISOString() } : r,
          ),
        })),

      snoozeReminder: (id, until) =>
        set((s) => ({
          reminders: s.reminders.map((r) =>
            r.id === id
              ? { ...r, status: "snoozed" as const, snoozedUntil: until, updatedAt: new Date().toISOString() }
              : r,
          ),
        })),

      markRead: (id) =>
        set((s) => ({
          reminders: s.reminders.map((r) =>
            r.id === id ? { ...r, isRead: true, updatedAt: new Date().toISOString() } : r,
          ),
        })),

      markAllRead: () =>
        set((s) => ({
          reminders: s.reminders.map((r) => ({ ...r, isRead: true, updatedAt: new Date().toISOString() })),
        })),

      updatePreferences: (prefs) =>
        set((s) => ({
          preferences: { ...s.preferences, ...prefs },
        })),

      resetPreferences: () =>
        set({ preferences: { ...DEFAULT_REMINDER_PREFERENCES } }),

      reset: () =>
        set({ reminders: [], preferences: { ...DEFAULT_REMINDER_PREFERENCES } }),

      refreshReminders: () => {
        const state = get();
        if (!state.preferences.enabled) return;

        const assignments = useAssignmentStore.getState().assignments;
        const exams = useExamStore.getState().exams;
        const classes = useTimetableStore.getState().classes;

        const { reminders: newReminders, staleKeys } = runAutomation(
          assignments,
          exams,
          classes,
          state.preferences,
          state.reminders,
        );

        set((s) => ({
          reminders: [
            ...newReminders.filter((r) => !staleKeys.has(r.id)),
            ...s.reminders.filter((r) => staleKeys.has(r.id) || r.status !== "pending"),
          ],
        }));
      },
    }),
    {
      name: "campus-brain-notifications",
      partialize: (state) => ({
        reminders: state.reminders,
        preferences: state.preferences,
      }),
    },
  ),
);
