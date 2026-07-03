import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { NoteEntry, NoteFormData, NoteStore } from "@/features/notes/types";
import { mockNotes } from "@/features/notes/mock-data";
import { generateId } from "@/features/notes/utils/helpers";

export const useNoteStore = create<NoteStore>()(
  persist(
    (set) => ({
      notes: mockNotes,

      addNote: (data) =>
        set((state) => {
          const now = new Date().toISOString();
          return {
            notes: [
              ...state.notes,
              {
                ...data,
                id: generateId(),
                createdAt: now,
                updatedAt: now,
                lastOpened: now,
              },
            ],
          };
        }),

      updateNote: (id, data) =>
        set((state) => ({
          notes: state.notes.map((n) =>
            n.id === id
              ? { ...n, ...data, updatedAt: new Date().toISOString() }
              : n,
          ),
        })),

      deleteNote: (id) =>
        set((state) => ({
          notes: state.notes.filter((n) => n.id !== id),
        })),

      openNote: (id) =>
        set((state) => ({
          notes: state.notes.map((n) =>
            n.id === id
              ? { ...n, lastOpened: new Date().toISOString() }
              : n,
          ),
        })),
    }),
    {
      name: "campus-brain-notes",
      partialize: (state) => ({ notes: state.notes }),
      merge: (persistedState, currentState) => {
        if (!persistedState) return currentState;
        const data = persistedState as { notes: NoteEntry[] };
        if (data.notes?.length > 0) {
          return { ...currentState, notes: data.notes };
        }
        return currentState;
      },
    },
  ),
);
