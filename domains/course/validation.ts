import { z } from "zod";
import {
  courseCodeSchema,
  courseNameSchema,
  creditUnitsSchema,
  nonEmptyStringSchema,
} from "../shared/validation";

export const courseSchema = z.object({
  id: z.string(),
  semesterId: z.string(),
  userId: z.string(),
  code: courseCodeSchema,
  name: courseNameSchema,
  creditUnits: creditUnitsSchema,
  lecturer: z.string().max(100).nullable(),
  venue: z.string().max(100).nullable(),
  color: nonEmptyStringSchema.max(20),
  syllabus: z.string().max(10000).nullable(),
  faculty: z.string().max(100).nullable(),
  department: z.string().max(100).nullable(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const createCourseSchema = z.object({
  semesterId: z.string(),
  code: courseCodeSchema,
  name: courseNameSchema,
  creditUnits: creditUnitsSchema,
  lecturer: z.string().max(100).nullable().optional(),
  venue: z.string().max(100).nullable().optional(),
  color: nonEmptyStringSchema.max(20),
  faculty: z.string().max(100).nullable().optional(),
  department: z.string().max(100).nullable().optional(),
});

export type CourseSchema = z.infer<typeof courseSchema>;
export type CreateCourseSchema = z.infer<typeof createCourseSchema>;
