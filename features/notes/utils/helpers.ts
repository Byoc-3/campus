import type { NoteEntry, SortType } from "../types";

export function formatLastOpened(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? "" : "s"} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays === 1 ? "" : "s"} ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function formatNoteDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function sortNotes(
  notes: NoteEntry[],
  sort: SortType,
): NoteEntry[] {
  const sorted = [...notes];
  switch (sort) {
    case "title":
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "created":
      sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      break;
    case "updated":
      sorted.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
      break;
  }
  return sorted;
}

export function searchNotes(
  notes: NoteEntry[],
  query: string,
): NoteEntry[] {
  if (!query.trim()) return notes;
  const q = query.toLowerCase();
  return notes.filter(
    (n) =>
      n.title.toLowerCase().includes(q) ||
      n.content.toLowerCase().includes(q),
  );
}

export function generateId(): string {
  return crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2);
}

export function getFileTypeColor(fileType: string): string {
  const colorMap: Record<string, string> = {
    PDF: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    MD: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    DOCX: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
    TXT: "bg-gray-500/10 text-gray-600 dark:text-gray-400",
    OTHER: "bg-muted text-muted-foreground",
  };
  return colorMap[fileType] || colorMap.OTHER;
}
