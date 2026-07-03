import type { ExamEntry } from "../types";

function addDays(d: Date, n: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}

function fmt(d: Date): string {
  return d.toISOString().split("T")[0];
}

const today = new Date();

export const mockExams: ExamEntry[] = [
  {
    id: "ex-1",
    courseCode: "COS 201",
    courseName: "Introduction to Programming",
    date: fmt(addDays(today, 14)),
    startTime: "09:00",
    endTime: "11:00",
    venue: "CSLT 101",
    semester: "2024-2025 First",
    creditUnits: 4,
    instructor: "Dr. Adebayo",
    color: "rose",
    notes: "Focus on data structures and algorithms chapters 5-8.",
  },
  {
    id: "ex-2",
    courseCode: "MTH 102",
    courseName: "Linear Algebra",
    date: fmt(addDays(today, 21)),
    startTime: "10:00",
    endTime: "12:00",
    venue: "LT 2",
    semester: "2024-2025 First",
    creditUnits: 3,
    instructor: "Prof. Okafor",
    color: "purple",
    notes: "Vector spaces, eigenvalues, and transformations.",
  },
  {
    id: "ex-3",
    courseCode: "PHY 101",
    courseName: "General Physics",
    date: fmt(addDays(today, 28)),
    startTime: "14:00",
    endTime: "16:00",
    venue: "PHY LAB",
    semester: "2024-2025 First",
    creditUnits: 3,
    instructor: "Dr. Eze",
    color: "orange",
    notes: "Mechanics, thermodynamics, and wave motion.",
  },
  {
    id: "ex-4",
    courseCode: "ENG 101",
    courseName: "English Composition",
    date: fmt(addDays(today, 10)),
    startTime: "09:00",
    endTime: "11:00",
    venue: "HALL A",
    semester: "2024-2025 First",
    creditUnits: 2,
    instructor: "Dr. Bello",
    color: "amber",
    notes: "Essay writing, grammar, and comprehension.",
  },
  {
    id: "ex-5",
    courseCode: "CSC 301",
    courseName: "Database Systems",
    date: fmt(addDays(today, 35)),
    startTime: "09:00",
    endTime: "12:00",
    venue: "CSLT 102",
    semester: "2024-2025 Second",
    creditUnits: 4,
    instructor: "Prof. Nwachukwu",
    color: "emerald",
    notes: "SQL, normalization, ER diagrams, transaction management.",
  },
];
