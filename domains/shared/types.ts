export interface Entity {
  id: string;
}

export interface Timestamps {
  createdAt: string;
  updatedAt: string;
}

export type Priority = "low" | "medium" | "high";

export type AssignmentStatus = "pending" | "overdue" | "completed";

export type DayOfWeek = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type ExamStatus = "upcoming" | "ongoing" | "completed";

export type SemesterStatus = "active" | "completed" | "upcoming";

export const PRIORITY_ORDER: Record<Priority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

export const DAY_LABELS: Record<DayOfWeek, string> = {
  0: "Sunday",
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
  6: "Saturday",
};
