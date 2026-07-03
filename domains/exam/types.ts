import type { Entity, Timestamps, ExamStatus } from "../shared/types";

export interface Exam extends Entity, Timestamps {
  userId: string;
  courseId: string;
  semesterId: string;
  courseCode: string;
  courseName: string;
  date: string;
  startTime: string;
  endTime: string;
  venue: string;
  creditUnits: number;
  instructor: string;
  color: string;
  notes: string;
  status: ExamStatus;
}
