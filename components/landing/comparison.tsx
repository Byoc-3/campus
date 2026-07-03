"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const comparisons = [
  {
    feature: "Unified dashboard",
    campusBrain: true,
    paper: false,
    scattered: false,
    manual: false,
  },
  {
    feature: "Auto-generated daily plan",
    campusBrain: true,
    paper: false,
    scattered: false,
    manual: false,
  },
  {
    feature: "Deadline reminders",
    campusBrain: true,
    paper: false,
    scattered: true,
    manual: false,
  },
  {
    feature: "Study recommendations",
    campusBrain: true,
    paper: false,
    scattered: false,
    manual: false,
  },
  {
    feature: "Exam countdowns",
    campusBrain: true,
    paper: false,
    scattered: false,
    manual: false,
  },
  {
    feature: "Works offline",
    campusBrain: true,
    paper: true,
    scattered: false,
    manual: true,
  },
  {
    feature: "Syncs across devices",
    campusBrain: true,
    paper: false,
    scattered: false,
    manual: false,
  },
];

const columns = [
  { key: "campusBrain" as const, label: "Campus Brain", highlight: true },
  { key: "paper" as const, label: "Paper Planners" },
  { key: "scattered" as const, label: "Scattered Apps" },
  { key: "manual" as const, label: "Manual Reminders" },
];

export function Comparison() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-primary">
            Why Campus Brain
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            The smarter way to manage your semester
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Stop juggling paper, spreadsheets, and calendar apps. Everything
            works together in one place.
          </p>
        </motion.div>

        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-border">
                <th className="pb-4 text-left text-sm font-medium text-muted-foreground">
                  Feature
                </th>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className={cn(
                      "pb-4 text-center text-sm font-semibold",
                      col.highlight && "text-primary",
                    )}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisons.map((row, i) => (
                <motion.tr
                  key={row.feature}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="border-b border-border/50 last:border-0"
                >
                  <td className="py-4 pr-4 text-sm text-foreground">
                    {row.feature}
                  </td>
                  {columns.map((col) => {
                    const value = row[col.key];
                    return (
                      <td
                        key={col.key}
                        className={cn(
                          "py-4 text-center",
                          col.highlight && "bg-primary/[0.03]",
                        )}
                      >
                        {value ? (
                          <Check
                            className={cn(
                              "mx-auto size-4",
                              col.highlight
                                ? "text-primary"
                                : "text-emerald-500",
                            )}
                          />
                        ) : (
                          <X className="mx-auto size-4 text-muted-foreground/40" />
                        )}
                      </td>
                    );
                  })}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
