import type { VariantProps } from "class-variance-authority";
import type { buttonVariants } from "@/components/ui/button";
import type { badgeVariants } from "@/components/ui/badge";

export type ButtonVariant = VariantProps<typeof buttonVariants>["variant"];
export type ButtonSize = VariantProps<typeof buttonVariants>["size"];

export type BadgeVariant = VariantProps<typeof badgeVariants>["variant"];
export type BadgeSize = VariantProps<typeof badgeVariants>["size"];

export type ComponentSize = "sm" | "md" | "lg";

export type AlertVariant = "info" | "success" | "warning" | "error";

export type AvatarSize = "sm" | "md" | "lg" | "xl";

export type ModalSize = "sm" | "md" | "lg" | "xl" | "full";

export type Orientation = "horizontal" | "vertical";
