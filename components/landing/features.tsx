"use client";

import { motion } from "framer-motion";
import {
  ClipboardList,
  Calendar,
  CalendarCheck,
  FileText,
  Brain,
  Bell,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

const features: Feature[] = [
  {
    icon: ClipboardList,
    title: "Assignment Tracking",
    description:
      "Track deadlines, priorities, and progress across all your courses in one place. Never miss a due date again.",
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    icon: CalendarCheck,
    title: "Daily Planner",
    description:
      "Get an intelligent daily schedule that balances classes, study blocks, and free time based on your workload.",
    color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    icon: Calendar,
    title: "Smart Timetable",
    description:
      "Import or build your class timetable. Campus Brain automatically organizes your week around your commitments.",
    color: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
  {
    icon: FileText,
    title: "Exam Management",
    description:
      "Track exam dates, count down the days, and get revision reminders before it's too late.",
    color: "bg-rose-500/10 text-rose-600 dark:text-rose-400",
  },
  {
    icon: Brain,
    title: "Academic Intelligence",
    description:
      "Get personalized study suggestions, conflict detection, and workload insights powered by your own data.",
    color: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    description:
      "Receive timely reminders for upcoming deadlines, exam alerts, and daily plan notifications.",
    color: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-primary">
            Features
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need to stay on top of your semester
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Six integrated tools that work together to keep you organized,
            focused, and ahead of deadlines.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:shadow-md hover:border-foreground/10"
              >
                <div
                  className={cn(
                    "flex size-11 items-center justify-center rounded-lg transition-colors",
                    feature.color,
                  )}
                >
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
