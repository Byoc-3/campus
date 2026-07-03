import { z } from "zod";
import {
  dateStringSchema,
  nonEmptyStringSchema,
} from "../shared/validation";

export const semesterSchema = z.object({
  id: z.string(),
  userId: z.string(),
  name: nonEmptyStringSchema.max(100),
  startDate: dateStringSchema,
  endDate: dateStringSchema,
  status: z.enum(["active", "completed", "upcoming"]),
  academicYear: nonEmptyStringSchema.max(20),
  term: z.enum(["First", "Second", "Summer"]),
  isCurrent: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const createSemesterSchema = z.object({
  name: nonEmptyStringSchema.max(100),
  startDate: dateStringSchema,
  endDate: dateStringSchema,
  academicYear: nonEmptyStringSchema.max(20),
  term: z.enum(["First", "Second", "Summer"]),
});

export type SemesterSchema = z.infer<typeof semesterSchema>;
export type CreateSemesterSchema = z.infer<typeof createSemesterSchema>;
