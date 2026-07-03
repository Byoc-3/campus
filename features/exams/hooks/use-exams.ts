"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { useExamStore } from "@/store/exam-store";
import type { ExamEntry, ExamFormData, SortType, FilterType } from "../types";
import { searchExams, sortExams, filterExams, extractSemesters } from "../utils/helpers";

export function useExams() {
  const exams = useExamStore((s) => s.exams);
  const addExamToStore = useExamStore((s) => s.addExam);
  const updateExamInStore = useExamStore((s) => s.updateExam);
  const deleteExamFromStore = useExamStore((s) => s.deleteExam);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortType>("date");
  const [filter, setFilter] = useState<FilterType>("all");
  const [semesterFilter, setSemesterFilter] = useState("");
  const [editingExam, setEditingExam] = useState<ExamEntry | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [deletingExamId, setDeletingExamId] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(id);
  }, []);

  const semesters = useMemo(() => extractSemesters(exams), [exams]);

  const filteredExams = useMemo(() => {
    const nowVal = now;
    let result = filterExams(exams, filter, filter === "semester" ? semesterFilter : undefined);
    result = searchExams(result, search);
    result = sortExams(result, sort);
    return result;
  }, [exams, search, sort, filter, semesterFilter, now]);

  const openAddModal = useCallback(() => {
    setEditingExam(null);
    setIsModalOpen(true);
  }, []);

  const openEditModal = useCallback((exam: ExamEntry) => {
    setEditingExam(exam);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setEditingExam(null);
    setIsModalOpen(false);
  }, []);

  const addExam = useCallback(
    (data: ExamFormData) => {
      addExamToStore(data);
      closeModal();
    },
    [addExamToStore, closeModal],
  );

  const updateExam = useCallback(
    (id: string, data: ExamFormData) => {
      updateExamInStore(id, data);
      closeModal();
    },
    [updateExamInStore, closeModal],
  );

  const openDeleteDialog = useCallback((id: string) => {
    setDeletingExamId(id);
    setIsDeleteDialogOpen(true);
  }, []);

  const closeDeleteDialog = useCallback(() => {
    setDeletingExamId(null);
    setIsDeleteDialogOpen(false);
  }, []);

  const deleteExam = useCallback(() => {
    if (!deletingExamId) return;
    deleteExamFromStore(deletingExamId);
    closeDeleteDialog();
  }, [deletingExamId, deleteExamFromStore, closeDeleteDialog]);

  return {
    exams,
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
    deletingExamId,
    openDeleteDialog,
    closeDeleteDialog,
    addExam,
    updateExam,
    deleteExam,
    now,
  };
}
