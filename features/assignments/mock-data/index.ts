import type { Assignment } from "../types";
import { getDateString, addDays } from "../utils/helpers";

const today = new Date();
const t = getDateString(today);
const d1 = getDateString(addDays(today, 1));
const d2 = getDateString(addDays(today, 3));
const d3 = getDateString(addDays(today, 7));
const d4 = getDateString(addDays(today, 5));
const d5 = getDateString(addDays(today, -2));
const d6 = getDateString(addDays(today, 10));
const d7 = getDateString(addDays(today, 14));
const d8 = getDateString(addDays(today, -1));

export const mockAssignments: Assignment[] = [
  {
    id: "1",
    title: "Binary Search Tree Implementation",
    courseCode: "COS 201",
    courseName: "Introduction to Programming",
    description:
      "Implement a BST with insert, delete, and traversal methods. Write unit tests for each operation.",
    dueDate: t,
    priority: "high",
    status: "pending",
    progress: 60,
    estimatedHours: 4,
    createdAt: getDateString(addDays(today, -10)),
  },
  {
    id: "2",
    title: "Linear Algebra Problem Set 4",
    courseCode: "MTH 102",
    courseName: "Linear Algebra",
    description:
      "Complete problems on vector spaces, eigenvalues, and eigenvectors. Show all working steps.",
    dueDate: d1,
    priority: "medium",
    status: "pending",
    progress: 25,
    estimatedHours: 3,
    createdAt: getDateString(addDays(today, -7)),
  },
  {
    id: "3",
    title: "Essay Draft: Climate Change",
    courseCode: "ENG 101",
    courseName: "English Composition",
    description:
      "Write a 1500-word persuasive essay on climate change policy. Include at least 5 academic sources.",
    dueDate: d3,
    priority: "low",
    status: "pending",
    progress: 85,
    estimatedHours: 6,
    createdAt: getDateString(addDays(today, -14)),
  },
  {
    id: "4",
    title: "Physics Lab Report: Pendulum",
    courseCode: "PHY 101",
    courseName: "General Physics",
    description:
      "Write up the pendulum experiment results. Include data tables, graphs, and error analysis.",
    dueDate: d4,
    priority: "high",
    status: "pending",
    progress: 15,
    estimatedHours: 5,
    createdAt: getDateString(addDays(today, -5)),
  },
  {
    id: "5",
    title: "Organic Chemistry Homework 3",
    courseCode: "CHM 101",
    courseName: "Organic Chemistry",
    description:
      "Complete problems on reaction mechanisms and stereochemistry from Chapter 7.",
    dueDate: d5,
    priority: "medium",
    status: "overdue",
    progress: 40,
    estimatedHours: 2,
    createdAt: getDateString(addDays(today, -12)),
  },
  {
    id: "6",
    title: "Database Design Project",
    courseCode: "CSC 301",
    courseName: "Database Systems",
    description:
      "Design an ER diagram and relational schema for a library management system. Submit SQL DDL scripts.",
    dueDate: d6,
    priority: "high",
    status: "pending",
    progress: 10,
    estimatedHours: 8,
    createdAt: getDateString(addDays(today, -3)),
  },
  {
    id: "7",
    title: "Calculus Problem Set 7",
    courseCode: "MTH 101",
    courseName: "Calculus I",
    description:
      "Integration techniques and applications. Problems 1-20 from Chapter 5.",
    dueDate: d7,
    priority: "medium",
    status: "pending",
    progress: 0,
    estimatedHours: 3,
    createdAt: getDateString(addDays(today, -1)),
  },
  {
    id: "8",
    title: "Completed: Data Structures Essay",
    courseCode: "COS 201",
    courseName: "Introduction to Programming",
    description: "Final essay on sorting algorithm comparisons.",
    dueDate: d8,
    priority: "low",
    status: "completed",
    progress: 100,
    estimatedHours: 2,
    createdAt: getDateString(addDays(today, -20)),
  },
];
