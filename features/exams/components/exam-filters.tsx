"use client";

import { useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpDown, ListFilter } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SortType, FilterType } from "../types";

interface ExamFiltersProps {
  sort: SortType;
  onSortChange: (sort: SortType) => void;
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  semesters: string[];
  semesterFilter: string;
  onSemesterFilterChange: (semester: string) => void;
}

const sortOptions: { key: SortType; label: string }[] = [
  { key: "date", label: "Date" },
  { key: "course", label: "Course" },
  { key: "creditUnits", label: "Credit Units" },
  { key: "nearest", label: "Nearest" },
];

const filterOptions: { key: FilterType; label: string }[] = [
  { key: "all", label: "All" },
  { key: "upcoming", label: "Upcoming" },
  { key: "completed", label: "Completed" },
  { key: "thisWeek", label: "This Week" },
  { key: "thisMonth", label: "This Month" },
  { key: "semester", label: "Semester" },
];

export function ExamFilters({
  sort,
  onSortChange,
  filter,
  onFilterChange,
  semesters,
  semesterFilter,
  onSemesterFilterChange,
}: ExamFiltersProps) {
  const filterRef = useRef<HTMLSelectElement>(null);

  const handleFilterChange = useCallback(
    (value: string) => {
      onFilterChange(value as FilterType);
      if (value !== "semester") {
        onSemesterFilterChange("");
      }
    },
    [onFilterChange, onSemesterFilterChange],
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: 0.1 }}
      className="flex flex-wrap items-center gap-2"
    >
      <div className="relative flex-1 sm:flex-none">
        <select
          ref={filterRef}
          value={filter}
          onChange={(e) => handleFilterChange(e.target.value)}
          className={cn(
            "h-8 w-full sm:w-auto appearance-none rounded-lg border border-input bg-transparent px-8 pl-3 pr-8 text-xs font-medium shadow-xs",
            "text-foreground",
            "hover:border-foreground/20",
            "focus-ring focus:border-ring",
            "transition-all duration-150",
          )}
          aria-label="Filter exams"
        >
          {filterOptions.map((opt) => (
            <option key={opt.key} value={opt.key}>
              {opt.label}
            </option>
          ))}
        </select>
        <ListFilter className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
      </div>

      {filter === "semester" && semesters.length > 0 && (
        <div className="relative flex-1 sm:flex-none">
          <select
            value={semesterFilter}
            onChange={(e) => onSemesterFilterChange(e.target.value)}
            className={cn(
              "h-8 w-full sm:w-auto appearance-none rounded-lg border border-input bg-transparent px-8 pl-3 pr-8 text-xs font-medium shadow-xs",
              "text-foreground",
              "hover:border-foreground/20",
              "focus-ring focus:border-ring",
              "transition-all duration-150",
            )}
            aria-label="Select semester"
          >
            <option value="">Select semester</option>
            {semesters.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <ListFilter className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
        </div>
      )}

      <div className="relative flex-1 sm:flex-none">
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortType)}
          className={cn(
            "h-8 w-full sm:w-auto appearance-none rounded-lg border border-input bg-transparent px-8 pl-3 pr-8 text-xs font-medium shadow-xs",
            "text-foreground",
            "hover:border-foreground/20",
            "focus-ring focus:border-ring",
            "transition-all duration-150",
          )}
          aria-label="Sort exams"
        >
          {sortOptions.map((opt) => (
            <option key={opt.key} value={opt.key}>
              {opt.label}
            </option>
          ))}
        </select>
        <ArrowUpDown className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
      </div>
    </motion.div>
  );
}
