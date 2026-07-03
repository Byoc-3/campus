import type { Priority } from "../types";

export const PRIORITY_LABELS: Record<Priority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
};

export const PRIORITY_COLORS: Record<Priority, string> = {
  low: "bg-muted text-muted-foreground",
  medium: "bg-warning/10 text-warning",
  high: "bg-error/10 text-error",
};

export function sortByPriority(items: { priority: Priority }[]): typeof items {
  const order: Record<Priority, number> = { high: 0, medium: 1, low: 2 };
  return [...items].sort((a, b) => order[a.priority] - order[b.priority]);
}
