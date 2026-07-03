import { motion } from "framer-motion";
import { FileText, Edit3, Trash2, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { NoteEntry } from "../types";
import { formatLastOpened, getFileTypeColor } from "../utils/helpers";

interface NoteCardProps {
  note: NoteEntry;
  onEdit: (note: NoteEntry) => void;
  onDelete: (id: string) => void;
  onOpen: (id: string) => void;
  index: number;
}

export function NoteCard({ note, onEdit, onDelete, onOpen, index }: NoteCardProps) {
  const typeColor = getFileTypeColor(note.fileType);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.04 }}
      className="group relative rounded-xl border bg-card p-4 shadow-xs transition-all duration-150 hover:shadow-md hover:border-foreground/10"
    >
      <button
        type="button"
        onClick={() => onOpen(note.id)}
        className="w-full text-left focus-ring rounded-lg"
      >
        <div className="flex items-start gap-3">
          <div
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-lg",
              typeColor,
            )}
          >
            <FileText className="size-5" />
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-medium text-foreground truncate">
              {note.title}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
              {note.content}
            </p>
            <div className="mt-2 flex items-center gap-2 text-[10px] text-muted-foreground">
              <Clock className="size-3" />
              <span>{formatLastOpened(note.lastOpened)}</span>
              <span className="rounded border bg-muted px-1 py-0.5 font-medium">
                {note.fileType}
              </span>
            </div>
          </div>
        </div>
      </button>

      <div className="absolute right-2 bottom-2 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={() => onEdit(note)}
          aria-label={`Edit ${note.title}`}
        >
          <Edit3 className="size-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-muted-foreground hover:text-error"
          onClick={() => onDelete(note.id)}
          aria-label={`Delete ${note.title}`}
        >
          <Trash2 className="size-3.5" />
        </Button>
      </div>
    </motion.div>
  );
}
