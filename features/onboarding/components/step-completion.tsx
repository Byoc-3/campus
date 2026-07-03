"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Sparkles, BookOpen, Calendar, Target } from "lucide-react";
import { GOAL_LABELS, STEP_LABELS } from "@/features/onboarding/types";
import { DAY_OPTIONS } from "@/features/onboarding/types";
import type { AcademicInfo, OnboardingClass, OnboardingCourse } from "@/features/onboarding/types";

interface StepCompletionProps {
  academicInfo: AcademicInfo;
  classes: OnboardingClass[];
  courses: OnboardingCourse[];
  goals: string[];
  onFinish: () => void;
}

export function StepCompletion({
  academicInfo,
  classes,
  courses,
  goals,
  onFinish,
}: StepCompletionProps) {
  const hasInfo = academicInfo.university || academicInfo.faculty || academicInfo.department;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center text-center py-4"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="flex size-20 items-center justify-center rounded-2xl bg-success/10 mb-6"
      >
        <CheckCircle className="size-10 text-success" />
      </motion.div>

      <h1 className="text-3xl font-bold text-foreground tracking-tight">
        You&apos;re all set!
      </h1>
      <p className="mt-2 text-muted-foreground max-w-md">
        Your Campus Brain is personalized and ready. Here&apos;s a quick summary
        of what you&apos;ve set up.
      </p>

      <div className="w-full max-w-lg space-y-3 mt-8 text-left">
        {hasInfo && (
          <Card>
            <CardContent className="p-4 flex items-start gap-3">
              <Sparkles className="size-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">Academic Profile</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {[academicInfo.university, academicInfo.faculty, academicInfo.department]
                    .filter(Boolean)
                    .join(" · ")}
                  {academicInfo.level && ` · ${academicInfo.level} Level`}
                  {academicInfo.semester && ` · ${academicInfo.semester} Semester`}
                  {academicInfo.academicSession && ` · ${academicInfo.academicSession}`}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {classes.length > 0 && (
          <Card>
            <CardContent className="p-4 flex items-start gap-3">
              <Calendar className="size-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">Weekly Schedule</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {classes.length} class{classes.length > 1 ? "es" : ""} added
                </p>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {Array.from(new Set(classes.map((c) => c.day))).map((day) => {
                    const label = DAY_OPTIONS.find((d) => d.value === day)?.label;
                    return label ? (
                      <span
                        key={day}
                        className="inline-flex items-center rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
                      >
                        {label}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {courses.length > 0 && (
          <Card>
            <CardContent className="p-4 flex items-start gap-3">
              <BookOpen className="size-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">Current Courses</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {courses.map((c) => c.courseCode).join(", ")}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {goals.length > 0 && (
          <Card>
            <CardContent className="p-4 flex items-start gap-3">
              <Target className="size-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">Your Goals</p>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {goals.map((g) => (
                    <span
                      key={g}
                      className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
                    >
                      {GOAL_LABELS[g as keyof typeof GOAL_LABELS] || g}
                    </span>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <Button size="xl" className="mt-8 px-10" onClick={onFinish}>
        Enter Campus Brain
      </Button>
    </motion.div>
  );
}
