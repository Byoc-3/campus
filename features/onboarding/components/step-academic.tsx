"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { LEVEL_OPTIONS, SEMESTER_OPTIONS } from "@/features/onboarding/types";
import { academicInfoSchema } from "@/features/onboarding/validation";
import { getCurrentSession } from "@/features/onboarding/utils";
import type { AcademicInfo } from "@/features/onboarding/types";

interface StepAcademicProps {
  data: AcademicInfo;
  onSave: (info: Partial<AcademicInfo>) => void;
  onNext: () => void;
  onBack: () => void;
}

export function StepAcademic({ data, onSave, onNext, onBack }: StepAcademicProps) {
  const [form, setForm] = useState(data);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: keyof AcademicInfo, value: string) => {
    const next = { ...form, [field]: value };
    setForm(next);
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = () => {
    const result = academicInfoSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as string;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    onSave(result.data);
    onNext();
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <h2 className="text-2xl font-bold text-foreground">Academic Information</h2>
      <p className="mt-1 text-sm text-muted-foreground mb-6">
        Tell us about your university and current academic standing.
      </p>

      <div className="space-y-4">
        <div>
          <label htmlFor="university" className="block text-sm font-medium text-foreground mb-1.5">
            University
          </label>
          <Input
            id="university"
            placeholder="e.g. University of Lagos"
            value={form.university}
            onChange={(e) => handleChange("university", e.target.value)}
            error={errors.university}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="faculty" className="block text-sm font-medium text-foreground mb-1.5">
              Faculty
            </label>
            <Input
              id="faculty"
              placeholder="e.g. Engineering"
              value={form.faculty}
              onChange={(e) => handleChange("faculty", e.target.value)}
              error={errors.faculty}
            />
          </div>
          <div>
            <label htmlFor="department" className="block text-sm font-medium text-foreground mb-1.5">
              Department
            </label>
            <Input
              id="department"
              placeholder="e.g. Computer Science"
              value={form.department}
              onChange={(e) => handleChange("department", e.target.value)}
              error={errors.department}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="level" className="block text-sm font-medium text-foreground mb-1.5">
              Level
            </label>
            <Select
              id="level"
              placeholder="Select your level"
              items={LEVEL_OPTIONS}
              value={form.level || undefined}
              onValueChange={(v) => handleChange("level", v)}
              error={errors.level}
            />
          </div>
          <div>
            <label htmlFor="semester" className="block text-sm font-medium text-foreground mb-1.5">
              Current Semester
            </label>
            <Select
              id="semester"
              placeholder="Select semester"
              items={SEMESTER_OPTIONS}
              value={form.semester || undefined}
              onValueChange={(v) => handleChange("semester", v)}
              error={errors.semester}
            />
          </div>
        </div>

        <div>
          <label htmlFor="academicSession" className="block text-sm font-medium text-foreground mb-1.5">
            Academic Session
          </label>
          <Input
            id="academicSession"
            placeholder="e.g. 2024/2025"
            value={form.academicSession}
            onChange={(e) => handleChange("academicSession", e.target.value)}
            error={errors.academicSession}
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Current session is{" "}
            <span className="font-medium">{getCurrentSession()}</span>
          </p>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          Back
        </Button>
        <Button onClick={handleSubmit}>
          Continue
        </Button>
      </div>
    </motion.div>
  );
}
