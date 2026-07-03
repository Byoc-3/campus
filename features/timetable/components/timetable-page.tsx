"use client";

import { Plus } from "lucide-react";
import { useTimetable } from "../hooks/use-timetable";
import { TimetableSearch } from "./timetable-search";
import { TimetableFilters } from "./timetable-filters";
import { TimetableWeekView } from "./timetable-week-view";
import { TimetableDayView } from "./timetable-day-view";
import { TimetableModal } from "./timetable-modal";
import { TimetableDeleteDialog } from "./timetable-delete-dialog";
import { TimetableEmptyStates } from "./timetable-empty-states";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
import { PageHeader } from "@/components/ui/page-header";
import { getClassesByDay } from "../utils/helpers";
import type { ClassFormData, DayOfWeek } from "../types";

export function TimetablePage() {
  const {
    filteredClasses,
    viewMode,
    setViewMode,
    selectedDay,
    setSelectedDay,
    search,
    setSearch,
    editingClass,
    isModalOpen,
    openAddModal,
    openEditModal,
    closeModal,
    isDeleteDialogOpen,
    openDeleteDialog,
    closeDeleteDialog,
    addClass,
    updateClass,
    deleteClass,
  } = useTimetable();

  const handleAddClass = (data: ClassFormData) => {
    addClass(data);
  };

  const handleEditClass = (data: ClassFormData) => {
    if (editingClass) {
      updateClass(editingClass.id, data);
    }
  };

  const hasClasses = filteredClasses.length > 0;
  const isSearching = search.trim().length > 0;
  const hasSearchResults = isSearching && hasClasses;
  const isEmpty = !hasClasses && !isSearching;
  const noSearchResults = isSearching && !hasClasses;

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      <PageHeader
        title="Timetable"
        description="Your class schedule at a glance"
      />

      <TimetableSearch value={search} onChange={setSearch} />

      <TimetableFilters
        viewMode={viewMode}
        onViewModeChange={(mode) => {
          setViewMode(mode);
          if (mode === "day") setSelectedDay(new Date().getDay() as DayOfWeek);
        }}
        selectedDay={selectedDay}
        onDayChange={setSelectedDay}
      />

      {isEmpty && <TimetableEmptyStates variant="empty" />}
      {noSearchResults && <TimetableEmptyStates variant="search" />}

      {hasSearchResults && viewMode === "week" && (
        <TimetableWeekView
          classes={filteredClasses}
          onEdit={openEditModal}
          onDelete={openDeleteDialog}
        />
      )}

      {hasSearchResults && viewMode === "day" && (
        <TimetableDayView
          classes={getClassesByDay(filteredClasses, selectedDay)}
          day={selectedDay}
          onEdit={openEditModal}
          onDelete={openDeleteDialog}
        />
      )}

      <FloatingActionButton
        icon={<Plus className="size-6" />}
        label="Add class"
        onClick={openAddModal}
      />

      <TimetableModal
        open={isModalOpen}
        onClose={closeModal}
        onSubmit={editingClass ? handleEditClass : handleAddClass}
        editingClass={editingClass}
      />

      <TimetableDeleteDialog
        open={isDeleteDialogOpen}
        onClose={closeDeleteDialog}
        onConfirm={deleteClass}
      />
    </div>
  );
}
