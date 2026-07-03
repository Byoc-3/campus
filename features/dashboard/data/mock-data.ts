import type { DashboardData, ClassSchedule, Assignment, Exam, Note } from "../types";

const today = new Date();
const dayName = today.toLocaleDateString("en-US", { weekday: "long" });

export const mockSchedule: ClassSchedule[] = [
  {
    id: "1",
    courseCode: "COS 201",
    courseTitle: "Introduction to Programming",
    startTime: "8:00 AM",
    endTime: "10:00 AM",
    venue: "CSLT 101",
    lecturer: "Dr. Adebayo",
  },
  {
    id: "2",
    courseCode: "MTH 102",
    courseTitle: "Linear Algebra",
    startTime: "10:00 AM",
    endTime: "12:00 PM",
    venue: "LT 2",
    lecturer: "Prof. Okafor",
  },
  {
    id: "3",
    courseCode: "PHY 101",
    courseTitle: "General Physics",
    startTime: "2:00 PM",
    endTime: "4:00 PM",
    venue: "PHY LAB",
    lecturer: "Dr. Eze",
  },
];

export const mockAssignments: Assignment[] = [
  {
    id: "1",
    course: "COS 201",
    title: "Data Structures Implementation",
    dueDate: "Dec 15, 2026",
    priority: "high",
    progress: 75,
  },
  {
    id: "2",
    course: "MTH 102",
    title: "Linear Algebra Problem Set",
    dueDate: "Dec 18, 2026",
    priority: "medium",
    progress: 40,
  },
  {
    id: "3",
    course: "ENG 101",
    title: "Essay Draft Submission",
    dueDate: "Dec 20, 2026",
    priority: "low",
    progress: 90,
  },
  {
    id: "4",
    course: "PHY 101",
    title: "Lab Report Write-up",
    dueDate: "Dec 22, 2026",
    priority: "high",
    progress: 20,
  },
  {
    id: "5",
    course: "CHM 101",
    title: "Organic Chemistry Homework",
    dueDate: "Dec 25, 2026",
    priority: "medium",
    progress: 60,
  },
];

export const mockExams: Exam[] = [
  {
    id: "1",
    course: "Introduction to Programming",
    courseCode: "COS 201",
    date: "Dec 20, 2026",
    daysRemaining: 8,
  },
  {
    id: "2",
    course: "Linear Algebra",
    courseCode: "MTH 102",
    date: "Dec 22, 2026",
    daysRemaining: 10,
  },
];

export const mockNotes: Note[] = [
  {
    id: "1",
    title: "Data Structures Notes",
    lastOpened: "2 hours ago",
    fileType: "PDF",
  },
  {
    id: "2",
    title: "Linear Algebra Cheat Sheet",
    lastOpened: "Yesterday",
    fileType: "MD",
  },
  {
    id: "3",
    title: "Physics Lab Report Template",
    lastOpened: "2 days ago",
    fileType: "DOCX",
  },
];

export const mockDashboardData: DashboardData = {
  student: { name: "Roy" },
  overview: {
    todayClasses: 3,
    pendingAssignments: 5,
    upcomingExams: 2,
    currentCgpa: 4.85,
  },
  nextAction: {
    title: "Finish COS 201 Assignment",
    course: "COS 201",
    description: "Complete the Data Structures implementation. Focus on binary tree traversal algorithms and submit before the deadline.",
    deadline: "Tomorrow, 11:59 PM",
  },
  schedule: mockSchedule,
  assignments: mockAssignments,
  exams: mockExams,
  notes: mockNotes,
};

export const emptyDashboardData: DashboardData = {
  student: { name: "Roy" },
  overview: {
    todayClasses: 0,
    pendingAssignments: 0,
    upcomingExams: 0,
    currentCgpa: 0,
  },
  nextAction: {
    title: "Add your first assignment",
    course: "",
    description: "Start by adding courses and assignments to see personalized recommendations here.",
    deadline: "",
  },
  schedule: [],
  assignments: [],
  exams: [],
  notes: [],
};
