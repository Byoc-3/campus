"use client";

import { getDayName, getDayAbbreviation, getClassesByDay, getTodayDayOfWeek } from "../utils/helpers";
import { DAY_ORDER } from "../types";
import { TimetableClassCard } from "./timetable-class-card";
import type { ClassEntry } from "../types";
import { cn } from "@/lib/utils";

interface TimetableWeekViewProps {
  classes: ClassEntry[];
  onEdit: (cls: ClassEntry) => void;
  onDelete: (id: string) => void;
}

export function TimetableWeekView({
  classes,
  onEdit,
  onDelete,
}: TimetableWeekViewProps) {
  const today = getTodayDayOfWeek();

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-7">
      {DAY_ORDER.map((day) => {
        const dayClasses = getClassesByDay(classes, day);
        const isToday = day === today;

        return (
          <div
            key={day}
            className={cn(
              "flex flex-col rounded-xl border bg-card",
              isToday ? "border-primary/30 ring-1 ring-primary/10" : "border-border",
            )}
          >
            <div
              className={cn(
                "flex items-center justify-between px-3 py-2.5 border-b border-border",
                isToday && "bg-primary/5",
              )}
            >
              <span className="text-xs font-semibold text-foreground sm:hidden">
                {getDayName(day)}
              </span>
              <span className="hidden text-xs font-semibold text-foreground sm:inline xl:hidden">
                {getDayAbbreviation(day)}
              </span>
              <span className="hidden text-xs font-semibold text-foreground xl:inline">
                {getDayName(day)}
              </span>
              {isToday && (
                <span className="text-[10px] font-medium text-primary bg-primary/10 px-1.5 py-0.5 rounded-full">
                  Today
                </span>
              )}
            </div>
            <div className="flex flex-col gap-2 p-2.5 min-h-[120px]">
              {dayClasses.length === 0 ? (
                <p className="text-[11px] text-muted-foreground/60 text-center py-4">
                  No classes
                </p>
              ) : (
                dayClasses.map((c) => (
                  <TimetableClassCard
                    key={c.id}
                    classEntry={c}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    compact
                  />
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
