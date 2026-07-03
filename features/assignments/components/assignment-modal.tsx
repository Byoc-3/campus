"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { Assignment, AssignmentFormData } from "../types";
import {
  assignmentSchema,
  type AssignmentFormValues,
} from "../utils/validation";

interface AssignmentModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: AssignmentFormData) => void;
  editingAssignment: Assignment | null;
}

export function AssignmentModal({
  open,
  onClose,
  onSubmit,
  editingAssignment,
}: AssignmentModalProps) {
  const isEditing = !!editingAssignment;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AssignmentFormValues>({
    resolver: zodResolver(assignmentSchema),
    defaultValues: {
      title: "",
      courseCode: "",
      courseName: "",
      description: "",
      dueDate: "",
      priority: "medium",
      estimatedHours: 1,
    },
  });

  useEffect(() => {
    if (open) {
      if (editingAssignment) {
        reset({
          title: editingAssignment.title,
          courseCode: editingAssignment.courseCode,
          courseName: editingAssignment.courseName,
          description: editingAssignment.description,
          dueDate: editingAssignment.dueDate,
          priority: editingAssignment.priority,
          estimatedHours: editingAssignment.estimatedHours,
        });
      } else {
        reset({
          title: "",
          courseCode: "",
          courseName: "",
          description: "",
          dueDate: "",
          priority: "medium",
          estimatedHours: 1,
        });
      }
    }
  }, [open, editingAssignment, reset]);

  const onFormSubmit = (data: AssignmentFormValues) => {
    onSubmit(data as AssignmentFormData);
  };

  return (
    <Modal
      open={open}
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
      title={isEditing ? "Edit Assignment" : "Add Assignment"}
      description={
        isEditing
          ? "Update the assignment details below."
          : "Fill in the details to add a new assignment."
      }
      size="lg"
    >
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        <div className="space-y-2">
          <label
            htmlFor="title"
            className="text-sm font-medium text-foreground"
          >
            Assignment Title
          </label>
          <Input
            id="title"
            placeholder="e.g. Binary Search Tree Implementation"
            error={errors.title?.message}
            {...register("title")}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="courseCode"
              className="text-sm font-medium text-foreground"
            >
              Course Code
            </label>
            <Input
              id="courseCode"
              placeholder="e.g. COS 201"
              error={errors.courseCode?.message}
              {...register("courseCode")}
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="courseName"
              className="text-sm font-medium text-foreground"
            >
              Course Name
            </label>
            <Input
              id="courseName"
              placeholder="e.g. Introduction to Programming"
              error={errors.courseName?.message}
              {...register("courseName")}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="description"
            className="text-sm font-medium text-foreground"
          >
            Description
          </label>
          <Textarea
            id="description"
            placeholder="Optional description or notes..."
            rows={3}
            error={errors.description?.message}
            {...register("description")}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <label
              htmlFor="dueDate"
              className="text-sm font-medium text-foreground"
            >
              Due Date
            </label>
            <Input
              id="dueDate"
              type="date"
              error={errors.dueDate?.message}
              {...register("dueDate")}
            />
          </div>
          <div className="space-y-2">
            <label
              htmlFor="priority"
              className="text-sm font-medium text-foreground"
            >
              Priority
            </label>
            <select
              id="priority"
              className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-xs text-foreground hover:border-foreground/20 focus-ring focus:border-ring transition-all duration-150"
              {...register("priority")}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
            {errors.priority?.message && (
              <p className="mt-1.5 text-xs text-error" role="alert">
                {errors.priority.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <label
              htmlFor="estimatedHours"
              className="text-sm font-medium text-foreground"
            >
              Est. Study Time (hrs)
            </label>
            <Input
              id="estimatedHours"
              type="number"
              step="0.5"
              min="0.5"
              max="100"
              placeholder="e.g. 3"
              error={errors.estimatedHours?.message}
              {...register("estimatedHours", { valueAsNumber: true })}
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button type="submit" size="sm" loading={isSubmitting}>
            {isEditing ? "Save Changes" : "Add Assignment"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
