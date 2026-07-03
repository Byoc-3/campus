import type { AssignmentStatus, ExamStatus, SemesterStatus } from "../types";
import { getToday } from "./date";

export function calculateAssignmentStatus(
  dueDate: string,
  completed: boolean,
): AssignmentStatus {
  if (completed) return "completed";
  if (dueDate < getToday()) return "overdue";
  return "pending";
}

export function calculateExamStatus(
  date: string,
  startTime: string,
  endTime: string,
): ExamStatus {
  const now = new Date();
  const examDate = new Date(date + "T00:00:00");

  if (examDate.toDateString() !== now.toDateString()) {
    return examDate > now ? "upcoming" : "completed";
  }

  const [sH, sM] = startTime.split(":").map(Number);
  const [eH, eM] = endTime.split(":").map(Number);
  const startMinutes = sH * 60 + sM;
  const endMinutes = eH * 60 + eM;
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  if (nowMinutes < startMinutes) return "upcoming";
  if (nowMinutes >= endMinutes) return "completed";
  return "ongoing";
}

export function calculateSemesterStatus(
  startDate: string,
  endDate: string,
): SemesterStatus {
  const today = getToday();
  if (today < startDate) return "upcoming";
  if (today > endDate) return "completed";
  return "active";
}
