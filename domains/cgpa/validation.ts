import { z } from "zod";

export const cgpaRecordSchema = z.object({
  id: z.string(),
  userId: z.string(),
  totalCredits: z.number().min(0),
  totalEarnedPoints: z.number().min(0),
  cumulativeGPA: z.number().min(0).max(5),
  semesterCount: z.number().int().min(0),
  lastCalculated: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const semesterGpaSchema = z.object({
  semesterId: z.string(),
  semesterName: z.string(),
  gpa: z.number().min(0).max(5),
  totalCredits: z.number().min(0),
  totalEarnedPoints: z.number().min(0),
  courseCount: z.number().int().min(0),
});

export type CGPARecordSchema = z.infer<typeof cgpaRecordSchema>;
export type SemesterGPASchema = z.infer<typeof semesterGpaSchema>;
