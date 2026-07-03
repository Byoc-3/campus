export type ReminderSource =
  | "assignment"
  | "exam"
  | "class"
  | "study"
  | "daily_plan"
  | "weekly_review"
  | "system";

export type ReminderStatus = "pending" | "dismissed" | "completed" | "snoozed";

export type ReminderPriority = "critical" | "high" | "medium" | "low";

export interface Reminder {
  id: string;
  title: string;
  description: string;
  triggerAt: string;
  priority: ReminderPriority;
  isRead: boolean;
  status: ReminderStatus;
  source: ReminderSource;
  sourceId: string;
  ruleId: string;
  navigationTarget: string;
  snoozedUntil: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ReminderPreferences {
  enabled: boolean;
  assignmentReminders: boolean;
  examReminders: boolean;
  classReminders: boolean;
  studyReminders: boolean;
  dailyBriefing: boolean;
  weeklyReview: boolean;
  missedTaskReminders: boolean;
  quietHoursEnabled: boolean;
  quietHoursStart: string;
  quietHoursEnd: string;
  morningBriefingTime: string;
  weeklyReviewTime: string;
  weeklyReviewDay: number;
  reminderOffsets: {
    assignmentDue: number;
    assignmentDueSoon: number;
    examFar: number;
    examMedium: number;
    examSoon: number;
    examToday: number;
    classReminder: number;
    studyReminder: number;
  };
}

export const DEFAULT_REMINDER_PREFERENCES: ReminderPreferences = {
  enabled: true,
  assignmentReminders: true,
  examReminders: true,
  classReminders: true,
  studyReminders: true,
  dailyBriefing: true,
  weeklyReview: true,
  missedTaskReminders: true,
  quietHoursEnabled: false,
  quietHoursStart: "22:00",
  quietHoursEnd: "07:00",
  morningBriefingTime: "07:00",
  weeklyReviewTime: "09:00",
  weeklyReviewDay: 0,
  reminderOffsets: {
    assignmentDue: 1440,
    assignmentDueSoon: 10080,
    examFar: 10080,
    examMedium: 4320,
    examSoon: 1440,
    examToday: 60,
    classReminder: 30,
    studyReminder: 15,
  },
};

export interface AutomationContext {
  today: string;
  nowMinutes: number;
  currentDayOfWeek: number;
  preferences: ReminderPreferences;
}

export function getAutomationContext(preferences: ReminderPreferences): AutomationContext {
  const now = new Date();
  return {
    today: now.toISOString().split("T")[0],
    nowMinutes: now.getHours() * 60 + now.getMinutes(),
    currentDayOfWeek: now.getDay(),
    preferences,
  };
}
