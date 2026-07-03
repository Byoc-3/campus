import { z } from "zod";
import {
  courseCodeSchema,
  courseNameSchema,
  dateStringSchema,
  nonEmptyStringSchema,
  prioritySchema,
  positiveNumberSchema,
} from "../shared/validation";

export const assignmentSchema = z.object({
  id: z.string(),
  userId: z.string(),
  courseId: z.string(),
  semesterId: z.string(),
  title: nonEmptyStringSchema.max(200),
  description: z.string().max(2000).default(""),
  courseCode: courseCodeSchema,
  courseName: courseNameSchema,
  dueDate: dateStringSchema,
  priority: prioritySchema,
  status: z.enum(["pending", "overdue", "completed"]),
  progress: z.number().int().min(0).max(100).default(0),
  estimatedHours: positiveNumberSchema.max(100).default(1),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const createAssignmentSchema = z.object({
  courseId: z.string(),
  title: nonEmptyStringSchema.max(200),
  description: z.string().max(2000).default(""),
  dueDate: dateStringSchema,
  priority: prioritySchema.default("medium"),
  estimatedHours: positiveNumberSchema.max(100).default(1),
});

export type AssignmentSchema = z.infer<typeof assignmentSchema>;
export type CreateAssignmentSchema = z.infer<typeof createAssignmentSchema>;
