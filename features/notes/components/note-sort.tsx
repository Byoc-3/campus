"use client";

import { motion } from "framer-motion";
import { ArrowUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SortType } from "../types";

interface NoteSortProps {
  sort: SortType;
  onSortChange: (sort: SortType) => void;
}

const sortOptions: { key: SortType; label: string }[] = [
  { key: "updated", label: "Last Updated" },
  { key: "created", label: "Created" },
  { key: "title", label: "Title" },
];

export function NoteSort({ sort, onSortChange }: NoteSortProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, delay: 0.1 }}
      className="flex items-center justify-end"
    >
      <div className="relative">
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value as SortType)}
          className={cn(
            "h-8 appearance-none rounded-lg border border-input bg-transparent px-8 pl-3 pr-8 text-xs font-medium shadow-xs",
            "text-foreground",
            "hover:border-foreground/20",
            "focus-ring focus:border-ring",
            "transition-all duration-150",
          )}
          aria-label="Sort notes"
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
