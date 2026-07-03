"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Bell, Calendar as CalendarIcon, Camera, Info } from "lucide-react";

interface StepPermissionsProps {
  notifications: boolean;
  calendar: boolean;
  camera: boolean;
  onNotificationsChange: (v: boolean) => void;
  onCalendarChange: (v: boolean) => void;
  onCameraChange: (v: boolean) => void;
  onNext: () => void;
  onBack: () => void;
}

const PERMISSION_ITEMS = [
  {
    key: "notifications",
    icon: <Bell className="size-5" />,
    title: "Notifications",
    description: "Get reminded about upcoming deadlines, exams, and classes.",
    benefit: "Never miss an assignment deadline or exam date.",
    value: "notifications" as const,
  },
  {
    key: "calendar",
    icon: <CalendarIcon className="size-5" />,
    title: "Calendar Access",
    description: "Sync your timetable and deadlines to your device calendar.",
    benefit: "See all your academic events in one place.",
    value: "calendar" as const,
  },
  {
    key: "camera",
    icon: <Camera className="size-5" />,
    title: "Camera",
    description: "Scan lecture notes, QR codes, and upload images.",
    benefit: "Quickly digitize handwritten notes and materials.",
    value: "camera" as const,
  },
];

export function StepPermissions({
  notifications,
  calendar,
  camera,
  onNotificationsChange,
  onCalendarChange,
  onCameraChange,
  onNext,
  onBack,
}: StepPermissionsProps) {
  const getSetter = (key: string) => {
    switch (key) {
      case "notifications": return onNotificationsChange;
      case "calendar": return onCalendarChange;
      case "camera": return onCameraChange;
      default: return (_v: boolean) => {};
    }
  };

  const getValue = (key: string) => {
    switch (key) {
      case "notifications": return notifications;
      case "calendar": return calendar;
      case "camera": return camera;
      default: return false;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <h2 className="text-2xl font-bold text-foreground">Permissions</h2>
      <p className="mt-1 text-sm text-muted-foreground mb-6">
        These help us provide a better experience. You can change these anytime
        in Settings.
      </p>

      <div className="space-y-3 mb-8">
        {PERMISSION_ITEMS.map((item) => (
          <div
            key={item.key}
            className="flex items-start gap-4 rounded-lg border border-border bg-card p-4"
          >
            <div className="flex size-10 items-center justify-center rounded-lg bg-muted text-muted-foreground shrink-0">
              {item.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{item.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {item.description}
              </p>
              <div className="flex items-center gap-1.5 mt-1.5">
                <Info className="size-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{item.benefit}</span>
              </div>
            </div>
            <Switch
              checked={getValue(item.value)}
              onCheckedChange={getSetter(item.value)}
            />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext}>
          Continue
        </Button>
      </div>
    </motion.div>
  );
}
