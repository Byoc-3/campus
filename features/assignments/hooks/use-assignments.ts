"use client";

import { useState, useMemo, useCallback } from "react";
import { useAssignmentStore } from "@/store/assignment-store";
import type {
  Assignment,
  AssignmentFormData,
  FilterType,
  SortType,
} from "../types";
import {
  computeStats,
  filterAssignments,
  searchAssignments,
  sortAssignments,
  updateOverdueStatus,
} from "../utils/helpers";

export function useAssignments() {
  const assignments = useAssignmentStore((s) => s.assignments);
  const addAssignmentToStore = useAssignmentStore((s) => s.addAssignment);
  const updateAssignmentInStore = useAssignmentStore((s) => s.updateAssignment);
  const deleteAssignmentFromStore = useAssignmentStore((s) => s.deleteAssignment);
  const toggleCompleteInStore = useAssignmentStore((s) => s.toggleComplete);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const [sort, setSort] = useState<SortType>("dueDate");
  const [editingAssignment, setEditingAssignment] =
    useState<Assignment | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [deletingAssignmentId, setDeletingAssignmentId] = useState<
    string | null
  >(null);

  const stats = useMemo(() => computeStats(assignments), [assignments]);

  const filteredAssignments = useMemo(() => {
    let result = updateOverdueStatus(assignments);
    result = filterAssignments(result, filter);
    result = searchAssignments(result, search);
    result = sortAssignments(result, sort);
    return result;
  }, [assignments, filter, search, sort]);

  const openAddModal = useCallback(() => {
    setEditingAssignment(null);
    setIsModalOpen(true);
  }, []);

  const openEditModal = useCallback((assignment: Assignment) => {
    setEditingAssignment(assignment);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setEditingAssignment(null);
    setIsModalOpen(false);
  }, []);

  const addAssignment = useCallback(
    (data: AssignmentFormData) => {
      addAssignmentToStore(data);
      closeModal();
    },
    [addAssignmentToStore, closeModal],
  );

  const updateAssignment = useCallback(
    (id: string, data: AssignmentFormData) => {
      updateAssignmentInStore(id, data);
      closeModal();
    },
    [updateAssignmentInStore, closeModal],
  );

  const openDeleteDialog = useCallback((id: string) => {
    setDeletingAssignmentId(id);
    setIsDeleteDialogOpen(true);
  }, []);

  const closeDeleteDialog = useCallback(() => {
    setDeletingAssignmentId(null);
    setIsDeleteDialogOpen(false);
  }, []);

  const deleteAssignment = useCallback(() => {
    if (!deletingAssignmentId) return;
    deleteAssignmentFromStore(deletingAssignmentId);
    closeDeleteDialog();
  }, [deletingAssignmentId, deleteAssignmentFromStore, closeDeleteDialog]);

  const toggleComplete = useCallback(
    (id: string) => {
      toggleCompleteInStore(id);
    },
    [toggleCompleteInStore],
  );

  return {
    assignments,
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
    deletingAssignmentId,
    openDeleteDialog,
    closeDeleteDialog,
    addAssignment,
    updateAssignment,
    deleteAssignment,
    toggleComplete,
  };
}
