import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, GraduationCap, User, BookOpen, Edit3, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExamLiveCountdown } from "./exam-live-countdown";
import type { ExamEntry, ExamStatus } from "../types";
import {
  formatExamDate,
  formatExamTime,
  getColorClasses,
  getStatusColor,
} from "../utils/helpers";

interface ExamCardProps {
  exam: ExamEntry;
  onEdit: (exam: ExamEntry) => void;
  onDelete: (id: string) => void;
  index: number;
}

const statusLabel: Record<ExamStatus, string> = {
  upcoming: "Upcoming",
  ongoing: "Ongoing",
  completed: "Completed",
};

function getExamStatusWithTime(date: string, startTime: string, endTime: string, now: number): ExamStatus {
  const start = new Date(`${date}T${startTime}:00`).getTime();
  const end = new Date(`${date}T${endTime}:00`).getTime();
  if (now < start) return "upcoming";
  if (now > end) return "completed";
  return "ongoing";
}

export function ExamCard({ exam, onEdit, onDelete, index }: ExamCardProps) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(id);
  }, []);

  const status = getExamStatusWithTime(exam.date, exam.startTime, exam.endTime, now);
  const color = getColorClasses(exam.color);
  const examStart = new Date(`${exam.date}T${exam.startTime}:00`).getTime();
  const diff = examStart - now;
  const urgent = status === "upcoming" && diff < 7 * 24 * 60 * 60 * 1000;
  const critical = status === "upcoming" && diff < 3 * 24 * 60 * 60 * 1000;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: index * 0.04 }}
      className={cn(
        "group relative rounded-xl border bg-card p-4 shadow-xs transition-all duration-150 hover:shadow-md",
        critical
          ? "border-red-500/30"
          : urgent
            ? "border-amber-500/20"
            : "border-border hover:border-foreground/10",
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-lg text-xs font-bold", color)}>
          {exam.creditUnits}cu
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="text-sm font-medium text-foreground">
              {exam.courseCode} — {exam.courseName}
            </h3>
            <Badge variant="neutral" size="sm" className={getStatusColor(status)}>
              {statusLabel[status]}
            </Badge>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Calendar className="size-3" />
              {formatExamDate(exam.date)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="size-3" />
              {formatExamTime(exam.startTime)} – {formatExamTime(exam.endTime)}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="size-3" />
              {exam.venue}
            </span>
            <span className="flex items-center gap-1">
              <GraduationCap className="size-3" />
              {exam.semester}
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="size-3" />
              {exam.creditUnits} {exam.creditUnits === 1 ? "credit" : "credits"}
            </span>
            <span className="flex items-center gap-1">
              <User className="size-3" />
              {exam.instructor}
            </span>
          </div>

          {exam.notes && (
            <p className="mt-2 text-xs text-muted-foreground line-clamp-2">
              {exam.notes}
            </p>
          )}
        </div>

        <div className="flex shrink-0 flex-col items-center gap-1">
          {status === "upcoming" ? (
            <ExamLiveCountdown date={exam.date} startTime={exam.startTime} />
          ) : (
            <div className={cn(
              "flex size-12 items-center justify-center rounded-lg text-sm font-bold",
              getStatusColor(status),
            )}>
              {status === "completed" ? "✓" : "Live"}
            </div>
          )}
        </div>
      </div>

      <div className="absolute right-2 bottom-2 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7"
          onClick={() => onEdit(exam)}
          aria-label={`Edit ${exam.courseCode}`}
        >
          <Edit3 className="size-3.5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-muted-foreground hover:text-error"
          onClick={() => onDelete(exam.id)}
          aria-label={`Delete ${exam.courseCode}`}
        >
          <Trash2 className="size-3.5" />
        </Button>
      </div>
    </motion.div>
  );
}
