"use client";

import { forwardRef, type ReactNode } from "react";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import { cn } from "@/lib/utils";
import { Button } from "./button";

interface DialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  description?: string;
  children?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "default" | "destructive";
  onConfirm?: () => void;
  onCancel?: () => void;
  loading?: boolean;
}

const Dialog = forwardRef<HTMLDivElement, DialogProps>(
  (
    {
      open,
      onOpenChange,
      title,
      description,
      children,
      confirmLabel = "Confirm",
      cancelLabel = "Cancel",
      variant = "default",
      onConfirm,
      onCancel,
      loading = false,
    },
    ref,
  ) => {
    return (
      <AlertDialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
        <AlertDialogPrimitive.Portal>
          <AlertDialogPrimitive.Overlay
            className={cn(
              "fixed inset-0 z-50 bg-black/40 backdrop-blur-sm",
              "data-[state=open]:animate-fade-in",
              "data-[state=closed]:animate-fade-in",
            )}
          />
          <AlertDialogPrimitive.Content
            ref={ref}
            className={cn(
              "fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2",
              "rounded-xl border bg-card p-5 shadow-lg",
              "data-[state=open]:animate-scale-in",
              "data-[state=closed]:animate-scale-in",
            )}
          >
            <AlertDialogPrimitive.Title className="text-base font-semibold leading-none tracking-tight">
              {title}
            </AlertDialogPrimitive.Title>

            {description && (
              <AlertDialogPrimitive.Description className="mt-2 text-sm text-muted-foreground">
                {description}
              </AlertDialogPrimitive.Description>
            )}

            {children && <div className="mt-4">{children}</div>}

            <div className="mt-5 flex items-center justify-end gap-2">
              <AlertDialogPrimitive.Cancel asChild>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onCancel}
                  disabled={loading}
                >
                  {cancelLabel}
                </Button>
              </AlertDialogPrimitive.Cancel>
              <AlertDialogPrimitive.Action asChild>
                <Button
                  variant={variant === "destructive" ? "destructive" : "primary"}
                  size="sm"
                  onClick={onConfirm}
                  loading={loading}
                >
                  {confirmLabel}
                </Button>
              </AlertDialogPrimitive.Action>
            </div>
          </AlertDialogPrimitive.Content>
        </AlertDialogPrimitive.Portal>
      </AlertDialogPrimitive.Root>
    );
  },
);
Dialog.displayName = "Dialog";

export { Dialog };
export type { DialogProps };
