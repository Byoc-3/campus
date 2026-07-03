import type { Assignment } from "@/features/assignments/types";
import type { ExamEntry } from "@/features/exams/types";
import type { ClassEntry } from "@/features/timetable/types";
import type { AcademicSummary } from "../types";
import { getToday, getCurrentDayOfWeek, isOverdue, isThisWeek } from "../utils";

export function computeAcademicSummary(
  assignments: Assignment[],
  exams: ExamEntry[],
  classes: ClassEntry[],
): AcademicSummary {
  const today = getToday();
  const todayDay = getCurrentDayOfWeek();

  const pendingAssignments = assignments.filter((a) => a.status !== "completed");
  const completedAssignments = assignments.filter((a) => a.status === "completed");
  const overdueAssignments = pendingAssignments.filter((a) => isOverdue(a.dueDate));
  const classesToday = classes.filter((c) => c.day === todayDay);
  const upcomingExams = exams.filter((e) => e.date >= today);

  const weeklyAssignments = assignments.filter((a) => isThisWeek(a.dueDate));
  const weeklyPending = weeklyAssignments.filter((a) => a.status !== "completed").length;
  const weeklyTotal = weeklyAssignments.length || 1;
  const weeklyWorkloadScore = Math.min(100, Math.round((weeklyPending / weeklyTotal) * 100));

  return {
    pendingAssignments: pendingAssignments.length,
    completedAssignments: completedAssignments.length,
    upcomingExams: upcomingExams.length,
    classesToday: classesToday.length,
    overdueWork: overdueAssignments.length,
    weeklyWorkloadScore,
    totalAssignments: assignments.length,
    completionRate: assignments.length > 0
      ? Math.round((completedAssignments.length / assignments.length) * 100)
      : 0,
  };
}
