import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface MainContentProps extends HTMLAttributes<HTMLDivElement> {
  maxWidth?: "sm" | "md" | "lg" | "xl" | "full";
}

const maxWidthClasses = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-7xl",
  xl: "max-w-[90rem]",
  full: "max-w-full",
};

const MainContent = forwardRef<HTMLDivElement, MainContentProps>(
  ({ className, maxWidth = "lg", children, ...props }, ref) => {
    return (
      <main
        ref={ref}
        className={cn(
          "flex-1 px-4 py-6 sm:px-6 lg:px-8 pb-24 lg:pb-8",
          maxWidthClasses[maxWidth],
          "mx-auto w-full",
          className,
        )}
        {...props}
      >
        {children}
      </main>
    );
  },
);
MainContent.displayName = "MainContent";

export { MainContent };
export type { MainContentProps };
