"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { ExamEntry, ExamFormData } from "../types";
import { EXAM_COLORS } from "../types";
import { examFormSchema } from "../validation";

interface ExamModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: ExamFormData) => void;
  editingExam: ExamEntry | null;
}

export function ExamModal({
  open,
  onClose,
  onSubmit,
  editingExam,
}: ExamModalProps) {
  const isEditing = !!editingExam;

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ExamFormData>({
    resolver: zodResolver(examFormSchema) as any,
    defaultValues: {
      courseCode: "",
      courseName: "",
      date: "",
      startTime: "09:00",
      endTime: "10:00",
      venue: "",
      semester: "",
      creditUnits: 3,
      instructor: "",
      color: "rose",
      notes: "",
    },
  });

  useEffect(() => {
    if (open) {
      if (editingExam) {
        reset({
          courseCode: editingExam.courseCode,
          courseName: editingExam.courseName,
          date: editingExam.date,
          startTime: editingExam.startTime,
          endTime: editingExam.endTime,
          venue: editingExam.venue,
          semester: editingExam.semester,
          creditUnits: editingExam.creditUnits,
          instructor: editingExam.instructor,
          color: editingExam.color,
          notes: editingExam.notes,
        });
      } else {
        reset({
          courseCode: "",
          courseName: "",
          date: "",
          startTime: "09:00",
          endTime: "10:00",
          venue: "",
          semester: "",
          creditUnits: 3,
          instructor: "",
          color: "rose",
          notes: "",
        });
      }
    }
  }, [open, editingExam, reset]);

  const onFormSubmit = (data: ExamFormData) => {
    onSubmit(data);
  };

  return (
    <Modal
      open={open}
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
      title={isEditing ? "Edit Exam" : "Add Exam"}
      description={
        isEditing
          ? "Update the exam details below."
          : "Fill in the details to add a new exam."
      }
      size="lg"
    >
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="courseCode" className="text-sm font-medium text-foreground">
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
            <label htmlFor="courseName" className="text-sm font-medium text-foreground">
              Course Name
            </label>
            <Input
              id="courseName"
              placeholder="e.g. Programming"
              error={errors.courseName?.message}
              {...register("courseName")}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="space-y-2">
            <label htmlFor="date" className="text-sm font-medium text-foreground">
              Date
            </label>
            <Input
              id="date"
              type="date"
              error={errors.date?.message}
              {...register("date")}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="startTime" className="text-sm font-medium text-foreground">
              Start Time
            </label>
            <Input
              id="startTime"
              type="time"
              error={errors.startTime?.message}
              {...register("startTime")}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="endTime" className="text-sm font-medium text-foreground">
              End Time
            </label>
            <Input
              id="endTime"
              type="time"
              error={errors.endTime?.message}
              {...register("endTime")}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="venue" className="text-sm font-medium text-foreground">
              Venue
            </label>
            <Input
              id="venue"
              placeholder="e.g. CSLT 101"
              error={errors.venue?.message}
              {...register("venue")}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="semester" className="text-sm font-medium text-foreground">
              Semester
            </label>
            <Input
              id="semester"
              placeholder="e.g. 2024-2025 First"
              error={errors.semester?.message}
              {...register("semester")}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="creditUnits" className="text-sm font-medium text-foreground">
              Credit Units
            </label>
            <Input
              id="creditUnits"
              type="number"
              min={1}
              max={30}
              error={errors.creditUnits?.message}
              {...register("creditUnits", { valueAsNumber: true })}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="instructor" className="text-sm font-medium text-foreground">
              Instructor
            </label>
            <Input
              id="instructor"
              placeholder="e.g. Dr. Adebayo"
              error={errors.instructor?.message}
              {...register("instructor")}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Color Tag
          </label>
          <div className="flex flex-wrap gap-2">
            {EXAM_COLORS.map((c) => (
              <label
                key={c.value}
                className={cn(
                  "flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-150",
                  watch("color") === c.value
                    ? "border-foreground/30 bg-accent"
                    : "border-border hover:border-foreground/20",
                )}
              >
                <input
                  type="radio"
                  value={c.value}
                  className="sr-only"
                  {...register("color")}
                />
                <span className={cn("size-3 rounded-full", `bg-${c.value}-500`)} />
                {c.label}
              </label>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="notes" className="text-sm font-medium text-foreground">
            Notes / Topics
            <span className="text-muted-foreground font-normal ml-1">(optional)</span>
          </label>
          <Textarea
            id="notes"
            placeholder="Key topics, chapters to review..."
            rows={3}
            error={errors.notes?.message}
            {...register("notes")}
          />
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm" loading={isSubmitting}>
            {isEditing ? "Save Changes" : "Add Exam"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
