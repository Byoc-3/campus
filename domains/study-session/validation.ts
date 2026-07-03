import { z } from "zod";
import {
  dateStringSchema,
  timeStringSchema,
  nonEmptyStringSchema,
} from "../shared/validation";

export const studySessionSchema = z.object({
  id: z.string(),
  userId: z.string(),
  courseId: z.string().nullable(),
  semesterId: z.string().nullable(),
  date: dateStringSchema,
  startTime: timeStringSchema,
  endTime: timeStringSchema,
  durationMinutes: z.number().int().min(1),
  topic: nonEmptyStringSchema.max(200),
  notes: z.string().max(2000).default(""),
  isCompleted: z.boolean().default(false),
  focusScore: z.number().int().min(0).max(100).default(0),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const createStudySessionSchema = z.object({
  courseId: z.string().nullable().optional(),
  date: dateStringSchema,
  startTime: timeStringSchema,
  endTime: timeStringSchema,
  topic: nonEmptyStringSchema.max(200),
  notes: z.string().max(2000).default(""),
});

export type StudySessionSchema = z.infer<typeof studySessionSchema>;
export type CreateStudySessionSchema = z.infer<typeof createStudySessionSchema>;
