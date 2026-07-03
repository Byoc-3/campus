"use client";

import { Dialog } from "@/components/ui/dialog";

interface ExamDeleteDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function ExamDeleteDialog({
  open,
  onClose,
  onConfirm,
}: ExamDeleteDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
      title="Delete Exam"
      description="Are you sure you want to delete this exam? This action cannot be undone."
      confirmLabel="Delete"
      cancelLabel="Cancel"
      variant="destructive"
      onConfirm={onConfirm}
      onCancel={onClose}
    />
  );
}
