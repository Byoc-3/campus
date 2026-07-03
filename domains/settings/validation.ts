import { z } from "zod";
import { timeStringSchema } from "../shared/validation";

export const settingsSchema = z.object({
  id: z.string(),
  userId: z.string(),
  theme: z.enum(["light", "dark", "system"]),
  language: z.string().max(10).default("en"),
  notificationsEnabled: z.boolean().default(true),
  assignmentReminders: z.boolean().default(true),
  examReminders: z.boolean().default(true),
  classReminders: z.boolean().default(true),
  studyReminders: z.boolean().default(false),
  reminderLeadTimeMinutes: z.number().int().min(5).max(1440).default(60),
  weekStartsOnMonday: z.boolean().default(true),
  workingDays: z.array(z.number().int().min(0).max(6)).default([1, 2, 3, 4, 5]),
  workingHoursStart: timeStringSchema.default("08:00"),
  workingHoursEnd: timeStringSchema.default("22:00"),
  gradeScale: z.enum(["5.0", "4.0"]).default("5.0"),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const updateSettingsSchema = z.object({
  theme: z.enum(["light", "dark", "system"]).optional(),
  language: z.string().max(10).optional(),
  notificationsEnabled: z.boolean().optional(),
  assignmentReminders: z.boolean().optional(),
  examReminders: z.boolean().optional(),
  classReminders: z.boolean().optional(),
  studyReminders: z.boolean().optional(),
  reminderLeadTimeMinutes: z.number().int().min(5).max(1440).optional(),
  weekStartsOnMonday: z.boolean().optional(),
  workingDays: z.array(z.number().int().min(0).max(6)).optional(),
  workingHoursStart: timeStringSchema.optional(),
  workingHoursEnd: timeStringSchema.optional(),
  gradeScale: z.enum(["5.0", "4.0"]).optional(),
});

export type SettingsSchema = z.infer<typeof settingsSchema>;
export type UpdateSettingsSchema = z.infer<typeof updateSettingsSchema>;
