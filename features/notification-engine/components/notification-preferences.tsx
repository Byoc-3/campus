"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { SectionHeader } from "@/components/ui/section-header";
import { useNotificationPreferences } from "../selectors";
import { useNotificationStore } from "../store/notification-store";
import { DEFAULT_REMINDER_PREFERENCES } from "../types";

export function NotificationPreferences() {
  const prefs = useNotificationPreferences();
  const updatePreferences = useNotificationStore((s) => s.updatePreferences);
  const resetPreferences = useNotificationStore((s) => s.resetPreferences);

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Notification Preferences"
        description="Control how and when you receive reminders"
      />

      <Card>
        <CardHeader>
          <CardTitle>General</CardTitle>
          <CardDescription>Master control for all reminders</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Enable Notifications</p>
              <p className="text-xs text-muted-foreground">Master switch for all reminders</p>
            </div>
            <Switch
              checked={prefs.enabled}
              onCheckedChange={(v) => updatePreferences({ enabled: v })}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Reminder Types</CardTitle>
          <CardDescription>Choose which reminders to receive</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Assignment Reminders</p>
              <p className="text-xs text-muted-foreground">Due dates, overdue alerts, weekly summaries</p>
            </div>
            <Switch
              checked={prefs.assignmentReminders}
              onCheckedChange={(v) => updatePreferences({ assignmentReminders: v })}
              disabled={!prefs.enabled}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Exam Reminders</p>
              <p className="text-xs text-muted-foreground">7-day, 3-day, tomorrow, and today alerts</p>
            </div>
            <Switch
              checked={prefs.examReminders}
              onCheckedChange={(v) => updatePreferences({ examReminders: v })}
              disabled={!prefs.enabled}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Class Reminders</p>
              <p className="text-xs text-muted-foreground">Reminders before classes start</p>
            </div>
            <Switch
              checked={prefs.classReminders}
              onCheckedChange={(v) => updatePreferences({ classReminders: v })}
              disabled={!prefs.enabled}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Study Reminders</p>
              <p className="text-xs text-muted-foreground">Study session and missed task reminders</p>
            </div>
            <Switch
              checked={prefs.studyReminders}
              onCheckedChange={(v) => updatePreferences({ studyReminders: v })}
              disabled={!prefs.enabled}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Daily Briefing</p>
              <p className="text-xs text-muted-foreground">Morning summary of your day</p>
            </div>
            <Switch
              checked={prefs.dailyBriefing}
              onCheckedChange={(v) => updatePreferences({ dailyBriefing: v })}
              disabled={!prefs.enabled}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Weekly Review</p>
              <p className="text-xs text-muted-foreground">Sunday review of your progress</p>
            </div>
            <Switch
              checked={prefs.weeklyReview}
              onCheckedChange={(v) => updatePreferences({ weeklyReview: v })}
              disabled={!prefs.enabled}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Missed Task Reminders</p>
              <p className="text-xs text-muted-foreground">Reminders for overdue or missed tasks</p>
            </div>
            <Switch
              checked={prefs.missedTaskReminders}
              onCheckedChange={(v) => updatePreferences({ missedTaskReminders: v })}
              disabled={!prefs.enabled}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Schedule</CardTitle>
          <CardDescription>When to receive time-based reminders</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Morning Briefing Time</p>
              <p className="text-xs text-muted-foreground">When to receive your daily summary</p>
            </div>
            <Input
              type="time"
              value={prefs.morningBriefingTime}
              onChange={(e) => updatePreferences({ morningBriefingTime: e.target.value })}
              disabled={!prefs.enabled || !prefs.dailyBriefing}
              className="w-32"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">Quiet Hours</p>
              <p className="text-xs text-muted-foreground">Suppress reminders during this period</p>
            </div>
            <Switch
              checked={prefs.quietHoursEnabled}
              onCheckedChange={(v) => updatePreferences({ quietHoursEnabled: v })}
              disabled={!prefs.enabled}
            />
          </div>

          {prefs.quietHoursEnabled && (
            <div className="flex items-center gap-4 pl-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">From</span>
                <Input
                  type="time"
                  value={prefs.quietHoursStart}
                  onChange={(e) => updatePreferences({ quietHoursStart: e.target.value })}
                  className="w-28"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">To</span>
                <Input
                  type="time"
                  value={prefs.quietHoursEnd}
                  onChange={(e) => updatePreferences({ quietHoursEnd: e.target.value })}
                  className="w-28"
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <button
          onClick={resetPreferences}
          className="text-xs text-muted-foreground hover:text-foreground transition-colors underline"
        >
          Reset to defaults
        </button>
      </div>
    </div>
  );
}
