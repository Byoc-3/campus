"use client";

import { motion } from "framer-motion";
import { TrendingUp, BookOpen, Layers, Award } from "lucide-react";
import { cn } from "@/lib/utils";
import { getCgpaColor, getCgpaLabel, getProgressWidth } from "../utils/helpers";

interface CgpaOverviewProps {
  cgpa: number;
  semesterCount: number;
  totalCourses: number;
  totalCredits: number;
}

export function CgpaOverview({ cgpa, semesterCount, totalCourses, totalCredits }: CgpaOverviewProps) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-xs">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:gap-6">
        <div className="flex flex-col items-center">
          <div
            className={cn(
              "flex size-20 items-center justify-center rounded-2xl text-3xl font-bold tracking-tight",
              "bg-primary/5",
              getCgpaColor(cgpa),
            )}
          >
            {cgpa.toFixed(2)}
          </div>
          <p className={cn("mt-1.5 text-xs font-medium", getCgpaColor(cgpa))}>
            {getCgpaLabel(cgpa)}
          </p>
        </div>

        <div className="flex-1 w-full space-y-3">
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Overall Progress</span>
              <span>{cgpa.toFixed(2)} / 5.00</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: getProgressWidth(cgpa) }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={cn(
                  "h-full rounded-full transition-all",
                  cgpa >= 4.5 ? "bg-emerald-500" : cgpa >= 3.5 ? "bg-blue-500" : cgpa >= 2.5 ? "bg-amber-500" : "bg-error",
                )}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg bg-muted/50 p-2.5 text-center">
              <Layers className="mx-auto size-4 text-muted-foreground" />
              <p className="mt-1 text-sm font-semibold text-foreground">{semesterCount}</p>
              <p className="text-[10px] text-muted-foreground">Semesters</p>
            </div>
            <div className="rounded-lg bg-muted/50 p-2.5 text-center">
              <BookOpen className="mx-auto size-4 text-muted-foreground" />
              <p className="mt-1 text-sm font-semibold text-foreground">{totalCourses}</p>
              <p className="text-[10px] text-muted-foreground">Courses</p>
            </div>
            <div className="rounded-lg bg-muted/50 p-2.5 text-center">
              <Award className="mx-auto size-4 text-muted-foreground" />
              <p className="mt-1 text-sm font-semibold text-foreground">{totalCredits}</p>
              <p className="text-[10px] text-muted-foreground">Credits</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
