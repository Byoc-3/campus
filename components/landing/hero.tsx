"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <Badge variant="outline" className="mb-6 px-3 py-1 text-xs font-medium">
              🎓 All-in-one academic platform
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Your academic life,
              <br />
              <span className="text-primary">organized.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Campus Brain brings your assignments, timetable, exams, and study
              plan into one intelligent dashboard. Stop juggling tabs — start
              focusing on what matters.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-base font-medium text-primary-foreground shadow-xs transition-colors hover:bg-primary/90"
              >
                Get Started Free
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="#"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-border bg-transparent px-6 text-base font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <Play className="size-4" />
                Watch Demo
              </Link>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">
              No credit card required &middot; Free forever
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
              <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
                <div className="size-2.5 rounded-full bg-red-500" />
                <div className="size-2.5 rounded-full bg-yellow-500" />
                <div className="size-2.5 rounded-full bg-green-500" />
                <div className="ml-4 rounded-md bg-muted px-3 py-1 text-xs text-muted-foreground">
                  campusbrain.app
                </div>
              </div>
              <div className="bg-gradient-to-br from-card to-muted/30 p-1">
                <div className="grid grid-cols-3 gap-3 p-4">
                  <div className="col-span-2 space-y-3">
                    <div className="h-3 w-24 rounded-full bg-muted" />
                    <div className="space-y-2">
                      <div className="h-12 rounded-lg bg-primary/10" />
                      <div className="h-12 rounded-lg bg-primary/10" />
                      <div className="h-12 rounded-lg bg-primary/10" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="h-3 w-16 rounded-full bg-muted" />
                    <div className="space-y-2">
                      <div className="h-20 rounded-lg bg-primary/5" />
                      <div className="h-20 rounded-lg bg-primary/5" />
                    </div>
                  </div>
                </div>
                <div className="border-t border-border px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-lg bg-primary/15" />
                    <div className="flex-1 space-y-1.5">
                      <div className="h-2.5 w-3/4 rounded-full bg-muted" />
                      <div className="h-2 w-1/2 rounded-full bg-muted" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 -z-10 h-48 w-48 rounded-full bg-primary/10 blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
