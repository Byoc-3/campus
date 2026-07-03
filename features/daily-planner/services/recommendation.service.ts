import type { DailyPlan, Recommendation } from "../types";
import { generateId } from "../utils";

export function generateRecommendations(plan: DailyPlan): Recommendation[] {
  const recs: Recommendation[] = [];

  const { workload, studyBlocks, timeAnalysis, metadata } = plan;

  if (workload.overdueCount > 0) {
    recs.push({
      id: generateId(),
      type: "deadline_alert",
      message: `You have ${workload.overdueCount} overdue assignment${workload.overdueCount > 1 ? "s" : ""}. Prioritize these first.`,
      action: "Start with the most urgent overdue item",
      priority: 100,
    });
  }

  if (workload.upcomingExamsCount > 0 && studyBlocks.filter((s) => s.type === "exam_revision").length === 0) {
    recs.push({
      id: generateId(),
      type: "exam_alert",
      message: `You have ${workload.upcomingExamsCount} upcoming exam${workload.upcomingExamsCount > 1 ? "s" : ""}. Schedule revision time.`,
      action: "Add exam revision to your study blocks",
      priority: 90,
    });
  }

  if (timeAnalysis.longestBlockMinutes >= 120) {
    recs.push({
      id: generateId(),
      type: "free_time_tip",
      message: `You have a ${Math.round(timeAnalysis.longestBlockMinutes / 60)}h free block. Use it for deep work or focused study.`,
      action: "Plan a focused study session during this window",
      priority: 70,
    });
  }

  if (workload.workloadLevel === "overloaded" || workload.workloadLevel === "heavy") {
    recs.push({
      id: generateId(),
      type: "workload_warning",
      message: workload.workloadLevel === "overloaded"
        ? "Your workload is very heavy. Break tasks into smaller chunks and take breaks."
        : "Your workload is high. Focus on the most urgent items first.",
      action: "Prioritize critical tasks and consider delegating or extending deadlines",
      priority: 80,
    });
  }

  if (studyBlocks.length > 3) {
    recs.push({
      id: generateId(),
      type: "focus",
      message: `You have ${studyBlocks.length} study blocks planned. Use the Pomodoro technique to stay productive.`,
      action: "Set a timer for 25-minute focused sessions",
      priority: 60,
    });
  }

  if (timeAnalysis.totalFreeMinutes < 60 && workload.totalPendingAssignments > 0) {
    recs.push({
      id: generateId(),
      type: "plan_summary",
      message: `You have limited free time today (${Math.round(timeAnalysis.totalFreeMinutes)} min). Make every minute count.`,
      action: "Focus on the highest-priority task first",
      priority: 75,
    });
  }

  if (timeAnalysis.hasGaps && timeAnalysis.totalFreeMinutes >= 120) {
    recs.push({
      id: generateId(),
      type: "break_suggestion",
      message: "You have several free periods. Take short breaks between study sessions to stay fresh.",
      action: "Schedule 5-10 min breaks between study blocks",
      priority: 40,
    });
  }

  recs.sort((a, b) => b.priority - a.priority);

  return recs;
}
