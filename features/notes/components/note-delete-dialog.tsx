import { Dialog } from "@/components/ui/dialog";

interface NoteDeleteDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function NoteDeleteDialog({
  open,
  onClose,
  onConfirm,
}: NoteDeleteDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
      title="Delete Note"
      description="Are you sure you want to delete this note? This action cannot be undone."
      confirmLabel="Delete"
      cancelLabel="Cancel"
      variant="destructive"
      onConfirm={onConfirm}
      onCancel={onClose}
    />
  );
}
