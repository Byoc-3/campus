export const APP_NAME = "Campus Brain";

export const ROUTES = {
  home: "/",
  login: "/login",
  register: "/register",
  dashboard: "/dashboard",
  assignments: "/assignments",
  timetable: "/timetable",
  exams: "/exams",
  cgpa: "/cgpa",
  notes: "/notes",
  "ai-study": "/ai-study",
  profile: "/profile",
  settings: "/settings",
} as const;

export const API_ENDPOINTS = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    logout: "/auth/logout",
  },
} as const;
