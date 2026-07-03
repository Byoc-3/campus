import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ExamEntry, ExamFormData, ExamStore } from "@/features/exams/types";
import { mockExams } from "@/features/exams/mock-data";
import { generateId } from "@/features/exams/utils/helpers";

export const useExamStore = create<ExamStore>()(
  persist(
    (set) => ({
      exams: mockExams,

      addExam: (data) =>
        set((state) => ({
          exams: [...state.exams, { ...data, id: generateId() }],
        })),

      updateExam: (id, data) =>
        set((state) => ({
          exams: state.exams.map((e) => (e.id === id ? { ...e, ...data } : e)),
        })),

      deleteExam: (id) =>
        set((state) => ({
          exams: state.exams.filter((e) => e.id !== id),
        })),
    }),
    {
      name: "campus-brain-exams",
      partialize: (state) => ({ exams: state.exams }),
      merge: (persistedState, currentState) => {
        if (!persistedState) return currentState;
        const data = persistedState as { exams: any[] };
        if (!data.exams?.length) return currentState;
        const migrated = data.exams.map((e) => ({
          courseCode: e.courseCode ?? "",
          courseName: e.courseName ?? "",
          date: e.date ?? "",
          startTime: e.startTime ?? e.time ?? "09:00",
          endTime: e.endTime ?? e.time ?? "10:00",
          venue: e.venue ?? "",
          semester: e.semester ?? "",
          creditUnits: e.creditUnits ?? e.weight ?? 3,
          instructor: e.instructor ?? "",
          color: e.color ?? "rose",
          notes: e.notes ?? "",
          id: e.id ?? generateId(),
        }));
        return { ...currentState, exams: migrated };
      },
    },
  ),
);
