"use client";

import { forwardRef, type ReactNode, type ElementRef } from "react";
import * as ToastPrimitive from "@radix-ui/react-toast";
import { X } from "lucide-react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const toastVariants = cva(
  "group pointer-events-auto relative flex w-full items-center justify-between gap-3 rounded-lg border p-4 shadow-lg transition-all",
  {
    variants: {
      variant: {
        info: "bg-background border-border text-foreground",
        success: "bg-success/5 border-success/20 text-success",
        warning: "bg-warning/5 border-warning/20 text-warning",
        error: "bg-error/5 border-error/20 text-error",
      },
    },
    defaultVariants: {
      variant: "info",
    },
  },
);

interface ToastProps
  extends VariantProps<typeof toastVariants> {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  description?: string;
  action?: ReactNode;
  duration?: number;
}

const Toast = forwardRef<ElementRef<typeof ToastPrimitive.Root>, ToastProps>(
  (
    {
      open,
      onOpenChange,
      variant,
      title,
      description,
      action,
      duration = 5000,
    },
    ref,
  ) => {
    return (
      <ToastPrimitive.Provider duration={duration}>
        <ToastPrimitive.Root
          ref={ref}
          open={open}
          onOpenChange={onOpenChange}
          className={cn(
            toastVariants({ variant }),
            "data-[state=open]:animate-slide-up",
            "data-[state=closed]:animate-fade-in",
            "data-[swipe=end]:animate-fade-in",
          )}
        >
          <div className="flex-1 space-y-1">
            {title && (
              <ToastPrimitive.Title className="text-sm font-semibold">
                {title}
              </ToastPrimitive.Title>
            )}
            {description && (
              <ToastPrimitive.Description className="text-sm opacity-90">
                {description}
              </ToastPrimitive.Description>
            )}
          </div>
          {action}
          <ToastPrimitive.Close
            aria-label="Close"
            className="shrink-0 rounded-md p-1 opacity-50 transition-opacity hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </ToastPrimitive.Close>
        </ToastPrimitive.Root>
        <ToastPrimitive.Viewport className="fixed bottom-0 right-0 z-[100] flex max-h-screen w-full flex-col-reverse gap-2 p-4 sm:max-w-[420px]" />
      </ToastPrimitive.Provider>
    );
  },
);
Toast.displayName = "Toast";

export { Toast };
export type { ToastProps };
