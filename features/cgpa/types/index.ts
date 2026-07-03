export const GRADE_POINTS: Record<string, number> = {
  A: 5.0,
  "B+": 4.5,
  B: 4.0,
  "C+": 3.5,
  C: 3.0,
  D: 2.0,
  E: 1.0,
  F: 0.0,
};

export const GRADE_OPTIONS = [
  { value: "A", label: "A (5.0)" },
  { value: "B+", label: "B+ (4.5)" },
  { value: "B", label: "B (4.0)" },
  { value: "C+", label: "C+ (3.5)" },
  { value: "C", label: "C (3.0)" },
  { value: "D", label: "D (2.0)" },
  { value: "E", label: "E (1.0)" },
  { value: "F", label: "F (0.0)" },
] as const;

export interface CgpaCourseData {
  courseCode: string;
  courseName: string;
  creditUnits: number;
  grade: string;
}

export interface CgpaCourse extends CgpaCourseData {
  id: string;
}

export interface SemesterData {
  name: string;
  courses: CgpaCourse[];
}

export interface SemesterEntry extends SemesterData {
  id: string;
  gpa: number;
  totalCredits: number;
  earnedPoints: number;
}

export interface CgpaStore {
  semesters: SemesterEntry[];
  addSemester: (data: SemesterData) => void;
  updateSemester: (id: string, data: { name: string }) => void;
  deleteSemester: (id: string) => void;
  addCourse: (semesterId: string, data: CgpaCourseData) => void;
  updateCourse: (semesterId: string, courseId: string, data: Partial<CgpaCourseData>) => void;
  deleteCourse: (semesterId: string, courseId: string) => void;
}
