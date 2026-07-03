import type { Entity, Timestamps } from "../shared/types";

export const GRADE_VALUES = {
  A: 5.0,
  "B+": 4.5,
  B: 4.0,
  "C+": 3.5,
  C: 3.0,
  D: 2.0,
  E: 1.0,
  F: 0.0,
} as const;

export type GradeLetter = keyof typeof GRADE_VALUES;

export interface Grade extends Entity, Timestamps {
  userId: string;
  courseId: string;
  semesterId: string;
  courseCode: string;
  courseName: string;
  creditUnits: number;
  grade: GradeLetter;
  gradePoint: number;
  isCompleted: boolean;
}
