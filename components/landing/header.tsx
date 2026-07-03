"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, GraduationCap, Moon, Sun, Loader2 } from "lucide-react";
import { useTheme } from "next-themes";
import { useAuth } from "@/features/auth/hooks/use-auth-context";
import { useUserStore } from "@/store/user-store";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const { isAuthenticated, isInitializing } = useAuth();
  const onboardingCompleted = useUserStore((s) => s.onboardingCompleted);
  const hydrated = useUserStore((s) => s.hydrated);

  const isLoading = isInitializing || !hydrated;
  const getStartedHref = !isAuthenticated
    ? "/signup"
    : onboardingCompleted
      ? "/dashboard"
      : "/onboarding";
  const signInHref = !isAuthenticated ? "/login" : "/dashboard";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCap className="size-4" />
          </div>
          <span className="text-lg font-semibold tracking-tight">Campus Brain</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            aria-label="Toggle theme"
          >
            <Sun className="size-4 hidden dark:block" />
            <Moon className="size-4 block dark:hidden" />
          </button>
          <Link
            href={signInHref}
            className={cn(
              "inline-flex h-9 items-center justify-center rounded-lg px-4 text-sm font-medium transition-colors",
              isLoading
                ? "pointer-events-none text-muted-foreground"
                : "text-foreground hover:bg-accent hover:text-accent-foreground",
            )}
          >
            {isLoading ? <Loader2 className="size-4 animate-spin" /> : "Sign In"}
          </Link>
          <Link
            href={getStartedHref}
            className={cn(
              "inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground shadow-xs transition-colors hover:bg-primary/90",
              isLoading && "pointer-events-none opacity-60",
            )}
          >
            {isLoading ? <Loader2 className="size-4 animate-spin" /> : "Get Started"}
          </Link>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            aria-label="Toggle theme"
          >
            <Sun className="size-4 hidden dark:block" />
            <Moon className="size-4 block dark:hidden" />
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-border/50 md:hidden"
          >
            <nav className="flex flex-col gap-1 px-4 py-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
              <hr className="my-2 border-border/50" />
              <Link
                href={signInHref}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  isLoading
                    ? "pointer-events-none text-muted-foreground"
                    : "text-foreground hover:bg-accent",
                )}
              >
                {isLoading ? <Loader2 className="size-4 animate-spin" /> : "Sign In"}
              </Link>
              <Link
                href={getStartedHref}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "mt-1 inline-flex items-center justify-center rounded-lg bg-primary px-3 py-2.5 text-sm font-medium text-primary-foreground shadow-xs transition-colors hover:bg-primary/90",
                  isLoading && "pointer-events-none opacity-60",
                )}
              >
                {isLoading ? <Loader2 className="size-4 animate-spin" /> : "Get Started"}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
