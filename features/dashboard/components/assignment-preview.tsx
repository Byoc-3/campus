"use client";

import { motion } from "framer-motion";
import { ChevronRight, ClipboardList } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { cn } from "@/lib/utils";
import type { Assignment, Priority } from "../types";

interface AssignmentPreviewProps {
  assignments: Assignment[];
  className?: string;
}

const priorityConfig: Record<Priority, { variant: "error" | "warning" | "secondary"; label: string }> = {
  high: { variant: "error", label: "High" },
  medium: { variant: "warning", label: "Medium" },
  low: { variant: "secondary", label: "Low" },
};

export function AssignmentPreview({ assignments, className }: AssignmentPreviewProps) {
  if (assignments.length === 0) {
    return (
      <Card className={cn(className)}>
        <CardHeader>
          <CardTitle>Pending Assignments</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            icon={<ClipboardList className="size-6" />}
            title="No assignments"
            description="Add your first assignment to start tracking progress."
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.35 }}
      className={cn(className)}
    >
      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle>Pending Assignments</CardTitle>
          <button className="flex items-center gap-0.5 text-xs font-medium text-primary hover:underline">
            View All <ChevronRight className="size-3" />
          </button>
        </CardHeader>
        <CardContent className="pt-0">
          <div className="space-y-2">
            {assignments.slice(0, 5).map((assignment) => {
              const priority = priorityConfig[assignment.priority];
              return (
                <div
                  key={assignment.id}
                  className="flex flex-col gap-2 rounded-lg border border-border p-3.5 transition-all duration-150 hover:border-foreground/10 hover:shadow-sm sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground truncate">
                        {assignment.course}
                      </span>
                      <Badge variant={priority.variant} size="sm">
                        {priority.label}
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground truncate">
                      {assignment.title}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Due {assignment.dueDate}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 sm:w-40">
                    <div className="flex-1">
                      <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                        <span>{assignment.progress}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                        <div
                          className={cn(
                            "h-full rounded-full transition-all duration-300",
                            assignment.progress === 100
                              ? "bg-success"
                              : assignment.progress > 50
                                ? "bg-primary"
                                : "bg-warning",
                          )}
                          style={{ width: `${assignment.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
