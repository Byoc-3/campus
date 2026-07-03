"use client";

import { MainContent } from "@/components/layout/main-content";
import { WelcomeHeader } from "@/features/dashboard/components/welcome-header";
import { OverviewCards } from "@/features/dashboard/components/overview-cards";
import { NextBestAction } from "@/features/dashboard/components/next-best-action";
import { TodayPlan } from "@/features/dashboard/components/today-plan";
import { WorkloadSummary } from "@/features/dashboard/components/workload-summary";
import { AssignmentPreview } from "@/features/dashboard/components/assignment-preview";
import { ExamCountdown } from "@/features/dashboard/components/exam-countdown";
import { QuickActions } from "@/features/dashboard/components/quick-actions";
import { RecentNotes } from "@/features/dashboard/components/recent-notes";
import { ReminderPanel } from "@/features/notification-engine/components/reminder-panel";
import { mockDashboardData } from "@/features/dashboard/data/mock-data";
import { useUserStore } from "@/store/user-store";
import { useAssignmentStore } from "@/store/assignment-store";
import { useUpcomingExams, useRecentNotes, useCurrentCgpa } from "@/store";
import { useAcademicSummary, useTodayFocus } from "@/features/academic-engine/selectors";
import { useDailyPlan } from "@/features/daily-planner/selectors";
import { formatDisplayDate } from "@/features/assignments/utils/helpers";
import { computeDaysRemaining, formatExamDate } from "@/features/exams/utils/helpers";
import type { Assignment as DashboardAssignment, Exam } from "@/features/dashboard/types";
import type { Assignment as StoreAssignment } from "@/features/assignments/types";
import type { ExamEntry } from "@/features/exams/types";

function toDashboardAssignment(a: StoreAssignment): DashboardAssignment {
  return {
    id: a.id,
    course: a.courseCode,
    title: a.title,
    dueDate: formatDisplayDate(a.dueDate),
    priority: a.priority,
    progress: a.progress,
  };
}

function toDashboardExam(e: ExamEntry): Exam {
  return {
    id: e.id,
    course: e.courseName,
    courseCode: e.courseCode,
    date: formatExamDate(e.date),
    daysRemaining: computeDaysRemaining(e.date),
  };
}

export default function DashboardPage() {
  const summary = useAcademicSummary();
  const focus = useTodayFocus();
  const plan = useDailyPlan();
  const user = useUserStore();
  const assignments = useAssignmentStore((s) => s.assignments);
  const upcomingExams = useUpcomingExams();
  const recentNotes = useRecentNotes();
  const currentCgpa = useCurrentCgpa();

  const liveOverview = {
    ...mockDashboardData.overview,
    todayClasses: summary.classesToday,
    pendingAssignments: summary.pendingAssignments,
    upcomingExams: summary.upcomingExams,
    currentCgpa: currentCgpa,
  };

  const liveNextAction = focus.priority !== "low"
    ? {
        title: focus.title,
        course: focus.relatedCourse ?? "",
        description: focus.description,
        deadline: focus.action,
      }
    : mockDashboardData.nextAction;

  const liveAssignments: DashboardAssignment[] = assignments
    .filter((a) => a.status !== "completed")
    .slice(0, 5)
    .map(toDashboardAssignment);

  const liveExams: Exam[] = upcomingExams.slice(0, 5).map(toDashboardExam);

  return (
    <MainContent>
      <div className="flex flex-col gap-6 sm:gap-8">
        <WelcomeHeader student={{ name: user.name }} />
        <OverviewCards data={liveOverview} />
        <NextBestAction action={liveNextAction} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="flex flex-col gap-6 lg:col-span-2">
            <TodayPlan timeline={plan.timeline} />
            <AssignmentPreview assignments={liveAssignments} />
          </div>
          <div className="flex flex-col gap-6">
            <ReminderPanel />
            <WorkloadSummary workload={plan.workload} />
            <ExamCountdown exams={liveExams} />
            <QuickActions />
            <RecentNotes notes={recentNotes} />
          </div>
        </div>
      </div>
    </MainContent>
  );
}
