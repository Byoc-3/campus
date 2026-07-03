"use client";

import { motion } from "framer-motion";
import { CalendarDays, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ViewMode, DayOfWeek } from "../types";
import { DAY_LABELS, DAY_ORDER } from "../types";
import { getTodayDayOfWeek } from "../utils/helpers";

interface TimetableFiltersProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  selectedDay: DayOfWeek;
  onDayChange: (day: DayOfWeek) => void;
}

export function TimetableFilters({
  viewMode,
  onViewModeChange,
  selectedDay,
  onDayChange,
}: TimetableFiltersProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: 0.1 }}
      className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
    >
      <div
        className="flex gap-1 rounded-lg bg-muted p-1"
        role="tablist"
        aria-label="View mode"
      >
        <button
          role="tab"
          aria-selected={viewMode === "week"}
          onClick={() => onViewModeChange("week")}
          className={cn(
            "relative flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150",
            viewMode === "week"
              ? "bg-background text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <LayoutGrid className="size-3.5" />
          Week
        </button>
        <button
          role="tab"
          aria-selected={viewMode === "day"}
          onClick={() => onViewModeChange("day")}
          className={cn(
            "relative flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150",
            viewMode === "day"
              ? "bg-background text-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <CalendarDays className="size-3.5" />
          Day
        </button>
      </div>

      {viewMode === "day" && (
        <div className="flex gap-1 overflow-x-auto">
          {DAY_ORDER.map((day) => {
            const isToday = day === getTodayDayOfWeek();
            return (
              <button
                key={day}
                onClick={() => onDayChange(day)}
                className={cn(
                  "rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap",
                  selectedDay === day
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : isToday
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted",
                )}
              >
                {day === getTodayDayOfWeek() ? "Today" : DAY_LABELS[day]}
              </button>
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
