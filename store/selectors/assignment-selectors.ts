import { useAssignmentStore } from "../assignment-store";
import {
  computeStats,
  filterAssignments,
  getTodayDateString,
} from "@/features/assignments/utils/helpers";
import type { Assignment } from "@/features/assignments/types";

export function useAssignmentStats() {
  const assignments = useAssignmentStore((s) => s.assignments);
  return computeStats(assignments);
}

export function useAssignmentsDueToday(): Assignment[] {
  const assignments = useAssignmentStore((s) => s.assignments);
  return filterAssignments(assignments, "today");
}

export function useUrgentAssignment(): Assignment | null {
  const assignments = useAssignmentStore((s) => s.assignments);
  const today = getTodayDateString();
  const pending = assignments.filter(
    (a) => a.status !== "completed" || a.dueDate >= today,
  );
  if (pending.length === 0) return null;

  const priorityOrder = { high: 0, medium: 1, low: 2 };
  return pending.reduce((urgent, current) => {
    const urgentScore =
      priorityOrder[urgent.priority] * 1000 +
      new Date(urgent.dueDate).getTime();
    const currentScore =
      priorityOrder[current.priority] * 1000 +
      new Date(current.dueDate).getTime();
    return currentScore < urgentScore ? current : urgent;
  });
}
