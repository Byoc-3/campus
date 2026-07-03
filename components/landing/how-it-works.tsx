"use client";

import { motion } from "framer-motion";
import { UserPlus, CalendarDays, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    icon: UserPlus,
    title: "Create Your Account",
    description:
      "Sign up in under a minute. Connect your student info and customize your preferences.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: CalendarDays,
    title: "Set Up Your Semester",
    description:
      "Add your courses, class timetable, assignments, and exam dates. Import or enter them manually.",
    color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    icon: LayoutDashboard,
    title: "Stay Organized",
    description:
      "Your personalized dashboard is ready. Get daily plans, deadline alerts, and study recommendations automatically.",
    color: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-primary">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Get started in three simple steps
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From zero to fully organized in less than five minutes.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative text-center"
              >
                {i < steps.length - 1 && (
                  <div className="absolute left-[60%] top-8 hidden h-px w-[80%] bg-border md:block" />
                )}
                <div
                  className={cn(
                    "mx-auto flex size-16 items-center justify-center rounded-2xl",
                    step.color,
                  )}
                >
                  <Icon className="size-7" />
                </div>
                <div className="mt-4 inline-flex size-7 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground">
                  {i + 1}
                </div>
                <h3 className="mt-3 text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
