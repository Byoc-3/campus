import { useEffect, useRef } from "react";
import { useAssignmentStore } from "@/store/assignment-store";
import { useExamStore } from "@/store/exam-store";
import { useTimetableStore } from "@/store/timetable-store";
import { useNotificationStore } from "../store/notification-store";

const REFRESH_INTERVAL_MS = 60_000;

export function useNotificationEngine(): void {
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    const refresh = () => {
      useNotificationStore.getState().refreshReminders();
    };

    const unsubAssignments = useAssignmentStore.subscribe(() => {
      refresh();
    });

    const unsubExams = useExamStore.subscribe(() => {
      refresh();
    });

    const unsubTimetable = useTimetableStore.subscribe(() => {
      refresh();
    });

    refresh();

    const timer = setInterval(refresh, REFRESH_INTERVAL_MS);

    return () => {
      unsubAssignments();
      unsubExams();
      unsubTimetable();
      clearInterval(timer);
    };
  }, []);
}
