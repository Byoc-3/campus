"use client";

import { Dialog } from "@/components/ui/dialog";

interface TimetableDeleteDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function TimetableDeleteDialog({
  open,
  onClose,
  onConfirm,
}: TimetableDeleteDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
      title="Delete Class"
      description="Are you sure you want to delete this class? This action cannot be undone."
      confirmLabel="Delete"
      cancelLabel="Cancel"
      variant="destructive"
      onConfirm={onConfirm}
      onCancel={onClose}
    />
  );
}
