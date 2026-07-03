"use client";

import { useNotificationEngine } from "@/features/notification-engine/hooks/use-notification-engine";

export function NotificationInit() {
  useNotificationEngine();
  return null;
}
