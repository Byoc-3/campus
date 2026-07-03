import type { Entity, Timestamps } from "../shared/types";

export type ThemeMode = "light" | "dark" | "system";

export interface Settings extends Entity, Timestamps {
  userId: string;
  theme: ThemeMode;
  language: string;
  notificationsEnabled: boolean;
  assignmentReminders: boolean;
  examReminders: boolean;
  classReminders: boolean;
  studyReminders: boolean;
  reminderLeadTimeMinutes: number;
  weekStartsOnMonday: boolean;
  workingDays: number[];
  workingHoursStart: string;
  workingHoursEnd: string;
  gradeScale: "5.0" | "4.0";
}
