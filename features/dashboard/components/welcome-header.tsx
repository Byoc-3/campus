"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { StudentInfo } from "../types";

interface WelcomeHeaderProps {
  student: StudentInfo;
  className?: string;
}

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";
  return "Good Evening";
}

function formatDate(): string {
  return new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function WelcomeHeader({ student, className }: WelcomeHeaderProps) {
  const greeting = getGreeting();
  const date = formatDate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn(className)}
    >
      <h1 className="text-display text-foreground">
        {greeting}, {student.name} <span role="img" aria-label="wave">👋</span>
      </h1>
      <p className="mt-1.5 text-sm text-muted-foreground">{date}</p>
      <p className="mt-0.5 text-base text-muted-foreground">
        Let&apos;s make today productive.
      </p>
    </motion.div>
  );
}
