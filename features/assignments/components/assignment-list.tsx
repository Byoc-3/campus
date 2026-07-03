"use client";

import { motion } from "framer-motion";
import { AssignmentCard } from "./assignment-card";
import { EmptyStates } from "./empty-states";
import type { Assignment, FilterType } from "../types";

interface AssignmentListProps {
  assignments: Assignment[];
  filter: FilterType;
  search: string;
  onEdit: (assignment: Assignment) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

export function AssignmentList({
  assignments,
  filter,
  search,
  onEdit,
  onDelete,
  onToggleComplete,
}: AssignmentListProps) {
  if (assignments.length === 0) {
    const hasSearch = search.trim().length > 0;
    const isSpecificFilter = filter !== "all";

    if (hasSearch) {
      return <EmptyStates variant="search" />;
    }

    if (filter === "completed") {
      return <EmptyStates variant="completed" />;
    }

    if (filter === "today") {
      return <EmptyStates variant="today" />;
    }

    return <EmptyStates variant="empty" />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="space-y-2.5"
    >
      {assignments.map((assignment, index) => (
        <AssignmentCard
          key={assignment.id}
          assignment={assignment}
          onEdit={onEdit}
          onDelete={onDelete}
          onToggleComplete={onToggleComplete}
          index={index}
        />
      ))}
    </motion.div>
  );
}
