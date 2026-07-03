"use client";

import { type ReactNode } from "react";
import { Sidebar } from "./sidebar";
import { TopNav } from "./top-nav";
import { BottomNav } from "./bottom-nav";
import { cn } from "@/lib/utils";
import { useSidebar } from "@/lib/contexts/sidebar-context";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { collapsed } = useSidebar();

  return (
    <div className="relative min-h-screen bg-background">
      <Sidebar />
      <div
        className={cn(
          "flex flex-col min-h-screen transition-all duration-200",
          "lg:pl-64",
          collapsed && "lg:pl-16",
        )}
      >
        <TopNav />
        {children}
      </div>
      <BottomNav />
    </div>
  );
}
