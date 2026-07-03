import type { Assignment } from "@/features/assignments/types";
import type { WeeklyProgress } from "../types";
import { isThisWeek } from "../utils";

export function computeWeeklyProgress(
  assignments: Assignment[],
): WeeklyProgress {
  const weeklyAssignments = assignments.filter((a) => isThisWeek(a.dueDate));
  const weeklyCompleted = weeklyAssignments.filter((a) => a.status === "completed").length;
  const weeklyTotal = weeklyAssignments.length;

  const lastWeekAssignments = assignments.filter((a) => {
    const now = new Date();
    const startOfLastWeek = new Date(now);
    startOfLastWeek.setDate(now.getDate() - now.getDay() - 7);
    startOfLastWeek.setHours(0, 0, 0, 0);
    const endOfLastWeek = new Date(startOfLastWeek);
    endOfLastWeek.setDate(startOfLastWeek.getDate() + 6);
    endOfLastWeek.setHours(23, 59, 59, 999);
    const d = new Date(a.dueDate + "T00:00:00");
    return d >= startOfLastWeek && d <= endOfLastWeek;
  });
  const lastWeekCompleted = lastWeekAssignments.filter((a) => a.status === "completed").length;
  const lastWeekTotal = lastWeekAssignments.length || 1;

  const thisWeekRate = weeklyTotal > 0 ? weeklyCompleted / weeklyTotal : 0;
  const lastWeekRate = lastWeekTotal > 0 ? lastWeekCompleted / lastWeekTotal : 0;

  let assignmentTrend: "improving" | "stable" | "declining";
  const diff = thisWeekRate - lastWeekRate;
  if (diff > 0.1) assignmentTrend = "improving";
  else if (diff < -0.1) assignmentTrend = "declining";
  else assignmentTrend = "stable";

  const completionPercentage = weeklyTotal > 0 ? Math.round((weeklyCompleted / weeklyTotal) * 100) : 100;
  const upcomingDeadlines = assignments.filter((a) => {
    if (a.status === "completed") return false;
    const diff = new Date(a.dueDate + "T00:00:00").getTime() - new Date().getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24)) <= 7;
  }).length;

  const allTimeCompletion = assignments.length > 0
    ? assignments.filter((a) => a.status === "completed").length / assignments.length
    : 0;
  const studyConsistencyScore = Math.round(allTimeCompletion * 100);

  return {
    completionPercentage,
    assignmentTrend,
    upcomingDeadlines,
    studyConsistencyScore,
    totalCompletedThisWeek: weeklyCompleted,
    totalPending: assignments.filter((a) => a.status !== "completed").length,
  };
}
