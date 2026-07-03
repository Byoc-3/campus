"use client";

import { motion } from "framer-motion";
import { Calendar, SearchX, CalendarCheck } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";

interface EmptyStatesProps {
  variant: "empty" | "search" | "no-classes";
}

export function TimetableEmptyStates({ variant }: EmptyStatesProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      {variant === "empty" && (
        <EmptyState
          icon={<Calendar className="size-6" />}
          title="No classes yet"
          description="Tap the + button below to add your first class."
        />
      )}
      {variant === "search" && (
        <EmptyState
          icon={<SearchX className="size-6" />}
          title="No results found"
          description="Try a different search term or adjust your filters."
        />
      )}
      {variant === "no-classes" && (
        <EmptyState
          icon={<CalendarCheck className="size-6" />}
          title="No classes scheduled"
          description="This day has no classes. Enjoy your free time!"
        />
      )}
    </motion.div>
  );
}
