"use client";

import { Globe, Apple } from "lucide-react";
import { Button } from "@/components/ui/button";

interface OAuthButtonsProps {
  loading?: boolean;
}

export function OAuthButtons({ loading }: OAuthButtonsProps) {
  return (
    <div className="flex flex-col gap-2">
      <Button
        variant="outline"
        size="lg"
        className="w-full"
        disabled={loading}
        leftIcon={<Globe className="size-4" />}
        aria-label="Continue with Google"
      >
        Continue with Google
      </Button>
      <Button
        variant="outline"
        size="lg"
        className="w-full"
        disabled={loading}
        leftIcon={<Apple className="size-4" />}
        aria-label="Continue with Apple"
      >
        Continue with Apple
      </Button>
    </div>
  );
}
