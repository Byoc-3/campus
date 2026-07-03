import { z } from "zod";

export const academicInfoSchema = z.object({
  university: z.string().min(1, "University name is required").max(100),
  faculty: z.string().min(1, "Faculty is required").max(100),
  department: z.string().min(1, "Department is required").max(100),
  level: z.string().min(1, "Level is required"),
  semester: z.string().min(1, "Semester is required"),
  academicSession: z.string().min(1, "Academic session is required").max(20),
});

export const onboardingClassSchema = z.object({
  courseCode: z.string().min(1, "Course code is required").max(20),
  courseName: z.string().min(1, "Course name is required").max(100),
  day: z.string().min(1, "Day is required"),
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
  venue: z.string().max(100).default(""),
  color: z.string().min(1, "Color is required"),
});

export const onboardingCourseSchema = z.object({
  courseCode: z.string().min(1, "Course code is required").max(20),
  courseName: z.string().min(1, "Course name is required").max(100),
  creditUnits: z.number().int().min(1, "Min 1 credit unit").max(30, "Max 30"),
  lecturer: z.string().max(100).default(""),
  color: z.string().min(1, "Color is required"),
});

export const goalsSchema = z.array(z.string()).min(0);

export type AcademicInfoSchema = z.infer<typeof academicInfoSchema>;
export type OnboardingClassSchema = z.infer<typeof onboardingClassSchema>;
export type OnboardingCourseSchema = z.infer<typeof onboardingCourseSchema>;
