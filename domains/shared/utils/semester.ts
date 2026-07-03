import { getToday } from "./date";

export interface SemesterInfo {
  year: number;
  session: string;
  term: string;
}

export function parseSemesterName(name: string): SemesterInfo | null {
  const match = name.match(
    /^(\d{4})\/\d{4}\s+(First|Second|Summer)\s+Semester$/,
  );
  if (!match) return null;
  return {
    year: parseInt(match[1], 10),
    session: name.split(" ")[0],
    term: match[2],
  };
}

export function getCurrentSession(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const sessionStart = month >= 9 ? year : year - 1;
  return sessionStart + "/" + (sessionStart + 1);
}

export function getCurrentTerm(): string {
  const month = new Date().getMonth() + 1;
  if (month >= 9 || month <= 1) return "First";
  if (month >= 2 && month <= 5) return "Second";
  return "Summer";
}

export function getCurrentSemesterName(): string {
  const session = getCurrentSession();
  const term = getCurrentTerm();
  return session + " " + term + " Semester";
}

export function formatSemesterRange(startDate: string, endDate: string): string {
  const start = new Date(startDate + "T00:00:00");
  const end = new Date(endDate + "T00:00:00");
  const options: Intl.DateTimeFormatOptions = {
    month: "short",
    year: "numeric",
  };
  return start.toLocaleDateString("en-US", options) + " - " + end.toLocaleDateString("en-US", options);
}
