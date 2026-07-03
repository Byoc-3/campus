"use client";

import { Plus } from "lucide-react";
import { useExams } from "../hooks/use-exams";
import { useExamOverview, useCoursesMissingInTimetable } from "../selectors";
import { ExamCard } from "./exam-card";
import { ExamOverviewCards } from "./exam-overview-cards";
import { ExamModal } from "./exam-modal";
import { ExamDeleteDialog } from "./exam-delete-dialog";
import { ExamSearch } from "./exam-search";
import { ExamFilters } from "./exam-filters";
import { ExamEmptyStates } from "./exam-empty-states";
import { ExamTimetableWarning } from "./exam-timetable-warning";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
import { PageHeader } from "@/components/ui/page-header";
import type { ExamFormData } from "../types";
import { formatExamDate } from "../utils/helpers";

export function ExamPage() {
  const {
    filteredExams,
    search,
    setSearch,
    sort,
    setSort,
    filter,
    setFilter,
    semesterFilter,
    setSemesterFilter,
    semesters,
    editingExam,
    isModalOpen,
    openAddModal,
    openEditModal,
    closeModal,
    isDeleteDialogOpen,
    openDeleteDialog,
    closeDeleteDialog,
    addExam,
    updateExam,
    deleteExam,
  } = useExams();

  const overview = useExamOverview();
  const missingCourses = useCoursesMissingInTimetable();

  const handleAddExam = (data: ExamFormData) => addExam(data);

  const handleEditExam = (data: ExamFormData) => {
    if (editingExam) updateExam(editingExam.id, data);
  };

  const isSearching = search.trim().length > 0;
  const hasResults = filteredExams.length > 0;
  const isEmpty = !hasResults && !isSearching && filter === "all";
  const noSearchResults = isSearching && !hasResults;
  const noFilterResults = !isSearching && !hasResults && filter !== "all";

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      <PageHeader
        title="Exams"
        description="Manage all your exams in one place"
      />

      <ExamOverviewCards
        total={overview.total}
        upcoming={overview.upcoming}
        today={overview.today}
        completed={overview.completed}
        avgDays={overview.avgDays}
        nearestDate={overview.nearest ? `${formatExamDate(overview.nearest.date)}` : null}
      />

      <ExamTimetableWarning missingCourses={missingCourses} />

      <ExamSearch value={search} onChange={setSearch} />
      <ExamFilters
        sort={sort}
        onSortChange={setSort}
        filter={filter}
        onFilterChange={setFilter}
        semesters={semesters}
        semesterFilter={semesterFilter}
        onSemesterFilterChange={setSemesterFilter}
      />

      {isEmpty && <ExamEmptyStates variant="empty" />}
      {noSearchResults && <ExamEmptyStates variant="search" />}
      {noFilterResults && <ExamEmptyStates variant="filter" />}

      {hasResults && (
        <div className="space-y-3">
          {filteredExams.map((exam, i) => (
            <ExamCard
              key={exam.id}
              exam={exam}
              onEdit={openEditModal}
              onDelete={openDeleteDialog}
              index={i}
            />
          ))}
        </div>
      )}

      <FloatingActionButton
        icon={<Plus className="size-6" />}
        label="Add exam"
        onClick={openAddModal}
      />

      <ExamModal
        open={isModalOpen}
        onClose={closeModal}
        onSubmit={editingExam ? handleEditExam : handleAddExam}
        editingExam={editingExam}
      />

      <ExamDeleteDialog
        open={isDeleteDialogOpen}
        onClose={closeDeleteDialog}
        onConfirm={deleteExam}
      />
    </div>
  );
}
