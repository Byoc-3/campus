"use client";

import { motion } from "framer-motion";
import { FileText, BookOpen } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Note } from "../types";

interface RecentNotesProps {
  notes: Note[];
  className?: string;
}

export function RecentNotes({ notes, className }: RecentNotesProps) {
  if (notes.length === 0) {
    return (
      <Card className={cn(className)}>
        <CardHeader>
          <CardTitle>Recent Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            icon={<BookOpen className="size-6" />}
            title="No notes yet"
            description="Create your first note to see it here."
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.5 }}
      className={cn(className)}
    >
      <Card>
        <CardHeader>
          <CardTitle>Recent Notes</CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-2">
          {notes.map((note) => (
            <button
              key={note.id}
              className="flex w-full items-center gap-3 rounded-lg border border-border p-3 text-left transition-all duration-150 hover:border-foreground/10 hover:shadow-sm focus-ring"
              aria-label={`Open ${note.title}`}
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <FileText className="size-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground truncate">
                  {note.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  Opened {note.lastOpened}
                </p>
              </div>
              <Badge variant="neutral" size="sm">
                {note.fileType}
              </Badge>
            </button>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}
