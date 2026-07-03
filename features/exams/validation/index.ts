import { z } from "zod";

export const examFormSchema = z.object({
  courseCode: z
    .string()
    .min(1, "Course code is required")
    .max(20, "Course code too long"),
  courseName: z
    .string()
    .min(1, "Course name is required")
    .max(100, "Course name too long"),
  date: z.string().min(1, "Date is required"),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
  venue: z.string().min(1, "Venue is required").max(100),
  semester: z.string().min(1, "Semester is required").max(50),
  creditUnits: z
    .number()
    .min(1, "Must be at least 1")
    .max(30, "Cannot exceed 30"),
  instructor: z.string().min(1, "Instructor is required").max(100),
  color: z.string().min(1, "Color is required"),
  notes: z.string().max(500).default(""),
});

export type ExamFormValues = z.infer<typeof examFormSchema>;
