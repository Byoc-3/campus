"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { semesterSchema, type SemesterFormValues } from "../validation";
import type { SemesterEntry } from "../types";

interface CgpaSemesterModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (name: string) => void;
  editingSemester: SemesterEntry | null;
}

export function CgpaSemesterModal({
  open,
  onClose,
  onSubmit,
  editingSemester,
}: CgpaSemesterModalProps) {
  const isEditing = !!editingSemester;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SemesterFormValues>({
    resolver: zodResolver(semesterSchema),
    defaultValues: { name: "" },
  });

  useEffect(() => {
    if (open) {
      reset({ name: editingSemester?.name ?? "" });
    }
  }, [open, editingSemester, reset]);

  const onFormSubmit = (data: SemesterFormValues) => {
    onSubmit(data.name);
  };

  return (
    <Modal
      open={open}
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
      title={isEditing ? "Edit Semester" : "Add Semester"}
      description={
        isEditing ? "Update the semester name." : "Enter a name for the new semester."
      }
      size="sm"
    >
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="semesterName" className="text-sm font-medium text-foreground">
            Semester Name
          </label>
          <Input
            id="semesterName"
            placeholder="e.g. 2024-2025 First"
            error={errors.name?.message}
            {...register("name")}
          />
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm" loading={isSubmitting}>
            {isEditing ? "Save Changes" : "Add Semester"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
