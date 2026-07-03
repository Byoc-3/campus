"use client";

import { GraduationCap, Menu, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/lib/contexts/sidebar-context";
import { ThemeToggle } from "./theme-toggle";
import { UserMenu } from "./user-menu";
import { ReminderBell } from "@/features/notification-engine/components/reminder-bell";

export function TopNav() {
  const { toggleMobile, collapsed } = useSidebar();

  return (
    <header
      className={cn(
        "sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-border bg-background/80 backdrop-blur-md px-4",
        "lg:pl-4",
      )}
    >
      <button
        onClick={toggleMobile}
        className="flex size-8 items-center justify-center rounded-lg hover:bg-accent transition-colors lg:hidden"
        aria-label="Toggle navigation menu"
      >
        <Menu className="size-4" />
      </button>

      <div className="flex items-center gap-2 lg:hidden">
        <div className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <GraduationCap className="size-3.5" />
        </div>
        <span className="text-sm font-semibold">Campus Brain</span>
      </div>

      <div className="hidden sm:flex relative flex-1 max-w-md ml-4">
        <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          placeholder="Search..."
          className={cn(
            "h-9 w-full rounded-lg border border-input bg-transparent pl-9 pr-3 text-sm shadow-xs",
            "text-foreground placeholder:text-muted-foreground",
            "hover:border-foreground/20",
            "focus:outline-none focus:border-ring focus:ring-1 focus:ring-ring",
            "transition-all duration-150",
          )}
          aria-label="Global search"
        />
        <kbd className="absolute right-2.5 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground sm:flex">
          <span>⌘</span>K
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <ThemeToggle />
        <ReminderBell />

        <div className="ml-1.5">
          <UserMenu />
        </div>
      </div>
    </header>
  );
}
