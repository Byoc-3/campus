import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { OnboardingClass, OnboardingCourse, AcademicInfo } from "@/features/onboarding/types";
import { generateId } from "@/features/onboarding/utils";

interface OnboardingStore {
  step: number;
  completed: boolean;
  academicInfo: AcademicInfo;
  classes: OnboardingClass[];
  scheduleSkipped: boolean;
  courses: OnboardingCourse[];
  goals: string[];
  notificationsGranted: boolean;
  calendarGranted: boolean;
  cameraGranted: boolean;
  skippedSteps: number[];

  setStep: (step: number) => void;
  setAcademicInfo: (info: Partial<AcademicInfo>) => void;
  addClass: (c: Omit<OnboardingClass, "id">) => void;
  removeClass: (id: string) => void;
  skipSchedule: () => void;
  addCourse: (c: Omit<OnboardingCourse, "id">) => void;
  removeCourse: (id: string) => void;
  setGoals: (goals: string[]) => void;
  setNotificationsGranted: (v: boolean) => void;
  setCalendarGranted: (v: boolean) => void;
  setCameraGranted: (v: boolean) => void;
  skipStep: (step: number) => void;
  markCompleted: () => void;
  reset: () => void;
}

const defaultAcademicInfo: AcademicInfo = {
  university: "",
  faculty: "",
  department: "",
  level: "",
  semester: "",
  academicSession: "",
};

export const useOnboardingStore = create<OnboardingStore>()(
  persist(
    (set, _get) => ({
      step: 1,
      completed: false,
      academicInfo: { ...defaultAcademicInfo },
      classes: [],
      scheduleSkipped: false,
      courses: [],
      goals: [],
      notificationsGranted: false,
      calendarGranted: false,
      cameraGranted: false,
      skippedSteps: [],

      setStep: (step) => set({ step }),

      setAcademicInfo: (info) =>
        set((s) => ({
          academicInfo: { ...s.academicInfo, ...info },
        })),

      addClass: (c) =>
        set((s) => ({
          classes: [...s.classes, { ...c, id: generateId() }],
        })),

      removeClass: (id) =>
        set((s) => ({
          classes: s.classes.filter((c) => c.id !== id),
        })),

      skipSchedule: () => set({ scheduleSkipped: true, classes: [] }),

      addCourse: (c) =>
        set((s) => ({
          courses: [...s.courses, { ...c, id: generateId() }],
        })),

      removeCourse: (id) =>
        set((s) => ({
          courses: s.courses.filter((c) => c.id !== id),
        })),

      setGoals: (goals) => set({ goals }),

      setNotificationsGranted: (v) => set({ notificationsGranted: v }),
      setCalendarGranted: (v) => set({ calendarGranted: v }),
      setCameraGranted: (v) => set({ cameraGranted: v }),

      skipStep: (step) =>
        set((s) => ({
          skippedSteps: s.skippedSteps.includes(step)
            ? s.skippedSteps
            : [...s.skippedSteps, step],
        })),

      markCompleted: () => set({ completed: true, step: 7 }),

      reset: () =>
        set({
          step: 1,
          completed: false,
          academicInfo: { ...defaultAcademicInfo },
          classes: [],
          scheduleSkipped: false,
          courses: [],
          goals: [],
          notificationsGranted: false,
          calendarGranted: false,
          cameraGranted: false,
          skippedSteps: [],
        }),
    }),
    {
      name: "campus-brain-onboarding",
      partialize: (state) => ({
        step: state.step,
        completed: state.completed,
        academicInfo: state.academicInfo,
        classes: state.classes,
        scheduleSkipped: state.scheduleSkipped,
        courses: state.courses,
        goals: state.goals,
        notificationsGranted: state.notificationsGranted,
        calendarGranted: state.calendarGranted,
        cameraGranted: state.cameraGranted,
        skippedSteps: state.skippedSteps,
      }),
    },
  ),
);
