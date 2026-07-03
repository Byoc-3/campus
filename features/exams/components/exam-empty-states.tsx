"use client";

import { motion } from "framer-motion";
import { Calendar, SearchX, CheckCircle2, Timer } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";

interface ExamEmptyStatesProps {
  variant: "empty" | "search" | "all-clear" | "filter";
}

export function ExamEmptyStates({ variant }: ExamEmptyStatesProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      {variant === "empty" && (
        <EmptyState
          icon={<Calendar className="size-6" />}
          title="No exams scheduled"
          description="Add your exams to see countdowns and study reminders."
        />
      )}
      {variant === "search" && (
        <EmptyState
          icon={<SearchX className="size-6" />}
          title="No results found"
          description="Try a different search term."
        />
      )}
      {variant === "all-clear" && (
        <EmptyState
          icon={<CheckCircle2 className="size-6" />}
          title="All exams completed"
          description="Great work! You've made it through all your exams."
        />
      )}
      {variant === "filter" && (
        <EmptyState
          icon={<Timer className="size-6" />}
          title="No exams match this filter"
          description="Try a different filter or semester."
        />
      )}
    </motion.div>
  );
}
