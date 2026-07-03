"use client";

import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
  labels: string[];
}

export function StepIndicator({ currentStep, totalSteps, labels }: StepIndicatorProps) {
  return (
    <nav aria-label="Onboarding progress" className="w-full max-w-md mx-auto mb-8">
      <div className="flex items-center justify-between">
        {Array.from({ length: totalSteps }, (_, i) => i + 1).map((step) => (
          <div key={step} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "flex size-8 items-center justify-center rounded-full text-xs font-semibold transition-all duration-300",
                  step === currentStep
                    ? "bg-primary text-primary-foreground ring-4 ring-primary/20 scale-110"
                    : step < currentStep
                      ? "bg-primary/20 text-primary"
                      : "bg-muted text-muted-foreground",
                )}
                aria-current={step === currentStep ? "step" : undefined}
              >
                {step < currentStep ? (
                  <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                ) : (
                  step
                )}
              </div>
              <span
                className={cn(
                  "mt-1.5 text-[10px] font-medium hidden sm:block transition-colors",
                  step === currentStep
                    ? "text-foreground"
                    : step < currentStep
                      ? "text-primary"
                      : "text-muted-foreground",
                )}
              >
                {labels[step - 1]}
              </span>
            </div>
            {step < totalSteps && (
              <div
                className={cn(
                  "h-0.5 w-8 sm:w-16 mx-2 rounded-full transition-colors duration-300",
                  step < currentStep ? "bg-primary/40" : "bg-muted",
                )}
              />
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}
