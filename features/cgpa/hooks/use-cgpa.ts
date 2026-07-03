"use client";

import { useState, useCallback } from "react";
import { useCgpaStore } from "@/store/cgpa-store";
import type { CgpaCourse, CgpaCourseData, SemesterEntry } from "../types";

export function useCgpa() {
  const semesters = useCgpaStore((s) => s.semesters);
  const addSemesterToStore = useCgpaStore((s) => s.addSemester);
  const updateSemesterInStore = useCgpaStore((s) => s.updateSemester);
  const deleteSemesterFromStore = useCgpaStore((s) => s.deleteSemester);
  const addCourseToStore = useCgpaStore((s) => s.addCourse);
  const updateCourseInStore = useCgpaStore((s) => s.updateCourse);
  const deleteCourseFromStore = useCgpaStore((s) => s.deleteCourse);

  const [editingSemester, setEditingSemester] = useState<SemesterEntry | null>(null);
  const [isSemesterModalOpen, setIsSemesterModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [deletingSemesterId, setDeletingSemesterId] = useState<string | null>(null);

  const [editingCourse, setEditingCourse] = useState<CgpaCourse | null>(null);
  const [editingCourseSemesterId, setEditingCourseSemesterId] = useState<string | null>(null);
  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);

  const openAddSemesterModal = useCallback(() => {
    setEditingSemester(null);
    setIsSemesterModalOpen(true);
  }, []);

  const openEditSemesterModal = useCallback((semester: SemesterEntry) => {
    setEditingSemester(semester);
    setIsSemesterModalOpen(true);
  }, []);

  const closeSemesterModal = useCallback(() => {
    setEditingSemester(null);
    setIsSemesterModalOpen(false);
  }, []);

  const addSemester = useCallback(
    (name: string) => {
      addSemesterToStore({ name, courses: [] });
      closeSemesterModal();
    },
    [addSemesterToStore, closeSemesterModal],
  );

  const updateSemester = useCallback(
    (id: string, name: string) => {
      updateSemesterInStore(id, { name });
      closeSemesterModal();
    },
    [updateSemesterInStore, closeSemesterModal],
  );

  const openDeleteDialog = useCallback((id: string) => {
    setDeletingSemesterId(id);
    setIsDeleteDialogOpen(true);
  }, []);

  const closeDeleteDialog = useCallback(() => {
    setDeletingSemesterId(null);
    setIsDeleteDialogOpen(false);
  }, []);

  const deleteSemester = useCallback(() => {
    if (!deletingSemesterId) return;
    deleteSemesterFromStore(deletingSemesterId);
    closeDeleteDialog();
  }, [deletingSemesterId, deleteSemesterFromStore, closeDeleteDialog]);

  const openAddCourseModal = useCallback((semesterId: string) => {
    setEditingCourse(null);
    setEditingCourseSemesterId(semesterId);
    setIsCourseModalOpen(true);
  }, []);

  const openEditCourseModal = useCallback((semesterId: string, course: CgpaCourse) => {
    setEditingCourse(course);
    setEditingCourseSemesterId(semesterId);
    setIsCourseModalOpen(true);
  }, []);

  const closeCourseModal = useCallback(() => {
    setEditingCourse(null);
    setEditingCourseSemesterId(null);
    setIsCourseModalOpen(false);
  }, []);

  const addCourse = useCallback(
    (data: CgpaCourseData) => {
      if (!editingCourseSemesterId) return;
      addCourseToStore(editingCourseSemesterId, data);
      closeCourseModal();
    },
    [editingCourseSemesterId, addCourseToStore, closeCourseModal],
  );

  const updateCourse = useCallback(
    (data: CgpaCourseData) => {
      if (!editingCourseSemesterId || !editingCourse) return;
      updateCourseInStore(editingCourseSemesterId, editingCourse.id, data);
      closeCourseModal();
    },
    [editingCourseSemesterId, editingCourse, updateCourseInStore, closeCourseModal],
  );

  const deleteCourse = useCallback(
    (semesterId: string, courseId: string) => {
      deleteCourseFromStore(semesterId, courseId);
    },
    [deleteCourseFromStore],
  );

  return {
    semesters,
    editingSemester,
    isSemesterModalOpen,
    openAddSemesterModal,
    openEditSemesterModal,
    closeSemesterModal,
    isDeleteDialogOpen,
    openDeleteDialog,
    closeDeleteDialog,
    deleteSemester,
    addSemester,
    updateSemester,
    editingCourse,
    editingCourseSemesterId,
    isCourseModalOpen,
    openAddCourseModal,
    openEditCourseModal,
    closeCourseModal,
    addCourse,
    updateCourse,
    deleteCourse,
  };
}
