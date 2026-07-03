import { z } from "zod";
import type { ClassEntry, ClassFormData } from "../types";
import { DAY_ORDER } from "../types";

export const classFormSchema = z
  .object({
    courseCode: z
      .string()
      .min(1, "Course code is required")
      .max(20, "Course code too long"),
    courseName: z
      .string()
      .min(1, "Course name is required")
      .max(100, "Course name too long"),
    lecturer: z
      .string()
      .min(1, "Lecturer is required")
      .max(100, "Lecturer name too long"),
    venue: z
      .string()
      .min(1, "Venue is required")
      .max(100, "Venue too long"),
    day: z.number().min(0).max(6),
    startTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Invalid start time"),
    endTime: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Invalid end time"),
    color: z.string().min(1, "Color is required"),
    faculty: z.string().max(100).optional(),
    semester: z.string().min(1, "Semester is required"),
  })
  .refine((data) => data.endTime > data.startTime, {
    message: "End time must be after start time",
    path: ["endTime"],
  });

export interface ConflictInfo {
  existing: ClassEntry;
  message: string;
}

export function detectConflicts(
  newClass: ClassFormData,
  existingClasses: ClassEntry[],
  excludeId?: string,
): ConflictInfo[] {
  const conflicts: ConflictInfo[] = [];
  const newStart = timeToMinutes(newClass.startTime);
  const newEnd = timeToMinutes(newClass.endTime);

  for (const existing of existingClasses) {
    if (existing.day !== newClass.day) continue;
    if (excludeId && existing.id === excludeId) continue;

    const existingStart = timeToMinutes(existing.startTime);
    const existingEnd = timeToMinutes(existing.endTime);

    if (newStart < existingEnd && existingStart < newEnd) {
      conflicts.push({
        existing,
        message: `Overlaps with ${existing.courseCode} (${existing.courseName}) at ${existing.startTime}-${existing.endTime}`,
      });
    }
  }

  return conflicts;
}

function timeToMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}
