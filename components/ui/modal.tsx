"use client";

import { forwardRef, type ReactNode } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./button";

interface ModalProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title?: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  showClose?: boolean;
}

const sizeMap = {
  sm: "sm:max-w-sm",
  md: "sm:max-w-md",
  lg: "sm:max-w-lg",
  xl: "sm:max-w-xl",
  full: "sm:max-w-[calc(100%-2rem)] sm:max-h-[calc(100%-2rem)]",
};

const Modal = forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      open,
      onOpenChange,
      title,
      description,
      children,
      footer,
      size = "md",
      showClose = true,
    },
    ref,
  ) => {
    return (
      <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay
            className={cn(
              "fixed inset-0 z-50 bg-black/40 backdrop-blur-sm",
              "data-[state=open]:animate-fade-in",
              "data-[state=closed]:animate-fade-in",
            )}
          />
          <DialogPrimitive.Content
            ref={ref}
            className={cn(
              "fixed left-1/2 top-1/2 z-50 w-full -translate-x-1/2 -translate-y-1/2",
              "rounded-xl border bg-card p-5 shadow-lg",
              "data-[state=open]:animate-scale-in",
              "data-[state=closed]:animate-scale-in",
              sizeMap[size],
              "max-h-[85vh] overflow-y-auto",
            )}
          >
            {showClose && (
              <DialogPrimitive.Close asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-3 top-3 h-7 w-7"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </Button>
              </DialogPrimitive.Close>
            )}

            {title && (
              <DialogPrimitive.Title className="text-base font-semibold leading-none tracking-tight">
                {title}
              </DialogPrimitive.Title>
            )}

            {description && (
              <DialogPrimitive.Description className="mt-2 text-sm text-muted-foreground">
                {description}
              </DialogPrimitive.Description>
            )}

            <div className={cn(title || description ? "mt-4" : "")}>
              {children}
            </div>

            {footer && (
              <div className="mt-5 flex items-center justify-end gap-2 border-t pt-4">
                {footer}
              </div>
            )}
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
    );
  },
);
Modal.displayName = "Modal";

export { Modal };
export type { ModalProps };
