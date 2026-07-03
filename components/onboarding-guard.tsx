"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/user-store";
import { Spinner } from "@/components/ui/spinner";

export function OnboardingGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const onboardingCompleted = useUserStore((s) => s.onboardingCompleted);
  const hydrated = useUserStore((s) => s.hydrated);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (hydrated) {
      if (!onboardingCompleted) {
        router.replace("/onboarding");
      } else {
        setChecked(true);
      }
    }
  }, [hydrated, onboardingCompleted, router]);

  if (!checked) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <Spinner />
      </div>
    );
  }

  return <>{children}</>;
}
