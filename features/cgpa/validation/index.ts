import { z } from "zod";

export const semesterSchema = z.object({
  name: z.string().min(1, "Semester name is required").max(50),
});

export type SemesterFormValues = z.infer<typeof semesterSchema>;

export const courseSchema = z.object({
  courseCode: z
    .string()
    .min(1, "Course code is required")
    .max(20, "Course code too long"),
  courseName: z
    .string()
    .min(1, "Course name is required")
    .max(100, "Course name too long"),
  creditUnits: z
    .number()
    .min(1, "Must be at least 1")
    .max(30, "Cannot exceed 30"),
  grade: z.string().min(1, "Grade is required"),
});

export type CourseFormValues = z.infer<typeof courseSchema>;
