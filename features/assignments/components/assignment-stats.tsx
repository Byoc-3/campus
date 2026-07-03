"use client";

import { motion } from "framer-motion";
import {
  ClipboardList,
  CalendarClock,
  CalendarDays,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { AssignmentsStats } from "../types";

interface AssignmentStatsProps {
  stats: AssignmentsStats;
}

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
}

function StatCard({ icon, label, value, color }: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card p-4 shadow-xs",
        "transition-all duration-150 hover:shadow-md hover:border-foreground/10",
      )}
    >
      <div className="flex items-center gap-3">
        <div
          className={cn(
            "flex size-10 items-center justify-center rounded-lg",
            color,
          )}
        >
          {icon}
        </div>
        <div>
          <p className="text-xl font-bold text-foreground tracking-tight">
            {value}
          </p>
          <p className="text-xs text-muted-foreground">{label}</p>
        </div>
      </div>
    </div>
  );
}

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25 } },
};

export function AssignmentStats({ stats }: AssignmentStatsProps) {
  const cards = [
    {
      icon: <ClipboardList className="size-5" />,
      label: "Total Assignments",
      value: stats.total,
      color: "bg-primary/10 text-primary",
    },
    {
      icon: <CalendarClock className="size-5" />,
      label: "Due Today",
      value: stats.dueToday,
      color: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
    {
      icon: <CalendarDays className="size-5" />,
      label: "Upcoming",
      value: stats.upcoming,
      color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      icon: <CheckCircle2 className="size-5" />,
      label: "Completed",
      value: stats.completed,
      color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
    {
      icon: <AlertTriangle className="size-5" />,
      label: "Overdue",
      value: stats.overdue,
      color: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    },
  ];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
    >
      {cards.map((card) => (
        <motion.div key={card.label} variants={item}>
          <StatCard {...card} />
        </motion.div>
      ))}
    </motion.div>
  );
}
