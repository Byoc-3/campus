"use client";

import { motion } from "framer-motion";
import { ClipboardList, SearchX, CheckCircle2, Calendar } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";

interface EmptyStatesProps {
  variant: "empty" | "search" | "completed" | "today";
}

export function EmptyStates({ variant }: EmptyStatesProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      {variant === "empty" && (
        <EmptyState
          icon={<ClipboardList className="size-6" />}
          title="No assignments yet"
          description="Tap the + button below to add your first assignment."
        />
      )}
      {variant === "search" && (
        <EmptyState
          icon={<SearchX className="size-6" />}
          title="No results found"
          description="Try a different search term or adjust your filters."
        />
      )}
      {variant === "completed" && (
        <EmptyState
          icon={<CheckCircle2 className="size-6" />}
          title="No completed assignments"
          description="Mark an assignment complete to see it here."
        />
      )}
      {variant === "today" && (
        <EmptyState
          icon={<Calendar className="size-6" />}
          title="Nothing due today"
          description="You're all clear for today. Enjoy the break!"
        />
      )}
    </motion.div>
  );
}
