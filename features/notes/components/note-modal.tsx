"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { NoteEntry, NoteFormData } from "../types";
import { FILE_TYPES } from "../types";
import { noteFormSchema } from "../validation";

interface NoteModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: NoteFormData) => void;
  editingNote: NoteEntry | null;
}

export function NoteModal({
  open,
  onClose,
  onSubmit,
  editingNote,
}: NoteModalProps) {
  const isEditing = !!editingNote;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NoteFormData>({
    resolver: zodResolver(noteFormSchema),
    defaultValues: {
      title: "",
      content: "",
      fileType: "MD",
    },
  });

  useEffect(() => {
    if (open) {
      if (editingNote) {
        reset({
          title: editingNote.title,
          content: editingNote.content,
          fileType: editingNote.fileType,
        });
      } else {
        reset({
          title: "",
          content: "",
          fileType: "MD",
        });
      }
    }
  }, [open, editingNote, reset]);

  const onFormSubmit = (data: NoteFormData) => {
    onSubmit(data);
  };

  return (
    <Modal
      open={open}
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
      title={isEditing ? "Edit Note" : "Add Note"}
      description={
        isEditing
          ? "Update your note details below."
          : "Create a new study note."
      }
      size="lg"
    >
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="title" className="text-sm font-medium text-foreground">
            Title
          </label>
          <Input
            id="title"
            placeholder="e.g. Data Structures Notes"
            error={errors.title?.message}
            {...register("title")}
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="content" className="text-sm font-medium text-foreground">
            Content
          </label>
          <Textarea
            id="content"
            placeholder="Write your notes here..."
            rows={8}
            error={errors.content?.message}
            {...register("content")}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            File Type
          </label>
          <div className="flex flex-wrap gap-2">
            {FILE_TYPES.map((ft) => (
              <label
                key={ft.value}
                className={cn(
                  "flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-150",
                  "border-border hover:border-foreground/20",
                )}
              >
                <input
                  type="radio"
                  value={ft.value}
                  className="sr-only"
                  {...register("fileType")}
                />
                {ft.label}
              </label>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm" loading={isSubmitting}>
            {isEditing ? "Save Changes" : "Add Note"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
