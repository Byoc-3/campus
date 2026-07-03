"use client";

import { FileText, Clock } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Badge } from "@/components/ui/badge";
import type { NoteEntry } from "../types";
import { formatLastOpened, formatNoteDate, getFileTypeColor } from "../utils/helpers";

interface NoteViewModalProps {
  note: NoteEntry;
  open: boolean;
  onClose: () => void;
}

export function NoteViewModal({ note, open, onClose }: NoteViewModalProps) {
  return (
    <Modal
      open={open}
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
      title={note.title}
      size="lg"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <Badge variant="neutral" size="sm" className={getFileTypeColor(note.fileType)}>
            <FileText className="size-3 mr-1" />
            {note.fileType}
          </Badge>
          <span className="flex items-center gap-1">
            <Clock className="size-3" />
            Created {formatNoteDate(note.createdAt)}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="size-3" />
            Opened {formatLastOpened(note.lastOpened)}
          </span>
        </div>

        <div className="rounded-lg border bg-muted/30 p-4">
          <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
            {note.content}
          </p>
        </div>
      </div>
    </Modal>
  );
}
