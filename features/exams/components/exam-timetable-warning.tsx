"use client";

import { motion } from "framer-motion";
import { AlertTriangle, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface MissingCourse {
  courseCode: string;
  courseName: string;
}

interface ExamTimetableWarningProps {
  missingCourses: MissingCourse[];
}

export function ExamTimetableWarning({ missingCourses }: ExamTimetableWarningProps) {
  const router = useRouter();

  if (missingCourses.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="rounded-xl border border-warning/20 bg-warning/5 p-4"
    >
      <div className="flex items-start gap-3">
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-warning/10 text-warning">
          <AlertTriangle className="size-4" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-foreground">
            {missingCourses.length} exam{missingCourses.length > 1 ? "s" : ""} missing from timetable
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            The following courses have exams scheduled but are not in your timetable:
          </p>
          <ul className="mt-2 space-y-1">
            {missingCourses.map((mc) => (
              <li key={mc.courseCode} className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="size-1.5 rounded-full bg-warning" />
                {mc.courseCode} — {mc.courseName}
              </li>
            ))}
          </ul>
          <Button
            variant="outline"
            size="sm"
            className="mt-3"
            onClick={() => router.push("/timetable")}
          >
            <BookOpen className="size-3.5 mr-1.5" />
            Add to Timetable
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
