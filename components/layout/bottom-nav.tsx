"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { bottomNavItems } from "@/constants/navigation";

export function BottomNav() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "#") return false;
    return pathname.startsWith(href);
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-30 flex h-16 items-center justify-around border-t border-border bg-background/80 backdrop-blur-md lg:hidden"
      aria-label="Bottom navigation"
    >
      {bottomNavItems.map((item) => {
        const active = isActive(item.href);
        const Icon = item.icon;

        if (item.href === "#") {
          return (
            <button
              key={item.label}
              className={cn(
                "flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 transition-colors",
                "text-muted-foreground",
              )}
              aria-label={item.label}
            >
              <Icon className="size-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 transition-colors relative",
              active
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
            aria-label={item.label}
            aria-current={active ? "page" : undefined}
          >
            {active && (
              <span className="absolute -top-0.5 h-0.5 w-6 rounded-full bg-primary" />
            )}
            <Icon className="size-5" />
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
