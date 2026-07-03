"use client";

import { motion } from "framer-motion";
import { Plus, Edit3, Trash2, Pencil } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { SemesterEntry, CgpaCourse } from "../types";
import { getGradeColor, getCgpaColor } from "../utils/helpers";

interface CgpaSemesterCardProps {
  semester: SemesterEntry;
  index: number;
  onEditSemester: (semester: SemesterEntry) => void;
  onDeleteSemester: (id: string) => void;
  onAddCourse: (semesterId: string) => void;
  onEditCourse: (semesterId: string, course: CgpaCourse) => void;
  onDeleteCourse: (semesterId: string, courseId: string) => void;
}

export function CgpaSemesterCard({
  semester,
  index,
  onEditSemester,
  onDeleteSemester,
  onAddCourse,
  onEditCourse,
  onDeleteCourse,
}: CgpaSemesterCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.06 }}
      className="rounded-xl border bg-card shadow-xs"
    >
      <div className="flex items-center justify-between border-b border-border p-4">
        <div className="flex items-center gap-3">
          <h3 className="text-sm font-medium text-foreground">{semester.name}</h3>
          <Badge variant="neutral" size="sm" className={getCgpaColor(semester.gpa)}>
            GPA: {semester.gpa.toFixed(2)}
          </Badge>
          <span className="text-xs text-muted-foreground">
            {semester.totalCredits} {semester.totalCredits === 1 ? "credit" : "credits"}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => onEditSemester(semester)}
            aria-label={`Edit ${semester.name}`}
          >
            <Pencil className="size-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-error"
            onClick={() => onDeleteSemester(semester.id)}
            aria-label={`Delete ${semester.name}`}
          >
            <Trash2 className="size-3.5" />
          </Button>
        </div>
      </div>

      <div className="p-4 space-y-2">
        {semester.courses.map((course) => (
          <div
            key={course.id}
            className="group flex items-center gap-3 rounded-lg border border-border p-3 transition-all duration-150 hover:border-foreground/10 hover:shadow-sm"
          >
            <Badge variant="neutral" size="sm" className={cn("min-w-[3rem] justify-center", getGradeColor(course.grade))}>
              {course.grade}
            </Badge>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-foreground truncate">
                {course.courseCode}
              </p>
              <p className="text-xs text-muted-foreground truncate">
                {course.courseName} · {course.creditUnits} {course.creditUnits === 1 ? "credit" : "credits"}
              </p>
            </div>
            <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={() => onEditCourse(semester.id, course)}
                aria-label={`Edit ${course.courseCode}`}
              >
                <Edit3 className="size-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-muted-foreground hover:text-error"
                onClick={() => onDeleteCourse(semester.id, course.id)}
                aria-label={`Delete ${course.courseCode}`}
              >
                <Trash2 className="size-3.5" />
              </Button>
            </div>
          </div>
        ))}

        <Button
          variant="outline"
          size="sm"
          className="w-full mt-1"
          onClick={() => onAddCourse(semester.id)}
        >
          <Plus className="size-3.5 mr-1" />
          Add Course
        </Button>
      </div>
    </motion.div>
  );
}
