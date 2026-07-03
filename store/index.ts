export { useAssignmentStore } from "./assignment-store";
export { useTimetableStore } from "./timetable-store";
export { useExamStore } from "./exam-store";
export { useNoteStore } from "./notes-store";
export { useCgpaStore } from "./cgpa-store";
export { useAppStore } from "./app-store";
export { useUserStore } from "./user-store";
export { useOnboardingStore } from "./onboarding-store";

export {
  useAssignmentStats,
  useAssignmentsDueToday,
  useUrgentAssignment,
} from "./selectors/assignment-selectors";

export {
  useAllClasses,
  useTodayClasses,
  useCurrentClass,
  useNextClass,
  useRemainingClassesToday,
  useUpcomingClasses,
  useClassesByDay,
  useFilteredClasses,
} from "@/features/timetable/selectors";

export {
  useUpcomingExams,
  useExamCount,
  useNearestExam,
  useTodayExams,
  useCompletedExams,
  useExamOverview,
  useAvgCountdown,
  useAllExams,
  useSemesters,
  useCoursesMissingInTimetable,
} from "@/features/exams/selectors";

export {
  useRecentNotes,
  useNoteCount,
} from "@/features/notes/selectors";

export {
  useCurrentCgpa,
  useCgpaLabel,
  useTotalCourses,
  useTotalCredits,
  useSemesterCount,
  useSemesterGpas,
} from "@/features/cgpa/selectors";

export {
  useTodayFocus,
  useAcademicSummary,
  useUrgencyScores,
  useHighestUrgencyScore,
  useStudySuggestions,
  useConflictDetection,
  useFreeTimeAnalysis,
  useWeeklyProgress,
} from "@/features/academic-engine/selectors";

export { useNotificationStore } from "@/features/notification-engine/store/notification-store";
export {
  useTodayReminders,
  useActiveReminders,
  useNextReminder,
  useUnreadCount,
  useUrgentReminders,
  usePendingReminders,
  useUpcomingReminders,
} from "@/features/notification-engine/selectors";
