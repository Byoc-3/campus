"use client";

import { motion } from "framer-motion";
import { getDayName, sortClassesByTime } from "../utils/helpers";
import { TimetableClassCard } from "./timetable-class-card";
import type { ClassEntry, DayOfWeek } from "../types";
import { cn } from "@/lib/utils";

interface TimetableDayViewProps {
  classes: ClassEntry[];
  day: DayOfWeek;
  onEdit: (cls: ClassEntry) => void;
  onDelete: (id: string) => void;
}

export function TimetableDayView({
  classes,
  day,
  onEdit,
  onDelete,
}: TimetableDayViewProps) {
  const sorted = sortClassesByTime(classes);

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-foreground">
        {getDayName(day)}
        {day === new Date().getDay() && (
          <span className="ml-2 text-[10px] font-medium text-primary bg-primary/10 px-1.5 py-0.5 rounded-full">
            Today
          </span>
        )}
      </h3>
      {sorted.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-8">
          No classes scheduled for this day.
        </p>
      ) : (
        <div className="space-y-2">
          {sorted.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: i * 0.05 }}
            >
              <TimetableClassCard
                classEntry={c}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
