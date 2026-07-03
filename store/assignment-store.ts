import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Assignment, AssignmentFormData } from "@/features/assignments/types";
import { updateOverdueStatus } from "@/features/assignments/utils/helpers";
import { mockAssignments } from "@/features/assignments/mock-data";

interface AssignmentStore {
  assignments: Assignment[];
  addAssignment: (data: AssignmentFormData) => void;
  updateAssignment: (id: string, data: AssignmentFormData) => void;
  deleteAssignment: (id: string) => void;
  toggleComplete: (id: string) => void;
}

export const useAssignmentStore = create<AssignmentStore>()(
  persist(
    (set) => ({
      assignments: updateOverdueStatus(mockAssignments),

      addAssignment: (data) =>
        set((state) => ({
          assignments: [
            ...state.assignments,
            {
              ...data,
              id: crypto.randomUUID?.() || Date.now().toString(),
              status: "pending" as const,
              progress: 0,
              createdAt: new Date().toISOString().split("T")[0],
            },
          ],
        })),

      updateAssignment: (id, data) =>
        set((state) => ({
          assignments: state.assignments.map((a) =>
            a.id === id
              ? {
                  ...a,
                  ...data,
                  status:
                    data.dueDate < new Date().toISOString().split("T")[0] &&
                    a.status !== "completed"
                      ? ("overdue" as const)
                      : a.status,
                }
              : a,
          ),
        })),

      deleteAssignment: (id) =>
        set((state) => ({
          assignments: state.assignments.filter((a) => a.id !== id),
        })),

      toggleComplete: (id) =>
        set((state) => ({
          assignments: state.assignments.map((a) =>
            a.id === id
              ? {
                  ...a,
                  status:
                    a.status === "completed"
                      ? ("pending" as const)
                      : ("completed" as const),
                  progress: a.status === "completed" ? a.progress : 100,
                }
              : a,
          ),
        })),
    }),
    {
      name: "campus-brain-assignments",
      partialize: (state) => ({ assignments: state.assignments }),
      merge: (persistedState, currentState) => {
        if (!persistedState) return currentState;
        const data = persistedState as { assignments: Assignment[] };
        if (data.assignments?.length > 0) {
          return {
            ...currentState,
            assignments: updateOverdueStatus(data.assignments),
          };
        }
        return currentState;
      },
    },
  ),
);
