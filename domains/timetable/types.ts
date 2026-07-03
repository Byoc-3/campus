import type { Entity, Timestamps, DayOfWeek } from "../shared/types";

export interface ClassSession extends Entity, Timestamps {
  userId: string;
  courseId: string;
  semesterId: string;
  courseCode: string;
  courseName: string;
  day: DayOfWeek;
  startTime: string;
  endTime: string;
  venue: string;
  lecturer: string;
  color: string;
  faculty: string | null;
  sessionType: "lecture" | "tutorial" | "lab" | "seminar";
}

export interface TimetableSlot {
  day: DayOfWeek;
  startTime: string;
  endTime: string;
  courseCode: string;
  courseName: string;
  venue: string;
  lecturer: string;
  color: string;
}
