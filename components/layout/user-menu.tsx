"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Settings, User } from "lucide-react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useAuth } from "@/features/auth/hooks/use-auth-context";
import { useUserStore } from "@/store/user-store";
import { Avatar } from "@/components/ui/avatar";

export function UserMenu() {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const displayName = useUserStore((s) => s.name) || user?.user_metadata?.full_name || user?.email || "User";
  const email = user?.email ?? "";
  const initials = displayName
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
  const userStoreReset = useUserStore((s) => s.reset);

  const handleSignOut = useCallback(async () => {
    await signOut();
    userStoreReset();
    router.replace("/");
  }, [signOut, userStoreReset, router]);

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          className="flex items-center rounded-lg transition-colors hover:bg-accent"
          aria-label="User menu"
        >
          <Avatar
            size="sm"
            fallback={initials || "U"}
            alt={displayName}
            className="cursor-pointer"
          />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={8}
          className="z-50 w-56 rounded-xl border border-border bg-card py-1 shadow-lg"
        >
          <div className="px-3 py-2.5 border-b border-border">
            <p className="text-sm font-medium text-foreground truncate">{displayName}</p>
            {email && (
              <p className="text-xs text-muted-foreground truncate mt-0.5">{email}</p>
            )}
          </div>

          <DropdownMenu.Item asChild>
            <a
              href="/profile"
              className="flex items-center gap-2.5 px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent cursor-pointer outline-none"
            >
              <User className="size-4 text-muted-foreground" />
              Profile
            </a>
          </DropdownMenu.Item>

          <DropdownMenu.Item asChild>
            <a
              href="/settings"
              className="flex items-center gap-2.5 px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent cursor-pointer outline-none"
            >
              <Settings className="size-4 text-muted-foreground" />
              Settings
            </a>
          </DropdownMenu.Item>

          <DropdownMenu.Separator className="my-1 border-t border-border" />

          <DropdownMenu.Item asChild>
            <button
              onClick={handleSignOut}
              className="flex w-full items-center gap-2.5 px-3 py-2 text-sm text-foreground transition-colors hover:bg-accent cursor-pointer outline-none"
            >
              <LogOut className="size-4 text-muted-foreground" />
              Sign out
            </button>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
