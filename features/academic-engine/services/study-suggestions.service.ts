import type { Assignment } from "@/features/assignments/types";
import type { ExamEntry } from "@/features/exams/types";
import type { ClassEntry } from "@/features/timetable/types";
import type { StudySuggestion, FreeTimeAnalysis } from "../types";
import { getToday, getCurrentDayOfWeek, timeToMinutes, isOverdue, generateId, getCurrentMinutes } from "../utils";
import { computeFreeTimeAnalysis } from "./free-time-analysis.service";

export function computeStudySuggestions(
  assignments: Assignment[],
  exams: ExamEntry[],
  classes: ClassEntry[],
): StudySuggestion[] {
  const today = getToday();
  const todayDay = getCurrentDayOfWeek();
  const suggestions: StudySuggestion[] = [];

  const pendingAssignments = assignments.filter((a) => a.status !== "completed");
  const overdueAssignments = pendingAssignments.filter((a) => isOverdue(a.dueDate));
  const upcomingExams = exams.filter((e) => e.date >= today);
  const todayClasses = classes.filter((c) => c.day === todayDay);
  const freeTime = computeFreeTimeAnalysis(classes);

  const criticalExams = upcomingExams.filter((e) => {
    const diff = new Date(`${e.date}T00:00:00`).getTime() - new Date().getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days <= 3;
  });

  const nearExams = upcomingExams.filter((e) => {
    const diff = new Date(`${e.date}T00:00:00`).getTime() - new Date().getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days <= 7;
  });

  for (const exam of criticalExams) {
    const diff = new Date(`${exam.date}T00:00:00`).getTime() - new Date().getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    suggestions.push({
      id: generateId(),
      type: "exam_revision",
      message: `Review ${exam.courseCode} for 30 minutes. Your exam is in ${days} day${days === 1 ? "" : "s"}.`,
      action: `Open ${exam.courseCode} notes`,
      priority: 100,
      relatedCourse: exam.courseCode,
    });
  }

  for (const exam of nearExams) {
    if (criticalExams.includes(exam)) continue;
    const diff = new Date(`${exam.date}T00:00:00`).getTime() - new Date().getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    suggestions.push({
      id: generateId(),
      type: "exam_revision",
      message: `Begin revision for ${exam.courseCode}. You have ${days} days until the exam.`,
      action: `Create study plan for ${exam.courseCode}`,
      priority: 80,
      relatedCourse: exam.courseCode,
    });
  }

  if (todayClasses.length === 0 && overdueAssignments.length > 0) {
    const overdue = overdueAssignments[0];
    suggestions.push({
      id: generateId(),
      type: "catch_up",
      message: `You have no classes today. Use this time to catch up on overdue ${overdue.courseCode} assignment: ${overdue.title}.`,
      action: `Open ${overdue.title}`,
      priority: 90,
      relatedCourse: overdue.courseCode,
    });
  }

  if (freeTime.longestBlockMinutes >= 120) {
    const target = criticalExams.length > 0
      ? criticalExams[0].courseCode
      : nearExams.length > 0
        ? nearExams[0].courseCode
        : pendingAssignments.length > 0
          ? pendingAssignments[0].courseCode
          : "your studies";
    const hours = Math.floor(freeTime.longestBlockMinutes / 60);
    const mins = freeTime.longestBlockMinutes % 60;
    const blockDesc = hours > 0 ? `${hours}h ${mins}m` : `${mins} minutes`;
    suggestions.push({
      id: generateId(),
      type: "gap_utilization",
      message: `You have a ${blockDesc} free block today. Use it to study ${target}.`,
      action: `Study ${target}`,
      priority: 70,
      relatedCourse: typeof target === "string" ? target : undefined,
    });
  }

  if (pendingAssignments.length > 0 && overdueAssignments.length === 0) {
    const dueSoon = pendingAssignments
      .filter((a) => {
        const diff = new Date(`${a.dueDate}T00:00:00`).getTime() - new Date().getTime();
        return Math.ceil(diff / (1000 * 60 * 60 * 24)) <= 3;
      })
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
    if (dueSoon.length > 0) {
      const a = dueSoon[0];
      suggestions.push({
        id: generateId(),
        type: "assignment_work",
        message: `Spend 25 minutes on ${a.courseCode} assignment: ${a.title}. It's due soon.`,
        action: `Work on ${a.title}`,
        priority: 75,
        relatedCourse: a.courseCode,
      });
    }
  }

  if (suggestions.length === 0) {
    suggestions.push({
      id: generateId(),
      type: "relax",
      message: "All caught up! Take a break or review past materials to stay sharp.",
      action: "Review notes",
      priority: 10,
    });
  }

  return suggestions.sort((a, b) => b.priority - a.priority);
}
