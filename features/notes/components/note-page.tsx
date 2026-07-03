"use client";

import { Plus } from "lucide-react";
import { useNotes } from "../hooks/use-notes";
import { NoteCard } from "./note-card";
import { NoteModal } from "./note-modal";
import { NoteDeleteDialog } from "./note-delete-dialog";
import { NoteSearch } from "./note-search";
import { NoteSort } from "./note-sort";
import { NoteEmptyStates } from "./note-empty-states";
import { NoteViewModal } from "./note-view-modal";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
import { PageHeader } from "@/components/ui/page-header";
import type { NoteFormData } from "../types";

export function NotesPage() {
  const {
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
    openDeleteDialog,
    closeDeleteDialog,
    addNote,
    updateNote,
    deleteNote,
    openNote,
    viewingNote,
    closeViewNote,
  } = useNotes();

  const handleAddNote = (data: NoteFormData) => addNote(data);

  const handleEditNote = (data: NoteFormData) => {
    if (editingNote) updateNote(editingNote.id, data);
  };

  const isSearching = search.trim().length > 0;
  const hasResults = filteredNotes.length > 0;
  const isEmpty = !hasResults && !isSearching;
  const noSearchResults = isSearching && !hasResults;

  return (
    <div className="flex flex-col gap-5 sm:gap-6">
      <PageHeader
        title="Notes"
        description="Organize your study materials"
      />

      <NoteSearch value={search} onChange={setSearch} />
      <NoteSort sort={sort} onSortChange={setSort} />

      {isEmpty && <NoteEmptyStates variant="empty" />}
      {noSearchResults && <NoteEmptyStates variant="search" />}

      {hasResults && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredNotes.map((note, i) => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={openEditModal}
              onDelete={openDeleteDialog}
              onOpen={openNote}
              index={i}
            />
          ))}
        </div>
      )}

      <FloatingActionButton
        icon={<Plus className="size-6" />}
        label="Add note"
        onClick={openAddModal}
      />

      <NoteModal
        open={isModalOpen}
        onClose={closeModal}
        onSubmit={editingNote ? handleEditNote : handleAddNote}
        editingNote={editingNote}
      />

      <NoteDeleteDialog
        open={isDeleteDialogOpen}
        onClose={closeDeleteDialog}
        onConfirm={deleteNote}
      />

      {viewingNote && (
        <NoteViewModal
          note={viewingNote}
          open={!!viewingNote}
          onClose={closeViewNote}
        />
      )}
    </div>
  );
}
