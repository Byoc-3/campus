"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, User, Calendar } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { cn } from "@/lib/utils";
import type { ClassSchedule } from "../types";

interface TodaysScheduleProps {
  schedule: ClassSchedule[];
  className?: string;
}

export function TodaysSchedule({ schedule, className }: TodaysScheduleProps) {
  if (schedule.length === 0) {
    return (
      <Card className={cn(className)}>
        <CardHeader>
          <CardTitle>Today&apos;s Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            icon={<Calendar className="size-6" />}
            title="No classes today"
            description="Enjoy your free day! Add your timetable to see classes here."
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
      className={cn(className)}
    >
      <Card>
        <CardHeader>
          <CardTitle>Today&apos;s Schedule</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-1">
            {schedule.map((cls, index) => (
              <div
                key={cls.id}
                className="group flex flex-col gap-2 rounded-lg border border-border p-3.5 transition-all duration-150 hover:border-foreground/10 hover:shadow-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary text-xs font-bold">
                    {cls.startTime.split(":")[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {cls.courseCode} — {cls.courseTitle}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="size-3" />
                        {cls.startTime} — {cls.endTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="size-3" />
                        {cls.venue}
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="size-3" />
                        {cls.lecturer}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="hidden sm:block h-8 w-1 rounded-full bg-primary/20" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
