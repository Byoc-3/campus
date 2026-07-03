export interface CourseCodeParts {
  prefix: string;
  number: string;
  level: number;
}

export function parseCourseCode(code: string): CourseCodeParts | null {
  const match = code.match(/^([A-Za-z]+)\s*(\d{3,4})$/);
  if (!match) return null;
  return {
    prefix: match[1].toUpperCase(),
    number: match[2],
    level: parseInt(match[2][0], 10) * 100,
  };
}

export function formatCourseDisplay(
  code: string,
  name: string,
): string {
  return code + " - " + name;
}

export function getCourseLevel(code: string): number {
  const parts = parseCourseCode(code);
  return parts ? parts.level : 0;
}

export function isSameCourse(a: string, b: string): boolean {
  return a.replace(/\s+/g, "").toUpperCase() === b.replace(/\s+/g, "").toUpperCase();
}
