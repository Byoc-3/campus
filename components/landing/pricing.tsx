"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for getting started with the basics.",
    features: [
      "Assignment tracking",
      "Class timetable",
      "Exam countdowns",
      "Daily planner",
      "Email notifications",
      "CGPA calculator",
    ],
    cta: "Get Started Free",
    href: "/",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "—",
    description: "Advanced features for power users.",
    features: [
      "Everything in Free",
      "AI study recommendations",
      "Advanced analytics",
      "Priority support",
      "Custom study blocks",
      "Data export",
    ],
    cta: "Coming Soon",
    href: "#",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "—",
    description: "For universities and institutions.",
    features: [
      "Everything in Pro",
      "Bulk student accounts",
      "Admin dashboard",
      "API access",
      "Dedicated support",
      "Custom integrations",
    ],
    cta: "Contact Us",
    href: "#",
    highlighted: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-primary">
            Pricing
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Free for every student
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            No hidden fees. No trials. Start organizing your semester today.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={cn(
                "relative flex flex-col rounded-2xl border p-8",
                tier.highlighted
                  ? "border-primary/30 bg-primary/[0.03] shadow-md"
                  : "border-border bg-card",
              )}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                  Most Popular
                </div>
              )}
              <p className="text-lg font-semibold text-foreground">{tier.name}</p>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-bold tracking-tight text-foreground">
                  {tier.price}
                </span>
                <span className="text-sm text-muted-foreground">/month</span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                {tier.description}
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {tier.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={tier.href}
                className={cn(
                  "mt-8 inline-flex w-full items-center justify-center gap-2 rounded-lg px-6 py-2.5 text-sm font-medium transition-colors",
                  tier.highlighted
                    ? "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90"
                    : "border border-border bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground",
                )}
              >
                {tier.cta}
                {!tier.highlighted && <ArrowRight className="size-4" />}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
