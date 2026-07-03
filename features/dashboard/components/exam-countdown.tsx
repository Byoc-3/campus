"use client";

import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { cn } from "@/lib/utils";
import type { Exam } from "../types";

interface ExamCountdownProps {
  exams: Exam[];
  className?: string;
}

export function ExamCountdown({ exams, className }: ExamCountdownProps) {
  if (exams.length === 0) {
    return (
      <Card className={cn(className)}>
        <CardHeader>
          <CardTitle>Exam Countdown</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            icon={<CalendarDays className="size-6" />}
            title="No upcoming exams"
            description="Add your exams to see countdowns here."
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.4 }}
      className={cn(className)}
    >
      <Card>
        <CardHeader>
          <CardTitle>Exam Countdown</CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-3">
          {exams.map((exam) => (
            <div
              key={exam.id}
              className="rounded-lg border border-border p-3.5 transition-all duration-150 hover:border-foreground/10 hover:shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {exam.courseCode}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {exam.course}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {exam.date}
                  </p>
                </div>
                <div
                  className={cn(
                    "flex size-12 shrink-0 items-center justify-center rounded-lg text-sm font-bold",
                    exam.daysRemaining <= 3
                      ? "bg-error/10 text-error"
                      : exam.daysRemaining <= 7
                        ? "bg-warning/10 text-warning"
                        : "bg-primary/10 text-primary",
                  )}
                >
                  {exam.daysRemaining}d
                </div>
              </div>
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                  <span>Time remaining</span>
                  <span>{exam.daysRemaining} days</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-300",
                      exam.daysRemaining <= 3
                        ? "bg-error"
                        : exam.daysRemaining <= 7
                          ? "bg-warning"
                          : "bg-primary",
                    )}
                    style={{
                      width: `${Math.max(0, Math.min(100, ((30 - exam.daysRemaining) / 30) * 100))}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}
