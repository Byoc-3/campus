import type { Entity, Timestamps } from "../shared/types";

export type NotificationType =
  | "assignment_due"
  | "exam_reminder"
  | "class_reminder"
  | "grade_posted"
  | "study_reminder"
  | "conflict_alert"
  | "system"
  | "achievement";

export interface Notification extends Entity, Timestamps {
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  relatedEntityType: string | null;
  relatedEntityId: string | null;
  actionUrl: string | null;
}
