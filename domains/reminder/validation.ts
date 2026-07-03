import { z } from "zod";
import {
  dateStringSchema,
  timeStringSchema,
  nonEmptyStringSchema,
  prioritySchema,
} from "../shared/validation";

export const reminderSchema = z.object({
  id: z.string(),
  userId: z.string(),
  title: nonEmptyStringSchema.max(200),
  description: z.string().max(1000).default(""),
  dueDate: dateStringSchema,
  dueTime: timeStringSchema.nullable(),
  priority: prioritySchema,
  status: z.enum(["pending", "dismissed", "snoozed"]),
  relatedEntityType: z
    .enum(["assignment", "exam", "class", "study", "general"])
    .nullable(),
  relatedEntityId: z.string().nullable(),
  snoozedUntil: z.string().nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const createReminderSchema = z.object({
  title: nonEmptyStringSchema.max(200),
  description: z.string().max(1000).default(""),
  dueDate: dateStringSchema,
  dueTime: timeStringSchema.nullable().optional(),
  priority: prioritySchema.default("medium"),
  relatedEntityType: z
    .enum(["assignment", "exam", "class", "study", "general"])
    .nullable()
    .optional(),
  relatedEntityId: z.string().nullable().optional(),
});

export type ReminderSchema = z.infer<typeof reminderSchema>;
export type CreateReminderSchema = z.infer<typeof createReminderSchema>;
