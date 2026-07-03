"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { useOnboardingStore } from "@/store/onboarding-store";
import { useUserStore } from "@/store/user-store";
import { useTimetableStore } from "@/store/timetable-store";

export function useOnboarding() {
  const store = useOnboardingStore();
  const router = useRouter();

  const finishOnboarding = useCallback(() => {
    const state = useOnboardingStore.getState();
    const userStore = useUserStore.getState();

    userStore.setOnboardingData({
      name: state.academicInfo.university ? "Student" : userStore.name,
      university: state.academicInfo.university,
      faculty: state.academicInfo.faculty,
      department: state.academicInfo.department,
      level: state.academicInfo.level,
      currentSemester: state.academicInfo.semester,
      academicSession: state.academicInfo.academicSession,
      goals: state.goals,
      onboardingCompleted: true,
    });

    if (!state.scheduleSkipped && state.classes.length > 0) {
      const ttStore = useTimetableStore.getState();
      for (const c of state.classes) {
        ttStore.addClass({
          courseCode: c.courseCode,
          courseName: c.courseName,
          day: parseInt(c.day) as 0 | 1 | 2 | 3 | 4 | 5 | 6,
          startTime: c.startTime,
          endTime: c.endTime,
          venue: c.venue,
          lecturer: "",
          color: c.color,
          semester: state.academicInfo.semester || "Current",
        });
      }
    }

    store.markCompleted();
    router.replace("/dashboard");
  }, [router, store]);

  return {
    ...store,
    finishOnboarding,
  };
}
