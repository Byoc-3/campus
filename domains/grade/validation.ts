import { z } from "zod";
import {
  courseCodeSchema,
  courseNameSchema,
  creditUnitsSchema,
} from "../shared/validation";

export const gradeSchema = z.object({
  id: z.string(),
  userId: z.string(),
  courseId: z.string(),
  semesterId: z.string(),
  courseCode: courseCodeSchema,
  courseName: courseNameSchema,
  creditUnits: creditUnitsSchema,
  grade: z.enum(["A", "B+", "B", "C+", "C", "D", "E", "F"]),
  gradePoint: z.number().min(0).max(5),
  isCompleted: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const createGradeSchema = z.object({
  courseId: z.string(),
  grade: z.enum(["A", "B+", "B", "C+", "C", "D", "E", "F"]),
});

export type GradeSchema = z.infer<typeof gradeSchema>;
export type CreateGradeSchema = z.infer<typeof createGradeSchema>;
