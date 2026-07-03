import { z } from "zod";
import { nonEmptyStringSchema } from "../shared/validation";

export const notificationSchema = z.object({
  id: z.string(),
  userId: z.string(),
  type: z.enum([
    "assignment_due",
    "exam_reminder",
    "class_reminder",
    "grade_posted",
    "study_reminder",
    "conflict_alert",
    "system",
    "achievement",
  ]),
  title: nonEmptyStringSchema.max(200),
  message: nonEmptyStringSchema.max(1000),
  isRead: z.boolean().default(false),
  relatedEntityType: z.string().nullable(),
  relatedEntityId: z.string().nullable(),
  actionUrl: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const createNotificationSchema = z.object({
  type: z.enum([
    "assignment_due",
    "exam_reminder",
    "class_reminder",
    "grade_posted",
    "study_reminder",
    "conflict_alert",
    "system",
    "achievement",
  ]),
  title: nonEmptyStringSchema.max(200),
  message: nonEmptyStringSchema.max(1000),
  relatedEntityType: z.string().nullable().optional(),
  relatedEntityId: z.string().nullable().optional(),
  actionUrl: z.string().nullable().optional(),
});

export type NotificationSchema = z.infer<typeof notificationSchema>;
export type CreateNotificationSchema = z.infer<typeof createNotificationSchema>;
