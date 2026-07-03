import { z } from "zod";

export const assignmentSchema = z.object({
  title: z
    .string()
    .min(1, "Assignment title is required")
    .max(200, "Title must be under 200 characters"),
  courseCode: z
    .string()
    .min(1, "Course code is required")
    .max(20, "Course code must be under 20 characters"),
  courseName: z
    .string()
    .min(1, "Course name is required")
    .max(100, "Course name must be under 100 characters"),
  description: z
    .string()
    .max(2000, "Description must be under 2000 characters")
    .optional()
    .or(z.literal("")),
  dueDate: z
    .string()
    .min(1, "Due date is required"),
  priority: z.enum(["low", "medium", "high"]),
  estimatedHours: z
    .number()
    .min(0.5, "Minimum 30 minutes")
    .max(100, "Maximum 100 hours"),
});

export type AssignmentFormValues = z.infer<typeof assignmentSchema>;
