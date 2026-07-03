import { useCgpaStore } from "@/store/cgpa-store";
import { computeCgpa, getCgpaLabel } from "../utils/helpers";

export function useCurrentCgpa(): number {
  const semesters = useCgpaStore((s) => s.semesters);
  return computeCgpa(semesters);
}

export function useCgpaLabel(): string {
  const cgpa = useCurrentCgpa();
  return getCgpaLabel(cgpa);
}

export function useTotalCourses(): number {
  const semesters = useCgpaStore((s) => s.semesters);
  return semesters.reduce((sum, s) => sum + s.courses.length, 0);
}

export function useTotalCredits(): number {
  const semesters = useCgpaStore((s) => s.semesters);
  return semesters.reduce((sum, s) => sum + s.totalCredits, 0);
}

export function useSemesterCount(): number {
  return useCgpaStore((s) => s.semesters.length);
}

export function useSemesterGpas(): { name: string; gpa: number; trend: "up" | "down" | "same" }[] {
  const semesters = useCgpaStore((s) => s.semesters);
  return semesters.map((s, i) => {
    const prev = i > 0 ? semesters[i - 1].gpa : s.gpa;
    const trend = s.gpa > prev ? "up" : s.gpa < prev ? "down" : "same";
    return { name: s.name, gpa: s.gpa, trend };
  });
}
