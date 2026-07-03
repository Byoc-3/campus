import { useTimetableStore } from "@/store/timetable-store";
import {
  getTodayClasses,
  getCurrentClass,
  getNextClass,
  getRemainingClassesToday,
  getUpcomingClasses,
  getClassesByDay,
  searchClasses,
  filterClasses,
  sortClassesByTime,
} from "../utils/helpers";
import type { DayOfWeek, FilterValues, ClassEntry } from "../types";

export function useAllClasses(): ClassEntry[] {
  return useTimetableStore((s) => s.classes);
}

export function useTodayClasses(): ClassEntry[] {
  const classes = useTimetableStore((s) => s.classes);
  return getTodayClasses(classes);
}

export function useCurrentClass(): ClassEntry | null {
  const classes = useTimetableStore((s) => s.classes);
  return getCurrentClass(classes);
}

export function useNextClass(): ClassEntry | null {
  const classes = useTimetableStore((s) => s.classes);
  return getNextClass(classes);
}

export function useRemainingClassesToday(): ClassEntry[] {
  const classes = useTimetableStore((s) => s.classes);
  return getRemainingClassesToday(classes);
}

export function useUpcomingClasses(limit = 5): ClassEntry[] {
  const classes = useTimetableStore((s) => s.classes);
  return getUpcomingClasses(classes, limit);
}

export function useClassesByDay(day: DayOfWeek): ClassEntry[] {
  const classes = useTimetableStore((s) => s.classes);
  return getClassesByDay(classes, day);
}

export function useFilteredClasses(
  searchQuery: string,
  filters: FilterValues,
): ClassEntry[] {
  const classes = useTimetableStore((s) => s.classes);
  const searched = searchClasses(classes, searchQuery);
  const filtered = filterClasses(searched, filters);
  return sortClassesByTime(filtered);
}
