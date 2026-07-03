import { NotesPage } from "@/features/notes/components/note-page";
import { MainContent } from "@/components/layout/main-content";

export default function NotesRoute() {
  return (
    <MainContent>
      <NotesPage />
    </MainContent>
  );
}
