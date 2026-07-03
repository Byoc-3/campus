import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ClassEntry, ClassFormData, TimetableStore } from "@/features/timetable/types";
import { mockClasses } from "@/features/timetable/mock-data";
import { generateId } from "@/features/timetable/utils/helpers";

export const useTimetableStore = create<TimetableStore>()(
  persist(
    (set) => ({
      classes: mockClasses,

      addClass: (data) =>
        set((state) => ({
          classes: [
            ...state.classes,
            { ...data, id: generateId() },
          ],
        })),

      updateClass: (id, data) =>
        set((state) => ({
          classes: state.classes.map((c) =>
            c.id === id ? { ...c, ...data } : c,
          ),
        })),

      deleteClass: (id) =>
        set((state) => ({
          classes: state.classes.filter((c) => c.id !== id),
        })),
    }),
    {
      name: "campus-brain-timetable",
      partialize: (state) => ({ classes: state.classes }),
      merge: (persistedState, currentState) => {
        if (!persistedState) return currentState;
        const data = persistedState as { classes: ClassEntry[] };
        if (data.classes?.length > 0) {
          return { ...currentState, classes: data.classes };
        }
        return currentState;
      },
    },
  ),
);
