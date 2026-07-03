"use client";

import { Dialog } from "@/components/ui/dialog";

interface AssignmentDeleteDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function AssignmentDeleteDialog({
  open,
  onClose,
  onConfirm,
}: AssignmentDeleteDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
      title="Delete Assignment"
      description="Are you sure you want to delete this assignment? This action cannot be undone."
      confirmLabel="Delete"
      cancelLabel="Cancel"
      variant="destructive"
      onConfirm={onConfirm}
      onCancel={onClose}
    />
  );
}
