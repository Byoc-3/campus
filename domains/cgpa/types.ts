import type { Entity, Timestamps } from "../shared/types";

export interface CGPARecord extends Entity, Timestamps {
  userId: string;
  totalCredits: number;
  totalEarnedPoints: number;
  cumulativeGPA: number;
  semesterCount: number;
  lastCalculated: string;
}

export interface SemesterGPA {
  semesterId: string;
  semesterName: string;
  gpa: number;
  totalCredits: number;
  totalEarnedPoints: number;
  courseCount: number;
}
