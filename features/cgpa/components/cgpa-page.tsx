"use client";

import { Plus } from "lucide-react";
import { useCgpa } from "../hooks/use-cgpa";
import { useCurrentCgpa, useTotalCourses, useTotalCredits, useSemesterCount } from "../selectors";
import { CgpaOverview } from "./cgpa-overview";
import { CgpaSemesterCard } from "./cgpa-semester-card";
import { CgpaSemesterModal } from "./cgpa-semester-modal";
import { CgpaCourseModal } from "./cgpa-course-modal";
import { CgpaDeleteDialog } from "./cgpa-delete-dialog";
import { CgpaEmptyStates } from "./cgpa-empty-states";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
import { PageHeader } from "@/components/ui/page-header";

export function CgpaPage() {
  const cgpa = useCurrentCgpa();
  const totalCourses = useTotalCourses();
  const totalCredits = useTotalCredits();
  const semesterCount = useSemesterCount();

  const {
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
    isCourseModalOpen,
    openAddCourseModal,
    openEditCourseModal,
    closeCourseModal,
    addCourse,
    updateCourse,
    deleteCourse,
  } = useCgpa();

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      <PageHeader
        title="CGPA Calculator"
        description="Track your academic performance"
      />

      {semesterCount > 0 && (
        <CgpaOverview
          cgpa={cgpa}
          semesterCount={semesterCount}
          totalCourses={totalCourses}
          totalCredits={totalCredits}
        />
      )}

      {semesterCount === 0 && <CgpaEmptyStates onAddSemester={openAddSemesterModal} />}

      {semesterCount > 0 && (
        <div className="space-y-4">
          {semesters.map((sem, i) => (
            <CgpaSemesterCard
              key={sem.id}
              semester={sem}
              index={i}
              onEditSemester={openEditSemesterModal}
              onDeleteSemester={openDeleteDialog}
              onAddCourse={openAddCourseModal}
              onEditCourse={openEditCourseModal}
              onDeleteCourse={deleteCourse}
            />
          ))}
        </div>
      )}

      <FloatingActionButton
        icon={<Plus className="size-6" />}
        label="Add semester"
        onClick={openAddSemesterModal}
      />

      <CgpaSemesterModal
        open={isSemesterModalOpen}
        onClose={closeSemesterModal}
        onSubmit={editingSemester ? (name) => updateSemester(editingSemester.id, name) : addSemester}
        editingSemester={editingSemester}
      />

      <CgpaCourseModal
        open={isCourseModalOpen}
        onClose={closeCourseModal}
        onSubmit={editingCourse ? updateCourse : addCourse}
        editingCourse={editingCourse}
      />

      <CgpaDeleteDialog
        open={isDeleteDialogOpen}
        onClose={closeDeleteDialog}
        onConfirm={deleteSemester}
      />
    </div>
  );
}
