"use client";

import { MainContent } from "@/components/layout/main-content";
import { PageHeader } from "@/components/ui/page-header";
import { TodayFocusCard } from "@/features/academic-engine/components/today-focus";
import { AcademicSummaryCards } from "@/features/academic-engine/components/academic-summary";
import { UrgencyList } from "@/features/academic-engine/components/urgency-list";
import { StudySuggestions } from "@/features/academic-engine/components/study-suggestions";
import { ConflictAlerts } from "@/features/academic-engine/components/conflict-alerts";
import { FreeTimeBlocks } from "@/features/academic-engine/components/free-time-blocks";
import { WeeklyProgress } from "@/features/academic-engine/components/weekly-progress";

export default function AiStudyPage() {
  return (
    <MainContent>
      <PageHeader
        title="Academic Intelligence"
        description="AI-powered insights to optimize your study routine"
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <TodayFocusCard />
          <AcademicSummaryCards />
          <StudySuggestions />
        </div>

        <div className="flex flex-col gap-6">
          <WeeklyProgress />
          <ConflictAlerts />
          <FreeTimeBlocks />
          <UrgencyList />
        </div>
      </div>
    </MainContent>
  );
}
