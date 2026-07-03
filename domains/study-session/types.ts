import type { Entity, Timestamps } from "../shared/types";

export interface StudySession extends Entity, Timestamps {
  userId: string;
  courseId: string | null;
  semesterId: string | null;
  date: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  topic: string;
  notes: string;
  isCompleted: boolean;
  focusScore: number;
}
