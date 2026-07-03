"use client";

import { motion } from "framer-motion";
import { BookOpen, SearchX, FileText } from "lucide-react";
import { EmptyState } from "@/components/ui/empty-state";

interface NoteEmptyStatesProps {
  variant: "empty" | "search";
}

export function NoteEmptyStates({ variant }: NoteEmptyStatesProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      {variant === "empty" && (
        <EmptyState
          icon={<BookOpen className="size-6" />}
          title="No notes yet"
          description="Create your first note to get started."
        />
      )}
      {variant === "search" && (
        <EmptyState
          icon={<SearchX className="size-6" />}
          title="No results found"
          description="Try a different search term."
        />
      )}
    </motion.div>
  );
}
