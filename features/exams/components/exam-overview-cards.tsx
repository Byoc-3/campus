"use client";

import { motion } from "framer-motion";
import { Calendar, CalendarCheck, CalendarDays, Clock, Gauge, Target } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExamOverviewCardsProps {
  total: number;
  upcoming: number;
  today: number;
  completed: number;
  avgDays: number;
  nearestDate: string | null;
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
  delay,
}: {
  icon: React.ElementType;
  label: string;
  value: string | number;
  color: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay }}
      className={cn(
        "flex items-center gap-3 rounded-xl border bg-card p-4 shadow-xs",
        "transition-all duration-150 hover:shadow-md hover:border-foreground/10",
      )}
    >
      <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-lg", color)}>
        <Icon className="size-5" />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-lg font-semibold text-foreground truncate">
          {value}
        </p>
      </div>
    </motion.div>
  );
}

export function ExamOverviewCards({
  total,
  upcoming,
  today,
  completed,
  avgDays,
  nearestDate,
}: ExamOverviewCardsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      <StatCard
        icon={Calendar}
        label="Total Exams"
        value={total}
        color="bg-primary/10 text-primary"
        delay={0}
      />
      <StatCard
        icon={CalendarDays}
        label="Upcoming"
        value={upcoming}
        color="bg-amber-500/10 text-amber-600 dark:text-amber-400"
        delay={0.05}
      />
      <StatCard
        icon={Clock}
        label="Today"
        value={today}
        color="bg-rose-500/10 text-rose-600 dark:text-rose-400"
        delay={0.1}
      />
      <StatCard
        icon={CalendarCheck}
        label="Completed"
        value={completed}
        color="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
        delay={0.15}
      />
      <StatCard
        icon={Gauge}
        label="Avg Days Left"
        value={avgDays}
        color="bg-purple-500/10 text-purple-600 dark:text-purple-400"
        delay={0.2}
      />
      {nearestDate && (
        <StatCard
          icon={Target}
          label="Nearest Exam"
          value={nearestDate}
          color="bg-blue-500/10 text-blue-600 dark:text-blue-400"
          delay={0.25}
        />
      )}
    </div>
  );
}
