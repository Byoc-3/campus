import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical";
  label?: string;
}

const Divider = forwardRef<HTMLDivElement, DividerProps>(
  ({ className, orientation = "horizontal", label, ...props }, ref) => {
    if (orientation === "vertical") {
      return (
        <div
          ref={ref}
          className={cn(
            "mx-2 h-full min-h-[1em] w-px bg-border",
            className,
          )}
          role="separator"
          aria-orientation="vertical"
          {...props}
        />
      );
    }

    if (label) {
      return (
        <div
          ref={ref}
          className={cn("flex items-center gap-3", className)}
          role="separator"
          aria-orientation="horizontal"
          {...props}
        >
          <div className="flex-1 border-t border-border" />
          <span className="text-xs text-muted-foreground">{label}</span>
          <div className="flex-1 border-t border-border" />
        </div>
      );
    }

    return (
      <div
        ref={ref}
        className={cn("my-2 h-px w-full bg-border", className)}
        role="separator"
        aria-orientation="horizontal"
        {...props}
      />
    );
  },
);
Divider.displayName = "Divider";

export { Divider };
export type { DividerProps };
