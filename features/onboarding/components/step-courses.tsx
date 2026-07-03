"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, BookOpen } from "lucide-react";
import { COURSE_COLORS } from "@/features/onboarding/types";
import { onboardingCourseSchema } from "@/features/onboarding/validation";
import type { OnboardingCourse } from "@/features/onboarding/types";

interface StepCoursesProps {
  courses: OnboardingCourse[];
  onAdd: (c: Omit<OnboardingCourse, "id">) => void;
  onRemove: (id: string) => void;
  onNext: () => void;
  onBack: () => void;
}

interface CourseForm {
  courseCode: string;
  courseName: string;
  creditUnits: number;
  lecturer: string;
  color: string;
}

const emptyForm: CourseForm = {
  courseCode: "",
  courseName: "",
  creditUnits: 3,
  lecturer: "",
  color: "blue",
};

export function StepCourses({ courses, onAdd, onRemove, onNext, onBack }: StepCoursesProps) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<CourseForm>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleAdd = () => {
    const result = onboardingCourseSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as string;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    onAdd(result.data);
    setForm(emptyForm);
    setShowForm(false);
    setErrors({});
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <h2 className="text-2xl font-bold text-foreground">Current Courses</h2>
      <p className="mt-1 text-sm text-muted-foreground mb-6">
        Add the courses you&apos;re taking this semester.
      </p>

      <AnimatePresence mode="wait">
        {showForm ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border border-border rounded-lg p-4 mb-4 space-y-3"
          >
            <p className="text-sm font-semibold text-foreground">Add Course</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="courseCode" className="block text-xs font-medium text-foreground mb-1">Course Code</label>
                <Input
                  id="courseCode"
                  placeholder="CSC201"
                  value={form.courseCode}
                  onChange={(e) => setForm({ ...form, courseCode: e.target.value })}
                  error={errors.courseCode}
                />
              </div>
              <div>
                <label htmlFor="courseName" className="block text-xs font-medium text-foreground mb-1">Course Name</label>
                <Input
                  id="courseName"
                  placeholder="Data Structures"
                  value={form.courseName}
                  onChange={(e) => setForm({ ...form, courseName: e.target.value })}
                  error={errors.courseName}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="creditUnits" className="block text-xs font-medium text-foreground mb-1">Credit Units</label>
                <Input
                  id="creditUnits"
                  type="number"
                  min={1}
                  max={30}
                  value={form.creditUnits}
                  onChange={(e) => setForm({ ...form, creditUnits: parseInt(e.target.value) || 3 })}
                  error={errors.creditUnits}
                />
              </div>
              <div>
                <label htmlFor="lecturer" className="block text-xs font-medium text-foreground mb-1">Lecturer (optional)</label>
                <Input
                  id="lecturer"
                  placeholder="Dr. Smith"
                  value={form.lecturer}
                  onChange={(e) => setForm({ ...form, lecturer: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5">Color</label>
              <div className="flex gap-1.5">
                {COURSE_COLORS.map((c) => (
                  <button
                    key={c.value}
                    type="button"
                    onClick={() => setForm({ ...form, color: c.value })}
                    className={`size-7 rounded-full transition-all ${c.bg} ${
                      form.color === c.value ? "ring-2 ring-offset-2 ring-foreground scale-110" : ""
                    }`}
                    aria-label={c.label}
                  />
                ))}
              </div>
            </div>
            <div className="flex gap-2 pt-1">
              <Button size="sm" onClick={handleAdd}>
                <Plus className="size-3.5" /> Add
              </Button>
              <Button size="sm" variant="ghost" onClick={() => { setShowForm(false); setErrors({}); }}>
                Cancel
              </Button>
            </div>
          </motion.div>
        ) : (
          <Button
            variant="outline"
            className="w-full mb-4"
            onClick={() => setShowForm(true)}
          >
            <Plus className="size-4" /> Add a course
          </Button>
        )}
      </AnimatePresence>

      {courses.length > 0 && (
        <div className="space-y-2 mb-4">
          {courses.map((c) => {
            const color = COURSE_COLORS.find((co) => co.value === c.color);
            return (
              <div
                key={c.id}
                className="flex items-center gap-3 rounded-lg border border-border bg-card p-3"
              >
                <div className={`size-3 rounded-full shrink-0 ${color?.bg ?? "bg-primary"}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {c.courseCode} — {c.courseName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {c.creditUnits} credit{c.creditUnits > 1 ? "s" : ""}
                    {c.lecturer ? ` · ${c.lecturer}` : ""}
                  </p>
                </div>
                <button
                  onClick={() => onRemove(c.id)}
                  className="text-muted-foreground hover:text-error transition-colors"
                  aria-label={`Remove ${c.courseCode}`}
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {courses.length === 0 && !showForm && (
        <div className="flex flex-col items-center justify-center py-8 text-center border border-dashed border-border rounded-lg mb-4">
          <BookOpen className="size-8 text-muted-foreground mb-2" />
          <p className="text-sm text-muted-foreground">No courses added yet</p>
          <p className="text-xs text-muted-foreground">Add at least one course to get started</p>
        </div>
      )}

      <div className="mt-8 flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext} disabled={courses.length === 0}>
          {courses.length > 0
            ? `Continue (${courses.length} course${courses.length > 1 ? "s" : ""})`
            : "Add at least one course"}
        </Button>
      </div>
    </motion.div>
  );
}
