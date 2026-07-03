"use client";

import { forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface FloatingActionButtonProps
  extends HTMLMotionProps<"button"> {
  icon?: React.ReactNode;
  label?: string;
}

const FloatingActionButton = forwardRef<
  HTMLButtonElement,
  FloatingActionButtonProps
>(({ className, icon, label, children, ...props }, ref) => {
  return (
    <motion.button
      ref={ref}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg",
        "hover:bg-primary/90 active:bg-primary/80",
        "focus-ring",
        "transition-shadow duration-150 hover:shadow-xl",
        className,
      )}
      aria-label={label}
      {...props}
    >
      {icon || children}
    </motion.button>
  );
});
FloatingActionButton.displayName = "FloatingActionButton";

export { FloatingActionButton };
export type { FloatingActionButtonProps };
