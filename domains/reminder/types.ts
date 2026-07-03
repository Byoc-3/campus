import type { Entity, Timestamps, Priority } from "../shared/types";

export type ReminderStatus = "pending" | "dismissed" | "snoozed";

export interface Reminder extends Entity, Timestamps {
  userId: string;
  title: string;
  description: string;
  dueDate: string;
  dueTime: string | null;
  priority: Priority;
  status: ReminderStatus;
  relatedEntityType: "assignment" | "exam" | "class" | "study" | "general" | null;
  relatedEntityId: string | null;
  snoozedUntil: string | null;
}
