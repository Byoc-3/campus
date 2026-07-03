"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { NextAction } from "../types";

interface NextBestActionProps {
  action: NextAction;
  className?: string;
}

export function NextBestAction({ action, className }: NextBestActionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.25 }}
      className={cn("relative overflow-hidden rounded-xl border border-primary/20 bg-gradient-to-br from-primary/5 via-card to-secondary/50 p-5 sm:p-6 shadow-sm", className)}
    >
      <div className="absolute right-0 top-0 size-32 translate-x-8 -translate-y-8 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-0 left-0 size-24 -translate-x-6 translate-y-6 rounded-full bg-primary/5 blur-3xl" />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="size-4" />
            </div>
            <span className="text-xs font-medium uppercase tracking-wider text-primary">
              Next Best Action
            </span>
          </div>
          <h2 className="text-xl font-semibold text-foreground sm:text-2xl">
            {action.title}
          </h2>
          <p className="max-w-xl text-sm text-muted-foreground">
            {action.description}
          </p>
          <div className="flex items-center gap-3 pt-1">
            <Badge variant="warning" size="sm">
              Due {action.deadline}
            </Badge>
            {action.course && (
              <span className="text-xs text-muted-foreground">{action.course}</span>
            )}
          </div>
        </div>
        <div className="shrink-0">
          <Button size="lg" className="gap-1.5">
            Continue <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
