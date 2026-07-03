"use client";

import { useState, useEffect, memo } from "react";
import { cn } from "@/lib/utils";
import { computeCountdown } from "../utils/helpers";

interface ExamLiveCountdownProps {
  date: string;
  startTime: string;
}

export const ExamLiveCountdown = memo(function ExamLiveCountdown({
  date,
  startTime,
}: ExamLiveCountdownProps) {
  const [countdown, setCountdown] = useState(() => computeCountdown(date, startTime));

  useEffect(() => {
    setCountdown(computeCountdown(date, startTime));
    const id = setInterval(() => {
      setCountdown(computeCountdown(date, startTime));
    }, 60000);
    return () => clearInterval(id);
  }, [date, startTime]);

  const critical = countdown.days <= 3;
  const urgent = countdown.days <= 7 && !critical;

  return (
    <div className="flex flex-col items-center gap-0.5">
      <div
        className={cn(
          "flex size-14 flex-col items-center justify-center rounded-lg text-xs leading-tight font-bold",
          critical
            ? "bg-error/10 text-error"
            : urgent
              ? "bg-warning/10 text-warning"
              : "bg-primary/10 text-primary",
        )}
        role="timer"
        aria-label={`${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes remaining`}
      >
        <span className="text-sm">{countdown.days}</span>
        <span className="text-[9px] font-normal opacity-80">days</span>
      </div>
      <span className="text-[9px] text-muted-foreground tabular-nums">
        {countdown.hours}h {countdown.minutes}m
      </span>
    </div>
  );
});
