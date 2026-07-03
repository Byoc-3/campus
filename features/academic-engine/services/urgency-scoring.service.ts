/**
 * Urgency Scoring Algorithm
 * =========================
 *
 * Formula:
 *   score = baseScore + dueDateContribution + priorityContribution + overdueContribution
 *
 * Where:
 *   baseScore = 50
 *   dueDateContribution = max(0, 40 - daysRemaining * 4)   [capped at 0-40]
 *   priorityContribution:
 *     - high:   +10
 *     - medium:  +5
 *     - low:     +0
 *   overdueContribution:
 *     - overdue: +20
 *     - on time:  +0
 *
 * Final score is clamped to 0-100.
 *
 * Interpretation:
 *   80-100: Critical — act immediately
 *   60-79:  High priority — plan today
 *   40-59:  Medium priority — plan this week
 *   0-39:   Low priority — handle when free
 *
 * Adjustment:
 *   All constants above can be tuned. The dueDateFactor multiplier (4)
 *   controls how quickly urgency rises as deadlines approach.
 *   Increase for sharper urgency curves, decrease for flatter.
 */

import type { Assignment } from "@/features/assignments/types";
import type { ExamEntry } from "@/features/exams/types";
import type { UrgencyScore } from "../types";
import { getDaysBetween, getToday, clamp, generateId, isOverdue } from "../utils";

const BASE_SCORE = 50;
const DUE_DATE_MAX = 40;
const DUE_DATE_FACTOR = 4;
const PRIORITY_BONUS: Record<string, number> = { high: 10, medium: 5, low: 0 };
const OVERDUE_BONUS = 20;

function computeTaskScore(
  daysRemaining: number,
  priority: string,
  overdue: boolean,
): { score: number; dueDateContribution: number; priorityContribution: number; overdueContribution: number } {
  const dueDateContribution = clamp(DUE_DATE_MAX - daysRemaining * DUE_DATE_FACTOR, 0, DUE_DATE_MAX);
  const priorityContribution = PRIORITY_BONUS[priority] ?? 0;
  const overdueContribution = overdue ? OVERDUE_BONUS : 0;
  const score = clamp(BASE_SCORE + dueDateContribution + priorityContribution + overdueContribution, 0, 100);
  return { score, dueDateContribution, priorityContribution, overdueContribution };
}

export function computeUrgencyScores(
  assignments: Assignment[],
  exams: ExamEntry[],
): UrgencyScore[] {
  const today = getToday();
  const scores: UrgencyScore[] = [];

  for (const a of assignments) {
    if (a.status === "completed") continue;
    const daysRemaining = Math.max(0, getDaysBetween(today, a.dueDate));
    const overdue = isOverdue(a.dueDate);
    const { score, dueDateContribution, priorityContribution, overdueContribution } = computeTaskScore(
      daysRemaining,
      a.priority,
      overdue,
    );
    scores.push({
      id: a.id,
      type: "assignment",
      label: a.title,
      courseCode: a.courseCode,
      score,
      factors: { daysRemaining, baseScore: BASE_SCORE, dueDateContribution, priorityContribution, overdueContribution },
    });
  }

  for (const e of exams) {
    if (e.date < today) continue;
    const daysRemaining = Math.max(0, getDaysBetween(today, e.date));
    const priority = daysRemaining <= 3 ? "high" : daysRemaining <= 7 ? "medium" : "low";
    const { score, dueDateContribution, priorityContribution, overdueContribution } = computeTaskScore(
      daysRemaining,
      priority,
      false,
    );
    scores.push({
      id: e.id,
      type: "exam",
      label: e.courseName,
      courseCode: e.courseCode,
      score,
      factors: { daysRemaining, baseScore: BASE_SCORE, dueDateContribution, priorityContribution, overdueContribution },
    });
  }

  return scores.sort((a, b) => b.score - a.score);
}

export function computeHighestUrgencyScore(scores: UrgencyScore[]): UrgencyScore | null {
  return scores.length > 0 ? scores[0] : null;
}
