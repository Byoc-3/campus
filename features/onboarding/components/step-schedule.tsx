"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Trash2, Clock, SkipForward, Upload } from "lucide-react";
import { DAY_OPTIONS, COURSE_COLORS } from "@/features/onboarding/types";
import { onboardingClassSchema } from "@/features/onboarding/validation";
import type { OnboardingClass } from "@/features/onboarding/types";

interface StepScheduleProps {
  classes: OnboardingClass[];
  scheduleSkipped: boolean;
  onAdd: (c: Omit<OnboardingClass, "id">) => void;
  onRemove: (id: string) => void;
  onSkip: () => void;
  onNext: () => void;
  onBack: () => void;
}

interface ClassForm {
  courseCode: string;
  courseName: string;
  day: string;
  startTime: string;
  endTime: string;
  venue: string;
  color: string;
}

const emptyForm: ClassForm = {
  courseCode: "",
  courseName: "",
  day: "1",
  startTime: "08:00",
  endTime: "09:00",
  venue: "",
  color: "blue",
};

export function StepSchedule({
  classes,
  scheduleSkipped,
  onAdd,
  onRemove,
  onSkip,
  onNext,
  onBack,
}: StepScheduleProps) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<ClassForm>(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleAdd = () => {
    const result = onboardingClassSchema.safeParse(form);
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

  const sortedClasses = [...classes].sort(
    (a, b) => parseInt(a.day) - parseInt(b.day) || a.startTime.localeCompare(b.startTime),
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <h2 className="text-2xl font-bold text-foreground">Weekly Schedule</h2>
      <p className="mt-1 text-sm text-muted-foreground mb-6">
        Adding your class schedule helps us show your daily timetable and
        recommend the best study times.
      </p>

      <Card className="bg-primary/5 border-primary/10 mb-6">
        <CardContent className="p-4 flex items-start gap-3">
          <Clock className="size-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground">
              Why add your schedule?
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              With your timetable, Campus Brain shows today&apos;s classes,
              detects free study blocks, and prevents scheduling conflicts.
            </p>
          </div>
        </CardContent>
      </Card>

      <AnimatePresence mode="wait">
        {showForm ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border border-border rounded-lg p-4 mb-4 space-y-3"
          >
            <p className="text-sm font-semibold text-foreground">Add Class</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="courseCode" className="block text-xs font-medium text-foreground mb-1">Course Code</label>
                <Input
                  id="courseCode"
                  placeholder="CSC101"
                  value={form.courseCode}
                  onChange={(e) => setForm({ ...form, courseCode: e.target.value })}
                  error={errors.courseCode}
                />
              </div>
              <div>
                <label htmlFor="courseName" className="block text-xs font-medium text-foreground mb-1">Course Name</label>
                <Input
                  id="courseName"
                  placeholder="Intro to CS"
                  value={form.courseName}
                  onChange={(e) => setForm({ ...form, courseName: e.target.value })}
                  error={errors.courseName}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label htmlFor="day" className="block text-xs font-medium text-foreground mb-1">Day</label>
                <Select
                  id="day"
                  items={DAY_OPTIONS}
                  value={form.day}
                  onValueChange={(v) => setForm({ ...form, day: v })}
                />
              </div>
              <div>
                <label htmlFor="startTime" className="block text-xs font-medium text-foreground mb-1">Start</label>
                <Input
                  id="startTime"
                  type="time"
                  value={form.startTime}
                  onChange={(e) => setForm({ ...form, startTime: e.target.value })}
                  error={errors.startTime}
                />
              </div>
              <div>
                <label htmlFor="endTime" className="block text-xs font-medium text-foreground mb-1">End</label>
                <Input
                  id="endTime"
                  type="time"
                  value={form.endTime}
                  onChange={(e) => setForm({ ...form, endTime: e.target.value })}
                  error={errors.endTime}
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="venue" className="block text-xs font-medium text-foreground mb-1">Venue (optional)</label>
                <Input
                  id="venue"
                  placeholder="Room 201"
                  value={form.venue}
                  onChange={(e) => setForm({ ...form, venue: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground mb-1">Color</label>
                <div className="flex gap-1.5 mt-1">
                  {COURSE_COLORS.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => setForm({ ...form, color: c.value })}
                      className={`size-6 rounded-full transition-all ${c.bg} ${
                        form.color === c.value ? "ring-2 ring-offset-2 ring-foreground scale-110" : ""
                      }`}
                      aria-label={c.label}
                    />
                  ))}
                </div>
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
            <Plus className="size-4" /> Add a class
          </Button>
        )}
      </AnimatePresence>

      {sortedClasses.length > 0 && (
        <div className="space-y-2 mb-4">
          {sortedClasses.map((c) => {
            const dayLabel = DAY_OPTIONS.find((d) => d.value === c.day)?.label ?? c.day;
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
                    {dayLabel} · {c.startTime}–{c.endTime}
                    {c.venue ? ` · ${c.venue}` : ""}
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

      {scheduleSkipped && (
        <p className="text-sm text-muted-foreground mb-4">
          You skipped adding a schedule. You can always add classes later.
        </p>
      )}

      <div className="mt-8 flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          Back
        </Button>
        <div className="flex gap-2">
          <Button variant="ghost" onClick={onSkip}>
            <SkipForward className="size-4" /> Skip
          </Button>
          <Button onClick={onNext}>
            {classes.length > 0
              ? `Continue (${classes.length} class${classes.length > 1 ? "es" : ""})`
              : "Continue"}
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
