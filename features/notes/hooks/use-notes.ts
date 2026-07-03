"use client";

import { useState, useMemo, useCallback } from "react";
import { useNoteStore } from "@/store/notes-store";
import type { NoteEntry, NoteFormData, SortType } from "../types";
import { searchNotes, sortNotes } from "../utils/helpers";

export function useNotes() {
  const notes = useNoteStore((s) => s.notes);
  const addNoteToStore = useNoteStore((s) => s.addNote);
  const updateNoteInStore = useNoteStore((s) => s.updateNote);
  const deleteNoteFromStore = useNoteStore((s) => s.deleteNote);
  const openNoteInStore = useNoteStore((s) => s.openNote);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortType>("updated");
  const [editingNote, setEditingNote] = useState<NoteEntry | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [deletingNoteId, setDeletingNoteId] = useState<string | null>(null);
  const [viewingNoteId, setViewingNoteId] = useState<string | null>(null);

  const filteredNotes = useMemo(() => {
    let result = searchNotes(notes, search);
    result = sortNotes(result, sort);
    return result;
  }, [notes, search, sort]);

  const openAddModal = useCallback(() => {
    setEditingNote(null);
    setIsModalOpen(true);
  }, []);

  const openEditModal = useCallback((note: NoteEntry) => {
    setEditingNote(note);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setEditingNote(null);
    setIsModalOpen(false);
  }, []);

  const addNote = useCallback(
    (data: NoteFormData) => {
      addNoteToStore(data);
      closeModal();
    },
    [addNoteToStore, closeModal],
  );

  const updateNote = useCallback(
    (id: string, data: Partial<NoteFormData>) => {
      updateNoteInStore(id, data);
      closeModal();
    },
    [updateNoteInStore, closeModal],
  );

  const openDeleteDialog = useCallback((id: string) => {
    setDeletingNoteId(id);
    setIsDeleteDialogOpen(true);
  }, []);

  const closeDeleteDialog = useCallback(() => {
    setDeletingNoteId(null);
    setIsDeleteDialogOpen(false);
  }, []);

  const deleteNote = useCallback(() => {
    if (!deletingNoteId) return;
    deleteNoteFromStore(deletingNoteId);
    closeDeleteDialog();
  }, [deletingNoteId, deleteNoteFromStore, closeDeleteDialog]);

  const openNote = useCallback(
    (id: string) => {
      openNoteInStore(id);
      setViewingNoteId(id);
    },
    [openNoteInStore],
  );

  const viewingNote = useMemo(
    () => notes.find((n) => n.id === viewingNoteId) ?? null,
    [notes, viewingNoteId],
  );

  const closeViewNote = useCallback(() => {
    setViewingNoteId(null);
  }, []);

  return {
    notes,
    filteredNotes,
    search,
    setSearch,
    sort,
    setSort,
    editingNote,
    isModalOpen,
    openAddModal,
    openEditModal,
    closeModal,
    isDeleteDialogOpen,
    deletingNoteId,
    openDeleteDialog,
    closeDeleteDialog,
    addNote,
    updateNote,
    deleteNote,
    openNote,
    viewingNote,
    closeViewNote,
  };
}
