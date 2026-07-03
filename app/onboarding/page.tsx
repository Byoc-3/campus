"use client";

import { AnimatePresence } from "framer-motion";
import { useOnboardingStore } from "@/store/onboarding-store";
import { useUserStore } from "@/store/user-store";
import { useOnboarding } from "@/features/onboarding/hooks/use-onboarding";
import { StepIndicator } from "@/features/onboarding/components/step-indicator";
import { StepWelcome } from "@/features/onboarding/components/step-welcome";
import { StepAcademic } from "@/features/onboarding/components/step-academic";
import { StepSchedule } from "@/features/onboarding/components/step-schedule";
import { StepCourses } from "@/features/onboarding/components/step-courses";
import { StepGoals } from "@/features/onboarding/components/step-goals";
import { StepPermissions } from "@/features/onboarding/components/step-permissions";
import { StepCompletion } from "@/features/onboarding/components/step-completion";
import { STEP_LABELS } from "@/features/onboarding/types";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function OnboardingPage() {
  const router = useRouter();
  const store = useOnboardingStore();
  const { finishOnboarding } = useOnboarding();

  useEffect(() => {
    const unsub = useUserStore.subscribe((s) => {
      if (s.hydrated && s.onboardingCompleted) {
        router.replace("/");
      }
    });
    const state = useUserStore.getState();
    if (state.hydrated && state.onboardingCompleted) {
      router.replace("/");
    }
    return () => unsub();
  }, [router]);

  const handleSkipAll = () => {
    useUserStore.getState().setOnboardingData({ onboardingCompleted: true });
    useOnboardingStore.getState().markCompleted();
    window.location.href = "/";
  };

  return (
    <div className="w-full">
      {store.step > 1 && store.step < 7 && (
        <StepIndicator
          currentStep={store.step - 1}
          totalSteps={6}
          labels={STEP_LABELS.slice(0, 6)}
        />
      )}

      <AnimatePresence mode="wait">
        {store.step === 1 && (
          <StepWelcome
            key="welcome"
            onContinue={() => store.setStep(2)}
            onSkip={handleSkipAll}
          />
        )}

        {store.step === 2 && (
          <StepAcademic
            key="academic"
            data={store.academicInfo}
            onSave={(info) => store.setAcademicInfo(info)}
            onNext={() => store.setStep(3)}
            onBack={() => store.setStep(1)}
          />
        )}

        {store.step === 3 && (
          <StepSchedule
            key="schedule"
            classes={store.classes}
            scheduleSkipped={store.scheduleSkipped}
            onAdd={(c) => store.addClass(c)}
            onRemove={(id) => store.removeClass(id)}
            onSkip={() => { store.skipSchedule(); store.setStep(4); }}
            onNext={() => store.setStep(4)}
            onBack={() => store.setStep(2)}
          />
        )}

        {store.step === 4 && (
          <StepCourses
            key="courses"
            courses={store.courses}
            onAdd={(c) => store.addCourse(c)}
            onRemove={(id) => store.removeCourse(id)}
            onNext={() => store.setStep(5)}
            onBack={() => store.setStep(3)}
          />
        )}

        {store.step === 5 && (
          <StepGoals
            key="goals"
            goals={store.goals}
            onSave={(g) => store.setGoals(g)}
            onNext={() => store.setStep(6)}
            onBack={() => store.setStep(4)}
          />
        )}

        {store.step === 6 && (
          <StepPermissions
            key="permissions"
            notifications={store.notificationsGranted}
            calendar={store.calendarGranted}
            camera={store.cameraGranted}
            onNotificationsChange={(v) => store.setNotificationsGranted(v)}
            onCalendarChange={(v) => store.setCalendarGranted(v)}
            onCameraChange={(v) => store.setCameraGranted(v)}
            onNext={() => store.setStep(7)}
            onBack={() => store.setStep(5)}
          />
        )}

        {store.step === 7 && (
          <StepCompletion
            key="completion"
            academicInfo={store.academicInfo}
            classes={store.classes}
            courses={store.courses}
            goals={store.goals}
            onFinish={finishOnboarding}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
