import { useNoteStore } from "@/store/notes-store";
import { sortNotes, searchNotes, formatLastOpened } from "../utils/helpers";
import type { SortType, NoteEntry } from "../types";
import type { Note as DashboardNote } from "@/features/dashboard/types";

export function useRecentNotes(limit = 5): DashboardNote[] {
  const notes = useNoteStore((s) => s.notes);
  const sorted = [...notes].sort(
    (a, b) => new Date(b.lastOpened).getTime() - new Date(a.lastOpened).getTime(),
  );
  return sorted.slice(0, limit).map(toDashboardNote);
}

export function useNoteCount() {
  return useNoteStore((s) => s.notes.length);
}

export function useFilteredNotes(
  searchQuery: string,
  sort: SortType,
) {
  const notes = useNoteStore((s) => s.notes);
  const searched = searchNotes(notes, searchQuery);
  return sortNotes(searched, sort);
}

function toDashboardNote(note: NoteEntry): DashboardNote {
  return {
    id: note.id,
    title: note.title,
    lastOpened: formatLastOpened(note.lastOpened),
    fileType: note.fileType,
  };
}
