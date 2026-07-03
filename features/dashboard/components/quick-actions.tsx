"use client";

import { motion } from "framer-motion";
import {
  Plus,
  Scan,
  Calendar,
  Sparkles,
  Calculator,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickActionsProps {
  className?: string;
}

const actions = [
  { label: "Add Assignment", icon: Plus, color: "bg-primary/10 text-primary hover:bg-primary/20" },
  { label: "Scan Notes", icon: Scan, color: "bg-blue-500/10 text-blue-600 dark:text-blue-400 hover:bg-blue-500/20" },
  { label: "Open Timetable", icon: Calendar, color: "bg-amber-500/10 text-amber-600 dark:text-amber-400 hover:bg-amber-500/20" },
  { label: "Ask AI", icon: Sparkles, color: "bg-violet-500/10 text-violet-600 dark:text-violet-400 hover:bg-violet-500/20" },
  { label: "Calculate CGPA", icon: Calculator, color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20" },
];

export function QuickActions({ className }: QuickActionsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.45 }}
      className={cn(className)}
    >
      <h3 className="text-sm font-semibold text-foreground mb-3">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.label}
              className={cn(
                "flex flex-col items-center gap-2 rounded-xl border border-border p-4 shadow-xs",
                "transition-all duration-150 hover:shadow-md hover:border-foreground/10",
                "focus-ring",
                action.color,
              )}
              aria-label={action.label}
            >
              <Icon className="size-5" />
              <span className="text-xs font-medium text-center leading-tight">
                {action.label}
              </span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
