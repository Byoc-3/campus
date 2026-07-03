import type { Assignment } from "@/features/assignments/types";
import type { ExamEntry } from "@/features/exams/types";
import type { ClassEntry } from "@/features/timetable/types";
import type { TodayFocus } from "../types";
import {
  getToday,
  getCurrentMinutes,
  getCurrentDayOfWeek,
  timeToMinutes,
  isOverdue,
} from "../utils";

export function computeTodayFocus(
  assignments: Assignment[],
  exams: ExamEntry[],
  classes: ClassEntry[],
): TodayFocus {
  const today = getToday();
  const nowMinutes = getCurrentMinutes();
  const todayDay = getCurrentDayOfWeek();

  const pendingAssignments = assignments.filter((a) => a.status !== "completed");
  const overdueAssignments = pendingAssignments.filter((a) => isOverdue(a.dueDate));
  const upcomingExams = exams.filter((e) => e.date >= today);
  const todayClasses = classes.filter((c) => c.day === todayDay);

  const priorityOrder: Record<string, number> = { high: 0, medium: 1, low: 2 };

  const upcomingClasses = todayClasses.filter((c) => timeToMinutes(c.startTime) > nowMinutes);
  const currentClass = todayClasses.find(
    (c) => nowMinutes >= timeToMinutes(c.startTime) && nowMinutes < timeToMinutes(c.endTime),
  );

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

  if (currentClass) {
    return {
      type: "class",
      title: `Attend ${currentClass.courseCode}`,
      description: `You are currently in ${currentClass.courseName} with ${currentClass.lecturer} at ${currentClass.venue}.`,
      action: `Stay focused until ${currentClass.endTime}`,
      priority: "critical",
      relatedCourse: currentClass.courseCode,
      relatedId: currentClass.id,
    };
  }

  if (overdueAssignments.length > 0) {
    const mostUrgent = overdueAssignments.sort(
      (a, b) => a.dueDate.localeCompare(b.dueDate) || priorityOrder[a.priority] - priorityOrder[b.priority],
    )[0];
    return {
      type: "assignment",
      title: `Finish ${mostUrgent.title}`,
      description: `This ${mostUrgent.courseCode} assignment is overdue. Submit as soon as possible.`,
      action: `Work on ${mostUrgent.title}`,
      priority: "critical",
      relatedCourse: mostUrgent.courseCode,
      relatedId: mostUrgent.id,
    };
  }

  if (criticalExams.length > 0) {
    const exam = criticalExams[0];
    const diff = new Date(`${exam.date}T00:00:00`).getTime() - new Date().getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return {
      type: "exam",
      title: `Prepare for ${exam.courseCode}`,
      description: `Your ${exam.courseName} exam is in ${days} day${days === 1 ? "" : "s"}. Start intensive revision.`,
      action: `Review ${exam.courseCode} for 45 minutes`,
      priority: "critical",
      relatedCourse: exam.courseCode,
      relatedId: exam.id,
    };
  }

  if (nearExams.length > 0) {
    const exam = nearExams[0];
    const diff = new Date(`${exam.date}T00:00:00`).getTime() - new Date().getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return {
      type: "exam",
      title: `Begin revision for ${exam.courseCode}`,
      description: `Your ${exam.courseName} exam is in ${days} days. Start planning your revision.`,
      action: `Create study plan for ${exam.courseCode}`,
      priority: "high",
      relatedCourse: exam.courseCode,
      relatedId: exam.id,
    };
  }

  const dueSoonAssignments = pendingAssignments
    .filter((a) => {
      const diff = new Date(`${a.dueDate}T00:00:00`).getTime() - new Date().getTime();
      return Math.ceil(diff / (1000 * 60 * 60 * 24)) <= 2;
    })
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate) || priorityOrder[a.priority] - priorityOrder[b.priority]);

  if (dueSoonAssignments.length > 0) {
    const a = dueSoonAssignments[0];
    return {
      type: "assignment",
      title: `Work on ${a.title}`,
      description: `This ${a.courseCode} assignment is due soon. Make progress today.`,
      action: `Spend 30 minutes on ${a.title}`,
      priority: "high",
      relatedCourse: a.courseCode,
      relatedId: a.id,
    };
  }

  if (upcomingClasses.length > 0) {
    const nextClass = upcomingClasses[0];
    return {
      type: "class",
      title: `Attend ${nextClass.courseCode}`,
      description: `Your next class, ${nextClass.courseName}, starts soon. Be prepared.`,
      action: `Get ready for ${nextClass.courseCode}`,
      priority: "medium",
      relatedCourse: nextClass.courseCode,
      relatedId: nextClass.id,
    };
  }

  if (pendingAssignments.length > 0) {
    const a = pendingAssignments[0];
    return {
      type: "assignment",
      title: `Review ${a.title}`,
      description: `You have ${pendingAssignments.length} pending assignment${pendingAssignments.length === 1 ? "" : "s"}. Start with the highest priority.`,
      action: `Spend 20 minutes on ${a.title}`,
      priority: "medium",
      relatedCourse: a.courseCode,
      relatedId: a.id,
    };
  }

  return {
    type: "free",
    title: "You're all caught up",
    description: "No urgent tasks. Use this time to review notes, study ahead, or take a break.",
    action: "Review past materials or relax",
    priority: "low",
  };
}
