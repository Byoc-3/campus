"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { GraduationCap, Moon, Sun, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
  showBack?: boolean;
}

export function AuthLayout({ children, title, subtitle, showBack }: AuthLayoutProps) {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      {/* Left Panel — Branding & Illustration */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-primary/[0.03] via-card to-primary/[0.02] px-6 py-8 lg:w-1/2 lg:px-12 lg:py-10 xl:w-3/5">
        <div className="absolute right-0 top-0 size-[500px] -translate-y-1/3 translate-x-1/4 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 size-[300px] -translate-x-1/4 translate-y-1/4 rounded-full bg-primary/5 blur-3xl" />

        <div className="relative">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Go to home page">
            <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <GraduationCap className="size-5" />
            </div>
            <span className="text-lg font-semibold tracking-tight text-foreground">
              Campus Brain
            </span>
          </Link>
        </div>

        <div className="relative hidden lg:block">
          <div className="mx-auto max-w-md">
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Your semester, intelligently organized
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Track assignments, manage your timetable, prepare for exams, and
              get daily study plans tailored to your workload — all in one place.
            </p>

            <div className="mt-10 grid gap-4">
              {[
                { value: "10k+", label: "Active students" },
                { value: "50k+", label: "Tasks tracked" },
                { value: "95%", label: "Satisfaction rate" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center gap-4 rounded-xl border border-border/50 bg-card/50 p-4 backdrop-blur-sm"
                >
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                    <div className="size-2 rounded-full bg-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Abstract dashboard preview */}
            <div className="mt-10 overflow-hidden rounded-xl border border-border/60 bg-card shadow-sm">
              <div className="flex items-center gap-1.5 border-b border-border/60 px-4 py-2.5">
                <div className="size-2.5 rounded-full bg-error/80" />
                <div className="size-2.5 rounded-full bg-warning/80" />
                <div className="size-2.5 rounded-full bg-success/80" />
                <span className="ml-2 text-xs text-muted-foreground">Dashboard Preview</span>
              </div>
              <div className="space-y-3 p-4">
                <div className="flex gap-3">
                  <div className="h-8 flex-1 rounded-lg bg-primary/10" />
                  <div className="h-8 w-20 rounded-lg bg-primary/10" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="h-20 rounded-lg bg-primary/5" />
                  <div className="h-20 rounded-lg bg-primary/5" />
                </div>
                <div className="h-12 rounded-lg bg-primary/5" />
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden text-xs text-muted-foreground lg:block">
          &copy; {new Date().getFullYear()} Campus Brain. All rights reserved.
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="flex flex-1 flex-col px-4 py-6 sm:px-6 lg:px-12 lg:py-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {showBack && (
              <Button
                variant="ghost"
                size="icon"
                asChild
                aria-label="Go back"
              >
                <Link href="/login">
                  <ArrowLeft className="size-4" />
                </Link>
              </Button>
            )}
          </div>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            aria-label="Toggle theme"
          >
            <Sun className="size-4 hidden dark:block" />
            <Moon className="size-4 block dark:hidden" />
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center py-8">
          <div className="w-full max-w-sm">
            <div className="mb-8 text-center lg:text-left">
              <h1 className="text-2xl font-bold tracking-tight text-foreground">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
              )}
            </div>
            {children}
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground lg:hidden">
          &copy; {new Date().getFullYear()} Campus Brain
        </p>
      </div>
    </div>
  );
}
