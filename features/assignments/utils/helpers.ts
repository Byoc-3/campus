import type { Assignment, FilterType, SortType, AssignmentsStats } from "../types";

export function getTodayDateString(): string {
  return new Date().toISOString().split("T")[0];
}

export function getDateString(date: Date): string {
  return date.toISOString().split("T")[0];
}

export function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

export function formatDueDate(dueDate: string): string {
  const today = getTodayDateString();
  const tomorrow = getDateString(addDays(new Date(), 1));

  if (dueDate === today) return "Due Today";
  if (dueDate === tomorrow) return "Due Tomorrow";

  const due = new Date(dueDate);
  const now = new Date();
  const diffDays = Math.ceil(
    (due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
  );

  if (diffDays < 0) return `Overdue by ${Math.abs(diffDays)} day${Math.abs(diffDays) === 1 ? "" : "s"}`;
  if (diffDays === 0) return "Due Today";
  if (diffDays === 1) return "Due Tomorrow";
  return `Due in ${diffDays} days`;
}

export function formatDisplayDate(dateStr: string): string {
  const date = new Date(dateStr + "T23:59:59");
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function computeStats(assignments: Assignment[]): AssignmentsStats {
  const today = getTodayDateString();

  return {
    total: assignments.length,
    dueToday: assignments.filter(
      (a) => a.dueDate === today && a.status !== "completed",
    ).length,
    upcoming: assignments.filter(
      (a) => a.dueDate > today && a.status !== "completed",
    ).length,
    completed: assignments.filter((a) => a.status === "completed").length,
    overdue: assignments.filter(
      (a) => a.dueDate < today && a.status !== "completed",
    ).length,
  };
}

export function filterAssignments(
  assignments: Assignment[],
  filter: FilterType,
): Assignment[] {
  const today = getTodayDateString();

  switch (filter) {
    case "today":
      return assignments.filter(
        (a) => a.dueDate === today && a.status !== "completed",
      );
    case "upcoming":
      return assignments.filter(
        (a) => a.dueDate > today && a.status !== "completed",
      );
    case "completed":
      return assignments.filter((a) => a.status === "completed");
    case "overdue":
      return assignments.filter(
        (a) => a.dueDate < today && a.status !== "completed",
      );
    default:
      return assignments;
  }
}

export function searchAssignments(
  assignments: Assignment[],
  query: string,
): Assignment[] {
  if (!query.trim()) return assignments;
  const q = query.toLowerCase();
  return assignments.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.courseCode.toLowerCase().includes(q) ||
      a.courseName.toLowerCase().includes(q),
  );
}

export function sortAssignments(
  assignments: Assignment[],
  sort: SortType,
): Assignment[] {
  const sorted = [...assignments];
  switch (sort) {
    case "dueDate":
      sorted.sort((a, b) => a.dueDate.localeCompare(b.dueDate));
      break;
    case "priority": {
      const order = { high: 0, medium: 1, low: 2 };
      sorted.sort((a, b) => order[a.priority] - order[b.priority]);
      break;
    }
    case "course":
      sorted.sort((a, b) => a.courseCode.localeCompare(b.courseCode));
      break;
    case "recent":
      sorted.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
      break;
  }
  return sorted;
}

export function updateOverdueStatus(
  assignments: Assignment[],
): Assignment[] {
  const today = getTodayDateString();
  return assignments.map((a) => {
    if (a.dueDate < today && a.status === "pending") {
      return { ...a, status: "overdue" as const };
    }
    return a;
  });
}
