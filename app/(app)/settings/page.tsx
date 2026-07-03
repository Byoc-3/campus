import { PageHeader } from "@/components/ui/page-header";
import { MainContent } from "@/components/layout/main-content";
import { NotificationPreferences } from "@/features/notification-engine/components/notification-preferences";

export default function SettingsPage() {
  return (
    <MainContent>
      <PageHeader
        title="Settings"
        description="Customize your experience"
      />
      <NotificationPreferences />
    </MainContent>
  );
}
