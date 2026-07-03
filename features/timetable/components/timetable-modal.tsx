"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { z } from "zod";
import { AlertTriangle } from "lucide-react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { ClassEntry, ClassFormData, DayOfWeek } from "../types";
import { CLASS_COLORS, DAY_LABELS } from "../types";
import {
  classFormSchema,
  detectConflicts,
  type ConflictInfo,
} from "../validation";
import { useTimetableStore } from "@/store/timetable-store";

interface TimetableModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: ClassFormData) => void;
  editingClass: ClassEntry | null;
}

type FormValues = z.infer<typeof classFormSchema>;

export function TimetableModal({
  open,
  onClose,
  onSubmit,
  editingClass,
}: TimetableModalProps) {
  const isEditing = !!editingClass;
  const allClasses = useTimetableStore((s) => s.classes);
  const [conflicts, setConflicts] = useState<ConflictInfo[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(classFormSchema),
    defaultValues: {
      courseCode: "",
      courseName: "",
      lecturer: "",
      venue: "",
      day: 1 as DayOfWeek,
      startTime: "08:00",
      endTime: "09:00",
      color: "blue",
      faculty: "",
      semester: "2025/2026 - First Semester",
    },
  });

  useEffect(() => {
    if (open) {
      if (editingClass) {
        reset({
          courseCode: editingClass.courseCode,
          courseName: editingClass.courseName,
          lecturer: editingClass.lecturer,
          venue: editingClass.venue,
          day: editingClass.day,
          startTime: editingClass.startTime,
          endTime: editingClass.endTime,
          color: editingClass.color,
          faculty: editingClass.faculty || "",
          semester: editingClass.semester,
        });
      } else {
        reset({
          courseCode: "",
          courseName: "",
          lecturer: "",
          venue: "",
          day: 1 as DayOfWeek,
          startTime: "08:00",
          endTime: "09:00",
          color: "blue",
          faculty: "",
          semester: "2025/2026 - First Semester",
        });
      }
      setConflicts([]);
    }
  }, [open, editingClass, reset]);

  const onFormSubmit = (data: FormValues) => {
    const formData = data as ClassFormData;
    const detected = detectConflicts(formData, allClasses, editingClass?.id);
    if (detected.length > 0) {
      setConflicts(detected);
      return;
    }
    onSubmit(formData);
  };

  return (
    <Modal
      open={open}
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
      title={isEditing ? "Edit Class" : "Add Class"}
      description={
        isEditing
          ? "Update the class details below."
          : "Fill in the details to add a new class to your timetable."
      }
      size="lg"
    >
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4">
        {conflicts.length > 0 && (
          <div className="rounded-lg border border-warning bg-warning/5 p-3">
            <div className="flex items-center gap-2 text-sm font-medium text-warning mb-1">
              <AlertTriangle className="size-4" />
              Schedule Conflict Detected
            </div>
            <ul className="space-y-1">
              {conflicts.map((c, i) => (
                <li key={i} className="text-xs text-muted-foreground">
                  {c.message}
                </li>
              ))}
            </ul>
            <p className="text-xs text-muted-foreground mt-2">
              You can still save if this overlap is intentional.
            </p>
            <div className="flex gap-2 mt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setConflicts([])}
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => {
                  setConflicts([]);
                  const data = getValues() as ClassFormData;
                  onSubmit(data);
                }}
              >
                Save Anyway
              </Button>
            </div>
          </div>
        )}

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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="lecturer" className="text-sm font-medium text-foreground">
              Lecturer
            </label>
            <Input
              id="lecturer"
              placeholder="e.g. Dr. Adebayo"
              error={errors.lecturer?.message}
              {...register("lecturer")}
            />
          </div>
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
        </div>

        <div className="space-y-2">
          <label htmlFor="day" className="text-sm font-medium text-foreground">
            Day
          </label>
          <select
            id="day"
            className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 py-1 text-sm shadow-xs text-foreground hover:border-foreground/20 focus-ring focus:border-ring transition-all duration-150"
            {...register("day", { valueAsNumber: true })}
          >
            {(Object.entries(DAY_LABELS) as [string, string][]).map(
              ([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ),
            )}
          </select>
          {errors.day?.message && (
            <p className="mt-1.5 text-xs text-error" role="alert">
              {errors.day.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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

        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">
            Color Tag
          </label>
          <div className="flex flex-wrap gap-2">
            {CLASS_COLORS.map((colorOption) => (
              <label
                key={colorOption.value}
                className={cn(
                  "flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-150",
                  watch("color") === colorOption.value
                    ? "border-foreground/30 bg-accent"
                    : "border-border hover:border-foreground/20",
                )}
              >
                <input
                  type="radio"
                  value={colorOption.value}
                  className="sr-only"
                  {...register("color")}
                />
                <span
                  className={cn(
                    "size-3 rounded-full",
                    `bg-${colorOption.value}-500`,
                  )}
                />
                {colorOption.label}
              </label>
            ))}
          </div>
          {errors.color?.message && (
            <p className="mt-1.5 text-xs text-error" role="alert">
              {errors.color.message}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="faculty" className="text-sm font-medium text-foreground">
              Faculty / Department
              <span className="text-muted-foreground font-normal ml-1">(optional)</span>
            </label>
            <Input
              id="faculty"
              placeholder="e.g. Computer Science"
              error={errors.faculty?.message}
              {...register("faculty")}
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="semester" className="text-sm font-medium text-foreground">
              Semester
            </label>
            <Input
              id="semester"
              placeholder="e.g. 2025/2026 - First Semester"
              error={errors.semester?.message}
              {...register("semester")}
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm" loading={isSubmitting}>
            {isEditing ? "Save Changes" : "Add Class"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
