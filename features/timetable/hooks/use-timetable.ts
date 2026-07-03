"use client";

import { useState, useMemo, useCallback } from "react";
import { useTimetableStore } from "@/store/timetable-store";
import type {
  ClassEntry,
  ClassFormData,
  DayOfWeek,
  FilterValues,
  ViewMode,
} from "../types";
import {
  searchClasses,
  filterClasses,
  sortClassesByTime,
  getTodayDayOfWeek,
} from "../utils/helpers";

export function useTimetable() {
  const classes = useTimetableStore((s) => s.classes);
  const addClassToStore = useTimetableStore((s) => s.addClass);
  const updateClassInStore = useTimetableStore((s) => s.updateClass);
  const deleteClassFromStore = useTimetableStore((s) => s.deleteClass);

  const [viewMode, setViewMode] = useState<ViewMode>("week");
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>(getTodayDayOfWeek());
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<FilterValues>({
    day: null,
    semester: null,
    faculty: null,
  });
  const [editingClass, setEditingClass] = useState<ClassEntry | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [deletingClassId, setDeletingClassId] = useState<string | null>(null);

  const filteredClasses = useMemo(() => {
    let result = searchClasses(classes, search);
    result = filterClasses(result, filters);
    return sortClassesByTime(result);
  }, [classes, search, filters]);

  const openAddModal = useCallback(() => {
    setEditingClass(null);
    setIsModalOpen(true);
  }, []);

  const openEditModal = useCallback((cls: ClassEntry) => {
    setEditingClass(cls);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setEditingClass(null);
    setIsModalOpen(false);
  }, []);

  const addClass = useCallback(
    (data: ClassFormData) => {
      addClassToStore(data);
      closeModal();
    },
    [addClassToStore, closeModal],
  );

  const updateClass = useCallback(
    (id: string, data: ClassFormData) => {
      updateClassInStore(id, data);
      closeModal();
    },
    [updateClassInStore, closeModal],
  );

  const openDeleteDialog = useCallback((id: string) => {
    setDeletingClassId(id);
    setIsDeleteDialogOpen(true);
  }, []);

  const closeDeleteDialog = useCallback(() => {
    setDeletingClassId(null);
    setIsDeleteDialogOpen(false);
  }, []);

  const deleteClass = useCallback(() => {
    if (!deletingClassId) return;
    deleteClassFromStore(deletingClassId);
    closeDeleteDialog();
  }, [deletingClassId, deleteClassFromStore, closeDeleteDialog]);

  return {
    classes,
    filteredClasses,
    viewMode,
    setViewMode,
    selectedDay,
    setSelectedDay,
    search,
    setSearch,
    filters,
    setFilters,
    editingClass,
    isModalOpen,
    openAddModal,
    openEditModal,
    closeModal,
    isDeleteDialogOpen,
    deletingClassId,
    openDeleteDialog,
    closeDeleteDialog,
    addClass,
    updateClass,
    deleteClass,
  };
}
