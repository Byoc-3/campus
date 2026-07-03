"use client";

import { AssignmentStats } from "./assignment-stats";
import { AssignmentSearch } from "./assignment-search";
import { AssignmentFilters } from "./assignment-filters";
import { AssignmentList } from "./assignment-list";
import { AssignmentModal } from "./assignment-modal";
import { AssignmentDeleteDialog } from "./assignment-delete-dialog";
import { useAssignments } from "../hooks/use-assignments";
import type { FilterType } from "../types";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";

export function AssignmentPage() {
  const {
    filteredAssignments,
    stats,
    search,
    setSearch,
    filter,
    setFilter,
    sort,
    setSort,
    editingAssignment,
    isModalOpen,
    openAddModal,
    openEditModal,
    closeModal,
    isDeleteDialogOpen,
    openDeleteDialog,
    closeDeleteDialog,
    addAssignment,
    updateAssignment,
    deleteAssignment,
    toggleComplete,
  } = useAssignments();

  const filterCounts: Record<FilterType, number> = {
    all: stats.total,
    today: stats.dueToday,
    upcoming: stats.upcoming,
    completed: stats.completed,
    overdue: stats.overdue,
  };

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      <PageHeader
        title="Assignments"
        description="Track and manage your coursework"
      />

      <AssignmentStats stats={stats} />

      <AssignmentSearch value={search} onChange={setSearch} />

      <AssignmentFilters
        filter={filter}
        sort={sort}
        onFilterChange={setFilter}
        onSortChange={setSort}
        counts={filterCounts}
      />

      <AssignmentList
        assignments={filteredAssignments}
        filter={filter}
        search={search}
        onEdit={openEditModal}
        onDelete={openDeleteDialog}
        onToggleComplete={toggleComplete}
      />

      <FloatingActionButton
        icon={<Plus className="size-6" />}
        label="Add assignment"
        onClick={openAddModal}
      />

      <AssignmentModal
        open={isModalOpen}
        onClose={closeModal}
        onSubmit={(data) => {
          if (editingAssignment) {
            updateAssignment(editingAssignment.id, data);
          } else {
            addAssignment(data);
          }
        }}
        editingAssignment={editingAssignment}
      />

      <AssignmentDeleteDialog
        open={isDeleteDialogOpen}
        onClose={closeDeleteDialog}
        onConfirm={deleteAssignment}
      />
    </div>
  );
}
