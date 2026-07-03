import type { CgpaCourse, SemesterEntry } from "../types";
import { GRADE_POINTS } from "../types";

export function computeGpa(courses: CgpaCourse[]): { gpa: number; totalCredits: number; earnedPoints: number } {
  let totalCredits = 0;
  let earnedPoints = 0;

  for (const course of courses) {
    const points = GRADE_POINTS[course.grade] ?? 0;
    totalCredits += course.creditUnits;
    earnedPoints += points * course.creditUnits;
  }

  const gpa = totalCredits > 0 ? earnedPoints / totalCredits : 0;
  return { gpa: Math.round(gpa * 100) / 100, totalCredits, earnedPoints };
}

export function computeCgpa(semesters: SemesterEntry[]): number {
  let totalCredits = 0;
  let totalPoints = 0;

  for (const sem of semesters) {
    for (const course of sem.courses) {
      const points = GRADE_POINTS[course.grade] ?? 0;
      totalCredits += course.creditUnits;
      totalPoints += points * course.creditUnits;
    }
  }

  return totalCredits > 0 ? Math.round((totalPoints / totalCredits) * 100) / 100 : 0;
}

export function getGradeColor(grade: string): string {
  const map: Record<string, string> = {
    A: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    "B+": "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    B: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    "C+": "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    C: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    D: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
    E: "bg-red-500/10 text-red-600 dark:text-red-400",
    F: "bg-error/10 text-error",
  };
  return map[grade] ?? "bg-muted text-muted-foreground";
}

export function getCgpaColor(cgpa: number): string {
  if (cgpa >= 4.5) return "text-emerald-600 dark:text-emerald-400";
  if (cgpa >= 3.5) return "text-blue-600 dark:text-blue-400";
  if (cgpa >= 2.5) return "text-amber-600 dark:text-amber-400";
  if (cgpa >= 1.5) return "text-orange-600 dark:text-orange-400";
  return "text-error";
}

export function getCgpaLabel(cgpa: number): string {
  if (cgpa >= 4.5) return "First Class";
  if (cgpa >= 3.5) return "Second Class Upper";
  if (cgpa >= 2.5) return "Second Class Lower";
  if (cgpa >= 1.5) return "Third Class";
  return "Fail";
}

export function getProgressWidth(cgpa: number): string {
  return `${Math.min(100, (cgpa / 5) * 100)}%`;
}

export function hasGrade(grade: string): boolean {
  return grade !== "F" && GRADE_POINTS[grade] !== undefined && GRADE_POINTS[grade] > 0;
}

export function generateId(): string {
  return crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function computeSemesterStats(semester: SemesterEntry): SemesterEntry {
  const { gpa, totalCredits, earnedPoints } = computeGpa(semester.courses);
  return { ...semester, gpa, totalCredits, earnedPoints };
}
