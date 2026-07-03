import { z } from "zod";
import {
  courseCodeSchema,
  courseNameSchema,
  timeStringSchema,
  nonEmptyStringSchema,
} from "../shared/validation";

export const classSessionSchema = z.object({
  id: z.string(),
  userId: z.string(),
  courseId: z.string(),
  semesterId: z.string(),
  courseCode: courseCodeSchema,
  courseName: courseNameSchema,
  day: z.number().int().min(0).max(6),
  startTime: timeStringSchema,
  endTime: timeStringSchema,
  venue: nonEmptyStringSchema.max(100),
  lecturer: nonEmptyStringSchema.max(100),
  color: nonEmptyStringSchema.max(20),
  faculty: z.string().max(100).nullable(),
  sessionType: z.enum(["lecture", "tutorial", "lab", "seminar"]),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const createClassSessionSchema = z.object({
  courseId: z.string(),
  day: z.number().int().min(0).max(6),
  startTime: timeStringSchema,
  endTime: timeStringSchema,
  venue: nonEmptyStringSchema.max(100),
  lecturer: nonEmptyStringSchema.max(100),
  color: nonEmptyStringSchema.max(20).default("blue"),
  faculty: z.string().max(100).nullable().optional(),
  sessionType: z.enum(["lecture", "tutorial", "lab", "seminar"]).default("lecture"),
});

export type ClassSessionSchema = z.infer<typeof classSessionSchema>;
export type CreateClassSessionSchema = z.infer<typeof createClassSessionSchema>;
