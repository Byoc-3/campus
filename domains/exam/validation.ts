import { z } from "zod";
import {
  courseCodeSchema,
  courseNameSchema,
  dateStringSchema,
  timeStringSchema,
  nonEmptyStringSchema,
  creditUnitsSchema,
} from "../shared/validation";

export const examSchema = z.object({
  id: z.string(),
  userId: z.string(),
  courseId: z.string(),
  semesterId: z.string(),
  courseCode: courseCodeSchema,
  courseName: courseNameSchema,
  date: dateStringSchema,
  startTime: timeStringSchema,
  endTime: timeStringSchema,
  venue: nonEmptyStringSchema.max(100),
  creditUnits: creditUnitsSchema,
  instructor: nonEmptyStringSchema.max(100),
  color: nonEmptyStringSchema.max(20),
  notes: z.string().max(500).default(""),
  status: z.enum(["upcoming", "ongoing", "completed"]),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const createExamSchema = z.object({
  courseId: z.string(),
  date: dateStringSchema,
  startTime: timeStringSchema,
  endTime: timeStringSchema,
  venue: nonEmptyStringSchema.max(100),
  creditUnits: creditUnitsSchema.default(3),
  instructor: nonEmptyStringSchema.max(100),
  color: nonEmptyStringSchema.max(20).default("rose"),
  notes: z.string().max(500).default(""),
});

export type ExamSchema = z.infer<typeof examSchema>;
export type CreateExamSchema = z.infer<typeof createExamSchema>;
