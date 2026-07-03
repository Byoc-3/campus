import { Dialog } from "@/components/ui/dialog";

interface CgpaDeleteDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function CgpaDeleteDialog({
  open,
  onClose,
  onConfirm,
}: CgpaDeleteDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
      title="Delete Semester"
      description="Are you sure you want to delete this semester and all its courses? This action cannot be undone."
      confirmLabel="Delete"
      cancelLabel="Cancel"
      variant="destructive"
      onConfirm={onConfirm}
      onCancel={onClose}
    />
  );
}
