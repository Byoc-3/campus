import type { Assignment } from "@/features/assignments/types";
import type { ExamEntry } from "@/features/exams/types";
import type { WorkloadMetrics } from "../types";
import { getToday, getDaysBetween, isThisWeek, isOverdue } from "../utils";

export function estimateWorkload(
  assignments: Assignment[],
  exams: ExamEntry[],
): WorkloadMetrics {
  const today = getToday();

  const pending = assignments.filter((a) => a.status !== "completed" && a.status !== "overdue");
  const overdue = assignments.filter((a) => a.status === "overdue" || isOverdue(a.dueDate));
  const completed = assignments.filter((a) => a.status === "completed");
  const dueThisWeek = assignments.filter(
    (a) => a.status !== "completed" && isThisWeek(a.dueDate),
  );

  const upcomingExams = exams.filter((e) => e.date >= today);

  const totalEstimatedMinutes = pending.reduce(
    (sum, a) => sum + (a.estimatedHours || 1) * 60,
    0,
  );
  const weeklyMinutes = dueThisWeek.reduce(
    (sum, a) => sum + (a.estimatedHours || 1) * 60,
    0,
  );

  const pendingCount = pending.length;
  const workloadLevel = computeWorkloadLevel(pendingCount, overdue.length, weeklyMinutes);

  return {
    estimatedStudyMinutesToday: Math.round(totalEstimatedMinutes / 30),
    totalPendingAssignments: pendingCount,
    overdueCount: overdue.length,
    upcomingExamsCount: upcomingExams.length,
    weeklyDeadlineCount: dueThisWeek.length,
    weeklyStudyMinutes: weeklyMinutes,
    workloadLevel,
  };
}

function computeWorkloadLevel(
  pending: number,
  overdue: number,
  weeklyMinutes: number,
): WorkloadMetrics["workloadLevel"] {
  if (overdue >= 3 || weeklyMinutes >= 600 || pending >= 8) return "overloaded";
  if (overdue >= 1 || weeklyMinutes >= 300 || pending >= 4) return "heavy";
  if (weeklyMinutes >= 120 || pending >= 2) return "moderate";
  return "light";
}
