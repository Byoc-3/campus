export const WELCOME_GOALS = [
  { value: "never_miss_assignments", label: "Never miss assignments" },
  { value: "improve_gpa", label: "Improve my GPA" },
  { value: "organize_timetable", label: "Organize my timetable" },
  { value: "prepare_exams", label: "Prepare better for exams" },
  { value: "study_habits", label: "Build better study habits" },
  { value: "stay_consistent", label: "Stay consistent" },
  { value: "reduce_stress", label: "Reduce academic stress" },
] as const;

export type WelcomeGoal = (typeof WELCOME_GOALS)[number]["value"];
