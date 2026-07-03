import { SidebarProvider } from "@/lib/contexts/sidebar-context";
import { AppLayout } from "@/components/layout/app-layout";
import { OnboardingGuard } from "@/components/onboarding-guard";
import { NotificationInit } from "@/components/notification-init";
import { AuthGuard } from "@/features/auth/components/auth-guard";

export default function AppRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <OnboardingGuard>
        <SidebarProvider>
          <NotificationInit />
          <AppLayout>{children}</AppLayout>
        </SidebarProvider>
      </OnboardingGuard>
    </AuthGuard>
  );
}
