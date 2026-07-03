import { PageHeader } from "@/components/ui/page-header";
import { MainContent } from "@/components/layout/main-content";
import { EmptyState } from "@/components/ui/empty-state";

export default function ProfilePage() {
  return (
    <MainContent>
      <PageHeader
        title="Profile"
        description="Manage your account settings"
      />
      <EmptyState
        title="Profile page"
        description="Your profile details will appear here."
      />
    </MainContent>
  );
}
