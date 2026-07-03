"use client";

import { motion } from "framer-motion";
import { BookOpen, ClipboardList, CalendarDays, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import type { OverviewData } from "../types";

interface OverviewCardsProps {
  data: OverviewData;
  className?: string;
}

interface OverviewCardProps {
  icon: React.ReactNode;
  value: string | number;
  label: string;
  trend?: string;
  iconBg?: string;
}

function OverviewCard({ icon, value, label, trend, iconBg }: OverviewCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl border border-border bg-card p-4 sm:p-5 shadow-xs",
        "transition-all duration-150 hover:shadow-md hover:border-foreground/10",
      )}
    >
      <div className="flex items-start justify-between">
        <div
          className={cn(
            "flex size-10 items-center justify-center rounded-lg",
            iconBg || "bg-primary/10 text-primary",
          )}
        >
          {icon}
        </div>
      </div>
      <div className="mt-3">
        <p className="text-2xl font-bold text-foreground tracking-tight">{value}</p>
        <p className="mt-0.5 text-sm text-muted-foreground">{label}</p>
      </div>
      {trend && (
        <p className="mt-2 text-xs text-success">{trend}</p>
      )}
    </div>
  );
}

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export function OverviewCards({ data, className }: OverviewCardsProps) {
  const cards = [
    {
      icon: <BookOpen className="size-5" />,
      value: data.todayClasses,
      label: "Today's Classes",
      iconBg: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
    {
      icon: <ClipboardList className="size-5" />,
      value: data.pendingAssignments,
      label: "Pending Assignments",
      iconBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
    },
    {
      icon: <CalendarDays className="size-5" />,
      value: data.upcomingExams,
      label: "Upcoming Exams",
      iconBg: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    },
    {
      icon: <TrendingUp className="size-5" />,
      value: data.currentCgpa.toFixed(2),
      label: "Current CGPA",
      iconBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    },
  ];

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="visible"
      className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4", className)}
    >
      {cards.map((card) => (
        <motion.div key={card.label} variants={item}>
          <OverviewCard {...card} />
        </motion.div>
      ))}
    </motion.div>
  );
}
