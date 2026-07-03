"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { courseSchema, type CourseFormValues } from "../validation";
import { GRADE_OPTIONS } from "../types";
import type { CgpaCourse, CgpaCourseData } from "../types";

interface CgpaCourseModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CgpaCourseData) => void;
  editingCourse: CgpaCourse | null;
}

export function CgpaCourseModal({
  open,
  onClose,
  onSubmit,
  editingCourse,
}: CgpaCourseModalProps) {
  const isEditing = !!editingCourse;

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CourseFormValues>({
    resolver: zodResolver(courseSchema),
    defaultValues: {
      courseCode: "",
      courseName: "",
      creditUnits: 3,
      grade: "A",
    },
  });

  useEffect(() => {
    if (open) {
      if (editingCourse) {
        reset({
          courseCode: editingCourse.courseCode,
          courseName: editingCourse.courseName,
          creditUnits: editingCourse.creditUnits,
          grade: editingCourse.grade,
        });
      } else {
        reset({
          courseCode: "",
          courseName: "",
          creditUnits: 3,
          grade: "A",
        });
      }
    }
  }, [open, editingCourse, reset]);

  const onFormSubmit = (data: CourseFormValues) => {
    onSubmit(data);
  };

  return (
    <Modal
      open={open}
      onOpenChange={(o) => {
        if (!o) onClose();
      }}
      title={isEditing ? "Edit Course" : "Add Course"}
      description={
        isEditing
          ? "Update the course grade details."
          : "Add a course with its grade to calculate GPA."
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
              placeholder="e.g. Data Structures"
              error={errors.courseName?.message}
              {...register("courseName")}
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
            <label className="text-sm font-medium text-foreground">
              Grade
            </label>
            <div className="flex flex-wrap gap-1.5">
              {GRADE_OPTIONS.map((g) => (
                <label
                  key={g.value}
                  className={cn(
                    "flex cursor-pointer items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all duration-150",
                    watch("grade") === g.value
                      ? "border-foreground/30 bg-accent"
                      : "border-border hover:border-foreground/20",
                  )}
                >
                  <input
                    type="radio"
                    value={g.value}
                    className="sr-only"
                    {...register("grade")}
                  />
                  {g.value}
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 pt-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm" loading={isSubmitting}>
            {isEditing ? "Save Changes" : "Add Course"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
