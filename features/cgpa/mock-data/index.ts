import type { SemesterEntry } from "../types";
import { computeGpa } from "../utils/helpers";

function makeCourse(code: string, name: string, credits: number, grade: string) {
  return { id: `c-${code.toLowerCase().replace(/\s/g, "")}`, courseCode: code, courseName: name, creditUnits: credits, grade };
}

function makeSemester(id: string, name: string, courses: ReturnType<typeof makeCourse>[]): SemesterEntry {
  const { gpa, totalCredits, earnedPoints } = computeGpa(courses);
  return { id, name, courses, gpa, totalCredits, earnedPoints };
}

export const mockSemesters: SemesterEntry[] = [
  makeSemester("sem-1", "2023-2024 First", [
    makeCourse("COS 101", "Intro to Computing", 3, "A"),
    makeCourse("MTH 101", "Calculus I", 3, "A"),
    makeCourse("PHY 101", "General Physics I", 3, "B+"),
    makeCourse("ENG 101", "English Composition", 2, "A"),
    makeCourse("CHM 101", "General Chemistry", 3, "B"),
  ]),
  makeSemester("sem-2", "2023-2024 Second", [
    makeCourse("COS 102", "Programming Fundamentals", 4, "A"),
    makeCourse("MTH 102", "Linear Algebra", 3, "A"),
    makeCourse("PHY 102", "General Physics II", 3, "B+"),
    makeCourse("STA 101", "Statistics", 2, "A"),
    makeCourse("ENG 102", "Technical Writing", 2, "A"),
  ]),
  makeSemester("sem-3", "2024-2025 First", [
    makeCourse("COS 201", "Data Structures", 4, "A"),
    makeCourse("COS 203", "Object-Oriented Programming", 3, "A"),
    makeCourse("MTH 201", "Discrete Mathematics", 3, "B+"),
    makeCourse("CSC 201", "Computer Architecture", 3, "A"),
    makeCourse("GST 101", "Entrepreneurship", 2, "A"),
  ]),
];
