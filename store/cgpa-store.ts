import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CgpaStore, SemesterEntry, SemesterData, CgpaCourseData } from "@/features/cgpa/types";
import { mockSemesters } from "@/features/cgpa/mock-data";
import { computeSemesterStats, generateId } from "@/features/cgpa/utils/helpers";

export const useCgpaStore = create<CgpaStore>()(
  persist(
    (set) => ({
      semesters: mockSemesters,

      addSemester: (data) =>
        set((state) => {
          const entry: SemesterEntry = {
            ...data,
            id: generateId(),
            courses: data.courses ?? [],
            gpa: 0,
            totalCredits: 0,
            earnedPoints: 0,
          };
          return { semesters: [...state.semesters, computeSemesterStats(entry)] };
        }),

      updateSemester: (id, data) =>
        set((state) => ({
          semesters: state.semesters.map((s) =>
            s.id === id ? computeSemesterStats({ ...s, ...data }) : s,
          ),
        })),

      deleteSemester: (id) =>
        set((state) => ({
          semesters: state.semesters.filter((s) => s.id !== id),
        })),

      addCourse: (semesterId, data) =>
        set((state) => ({
          semesters: state.semesters.map((s) =>
            s.id === semesterId
              ? computeSemesterStats({
                  ...s,
                  courses: [...s.courses, { ...data, id: generateId() }],
                })
              : s,
          ),
        })),

      updateCourse: (semesterId, courseId, data) =>
        set((state) => ({
          semesters: state.semesters.map((s) =>
            s.id === semesterId
              ? computeSemesterStats({
                  ...s,
                  courses: s.courses.map((c) =>
                    c.id === courseId ? { ...c, ...data } : c,
                  ),
                })
              : s,
          ),
        })),

      deleteCourse: (semesterId, courseId) =>
        set((state) => ({
          semesters: state.semesters.map((s) =>
            s.id === semesterId
              ? computeSemesterStats({
                  ...s,
                  courses: s.courses.filter((c) => c.id !== courseId),
                })
              : s,
          ),
        })),
    }),
    {
      name: "campus-brain-cgpa",
      partialize: (state) => ({ semesters: state.semesters }),
      merge: (persistedState, currentState) => {
        if (!persistedState) return currentState;
        const data = persistedState as { semesters: SemesterEntry[] };
        if (data.semesters?.length > 0) {
          return { ...currentState, semesters: data.semesters };
        }
        return currentState;
      },
    },
  ),
);
