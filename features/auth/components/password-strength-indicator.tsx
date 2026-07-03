"use client";

import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";
import { evaluatePasswordStrength, PASSWORD_REQUIREMENTS } from "../utils/password-strength";

interface PasswordStrengthIndicatorProps {
  password: string;
}

export function PasswordStrengthIndicator({ password }: PasswordStrengthIndicatorProps) {
  if (!password) return null;

  const { strength, score, label, color } = evaluatePasswordStrength(password);

  return (
    <div className="mt-2 space-y-3">
      <div className="flex items-center gap-2">
        <div className="flex flex-1 gap-1">
          {[1, 2, 3, 4, 5].map((bar) => (
            <div
              key={bar}
              className={cn(
                "h-1 flex-1 rounded-full transition-colors duration-300",
                bar <= score ? color : "bg-border",
              )}
            />
          ))}
        </div>
        <span
          className={cn(
            "text-xs font-medium",
            strength === "weak" && "text-error",
            (strength === "fair") && "text-warning",
            (strength === "strong" || strength === "very-strong") && "text-success",
          )}
        >
          {label}
        </span>
      </div>

      <ul className="space-y-1">
        {PASSWORD_REQUIREMENTS.map((req) => {
          const met = req.test(password);
          return (
            <li key={req.label} className="flex items-center gap-2 text-xs">
              {met ? (
                <Check className="size-3 text-success" />
              ) : (
                <X className="size-3 text-muted-foreground" />
              )}
              <span className={cn(met ? "text-foreground" : "text-muted-foreground")}>
                {req.label}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
