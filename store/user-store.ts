import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface OnboardingData {
  name?: string;
  university?: string;
  faculty?: string;
  department?: string;
  level?: string;
  currentSemester?: string;
  academicSession?: string;
  goals?: string[];
  onboardingCompleted?: boolean;
}

interface UserStore {
  name: string;
  university: string;
  faculty: string;
  department: string;
  level: string;
  currentSemester: string;
  academicSession: string;
  goals: string[];
  welcomeCompleted: boolean;
  onboardingCompleted: boolean;
  hydrated: boolean;
  setName: (name: string) => void;
  setOnboardingData: (data: OnboardingData) => void;
  setWelcomeCompleted: (v: boolean) => void;
  reset: () => void;
  setHydrated: (v: boolean) => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set) => ({
      name: "Student",
      university: "",
      faculty: "",
      department: "",
      level: "",
      currentSemester: "",
      academicSession: "",
      goals: [],
      welcomeCompleted: false,
      onboardingCompleted: false,
      hydrated: false,

      setName: (name) => set({ name }),

      setWelcomeCompleted: (v) => set({ welcomeCompleted: v }),

      setOnboardingData: (data) =>
        set((s) => ({
          ...(data.name !== undefined ? { name: data.name } : {}),
          ...(data.university !== undefined ? { university: data.university } : {}),
          ...(data.faculty !== undefined ? { faculty: data.faculty } : {}),
          ...(data.department !== undefined ? { department: data.department } : {}),
          ...(data.level !== undefined ? { level: data.level } : {}),
          ...(data.currentSemester !== undefined ? { currentSemester: data.currentSemester } : {}),
          ...(data.academicSession !== undefined ? { academicSession: data.academicSession } : {}),
          ...(data.goals !== undefined ? { goals: data.goals } : {}),
          ...(data.onboardingCompleted !== undefined
            ? { onboardingCompleted: data.onboardingCompleted }
            : {}),
        })),

      reset: () =>
        set({
          name: "Student",
          university: "",
          faculty: "",
          department: "",
          level: "",
          currentSemester: "",
          academicSession: "",
          goals: [],
          welcomeCompleted: false,
          onboardingCompleted: false,
        }),

      setHydrated: (v) => set({ hydrated: v }),
    }),
    {
      name: "campus-brain-user",
      partialize: (state) => ({
        name: state.name,
        university: state.university,
        faculty: state.faculty,
        department: state.department,
        level: state.level,
        currentSemester: state.currentSemester,
        academicSession: state.academicSession,
        goals: state.goals,
        welcomeCompleted: state.welcomeCompleted,
        onboardingCompleted: state.onboardingCompleted,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) state.setHydrated(true);
      },
    },
  ),
);
