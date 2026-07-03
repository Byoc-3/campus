"use client";

import { motion } from "framer-motion";
import { ClipboardList, CalendarDays, AlertTriangle, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAcademicSummary } from "../selectors";

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export function AcademicSummaryCards({ className }: { className?: string }) {
  const summary = useAcademicSummary();

  const cards = [
    {
      icon: <ClipboardList className="size-5" />,
      value: summary.pendingAssignments,
      label: "Pending",
      sub: `${summary.completedAssignments} completed`,
      bg: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
    {
      icon: <CalendarDays className="size-5" />,
      value: summary.upcomingExams,
      label: "Upcoming Exams",
      sub: `${summary.classesToday} classes today`,
      bg: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    },
    {
      icon: <AlertTriangle className="size-5" />,
      value: summary.overdueWork,
      label: "Overdue",
      sub: `${summary.completionRate}% completion rate`,
      bg: "bg-error/10 text-error",
    },
    {
      icon: <TrendingUp className="size-5" />,
      value: summary.weeklyWorkloadScore + "%",
      label: "Weekly Workload",
      sub: `${summary.totalAssignments} total assignments`,
      bg: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
  ];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className={cn("grid grid-cols-2 gap-3", className)}
    >
      {cards.map((card) => (
        <motion.div
          key={card.label}
          variants={item}
          className="rounded-xl border border-border bg-card p-4 shadow-xs"
        >
          <div className="flex items-center justify-between mb-2">
            <div className={cn(card.bg, "flex size-8 items-center justify-center rounded-lg")}>
              {card.icon}
            </div>
          </div>
          <p className="text-xl font-bold text-foreground tracking-tight">{card.value}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{card.label}</p>
          <p className="text-xs text-muted-foreground">{card.sub}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
