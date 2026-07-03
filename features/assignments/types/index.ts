export interface AssignmentFormData {
  title: string;
  courseCode: string;
  courseName: string;
  description: string;
  dueDate: string;
  priority: "low" | "medium" | "high";
  estimatedHours: number;
}

export interface Assignment extends AssignmentFormData {
  id: string;
  status: "pending" | "completed" | "overdue";
  progress: number;
  createdAt: string;
}

export type FilterType = "all" | "today" | "upcoming" | "completed" | "overdue";

export type SortType = "dueDate" | "priority" | "course" | "recent";

export interface AssignmentsState {
  assignments: Assignment[];
  search: string;
  filter: FilterType;
  sort: SortType;
  editingAssignment: Assignment | null;
  isModalOpen: boolean;
  isDeleteDialogOpen: boolean;
  deletingAssignmentId: string | null;
}

export interface AssignmentsStats {
  total: number;
  dueToday: number;
  upcoming: number;
  completed: number;
  overdue: number;
}
