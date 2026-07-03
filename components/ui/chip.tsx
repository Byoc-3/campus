"use client";

import { type HTMLAttributes, forwardRef } from "react";
import { X } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const chipVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        primary: "bg-primary/10 text-primary",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "border border-border text-foreground",
        success: "bg-success/10 text-success",
        warning: "bg-warning/10 text-warning",
        error: "bg-error/10 text-error",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

interface ChipProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof chipVariants> {
  onRemove?: () => void;
}

const Chip = forwardRef<HTMLDivElement, ChipProps>(
  ({ className, variant, onRemove, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          chipVariants({ variant }),
          onRemove && "pr-1.5",
          className,
        )}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            (e.target as HTMLElement).click();
          }
        }}
        {...props}
      >
        {children}
        {onRemove && (
          <button
            type="button"
            className="ml-0.5 cursor-pointer rounded-full p-0.5 hover:bg-foreground/10 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            aria-label="Remove"
          >
            <X className="h-3 w-3" />
          </button>
        )}
      </div>
    );
  },
);
Chip.displayName = "Chip";

export { Chip, chipVariants };
export type { ChipProps };
