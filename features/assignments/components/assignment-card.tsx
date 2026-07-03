"use client";

import { motion } from "framer-motion";
import { Check, Edit3, Trash2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Assignment } from "../types";
import { formatDueDate, formatDisplayDate } from "../utils/helpers";

interface AssignmentCardProps {
  assignment: Assignment;
  onEdit: (assignment: Assignment) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
  index: number;
}

const priorityConfig = {
  high: {
    variant: "error" as const,
    label: "High",
    barColor: "bg-error",
  },
  medium: {
    variant: "warning" as const,
    label: "Medium",
    barColor: "bg-warning",
  },
  low: {
    variant: "secondary" as const,
    label: "Low",
    barColor: "bg-primary",
  },
};

export function AssignmentCard({
  assignment,
  onEdit,
  onDelete,
  onToggleComplete,
  index,
}: AssignmentCardProps) {
  const priority = priorityConfig[assignment.priority];
  const isCompleted = assignment.status === "completed";
  const isOverdue = assignment.status === "overdue";

  const dueDateText = isCompleted
    ? "Completed"
    : formatDueDate(assignment.dueDate);

  const dueDateColor = isCompleted
    ? "text-emerald-600 dark:text-emerald-400"
    : isOverdue
      ? "text-rose-600 dark:text-rose-400"
      : "text-muted-foreground";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.04 }}
      className={cn(
        "group relative rounded-xl border bg-card p-4 shadow-xs transition-all duration-150",
        isCompleted
          ? "border-emerald-500/20 opacity-75"
          : isOverdue
            ? "border-rose-500/20"
            : "border-border hover:shadow-md hover:border-foreground/10",
      )}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggleComplete(assignment.id)}
          className={cn(
            "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition-all duration-150",
            isCompleted
              ? "border-emerald-500 bg-emerald-500 text-white"
              : "border-input hover:border-primary",
          )}
          aria-label={
            isCompleted
              ? "Mark as incomplete"
              : "Mark as complete"
          }
        >
          {isCompleted && <Check className="size-3" strokeWidth={3} />}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-2">
            <h3
              className={cn(
                "text-sm font-medium truncate",
                isCompleted
                  ? "text-muted-foreground line-through"
                  : "text-foreground",
              )}
            >
              {assignment.title}
            </h3>
            <div className="flex items-center gap-1.5">
              <Badge variant={priority.variant} size="sm">
                {priority.label}
              </Badge>
              {isOverdue && (
                <Badge variant="error" size="sm">
                  Overdue
                </Badge>
              )}
            </div>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs">
            <span className="font-medium text-foreground">
              {assignment.courseCode}
            </span>
            <span className="text-muted-foreground">
              {assignment.courseName}
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
            <span className={cn("flex items-center gap-1", dueDateColor)}>
              <Clock className="size-3" />
              {dueDateText}
              {!isCompleted && ` (${formatDisplayDate(assignment.dueDate)})`}
            </span>
            {assignment.estimatedHours && (
              <span className="text-muted-foreground">
                ~{assignment.estimatedHours}h
              </span>
            )}
          </div>

          {!isCompleted && (
            <div className="mt-2.5">
              <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                <span>Progress</span>
                <span>{assignment.progress}%</span>
              </div>
              <div className="h-1.5 w-full max-w-[240px] overflow-hidden rounded-full bg-muted">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    assignment.progress >= 100
                      ? "bg-success"
                      : priority.barColor,
                  )}
                  style={{ width: `${assignment.progress}%` }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => onEdit(assignment)}
            aria-label={`Edit ${assignment.title}`}
          >
            <Edit3 className="size-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-error"
            onClick={() => onDelete(assignment.id)}
            aria-label={`Delete ${assignment.title}`}
          >
            <Trash2 className="size-3.5" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
