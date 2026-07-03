"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "Is Campus Brain really free?",
    a: "Yes. The Free plan includes all core features — assignment tracking, timetable, exam countdowns, daily planner, and notifications. There are no time limits or hidden fees.",
  },
  {
    q: "Which universities are supported?",
    a: "Campus Brain works with any university. You can manually enter your courses, timetable, and assignments. Integration with specific university portals is on our roadmap.",
  },
  {
    q: "Can I access Campus Brain offline?",
    a: "Yes. Your data is cached locally, so you can view your schedule and assignments even without an internet connection. Changes sync when you're back online.",
  },
  {
    q: "How does the daily planner work?",
    a: "The planner analyzes your class timetable, pending assignments, exam dates, and free time to generate an optimal daily schedule. It prioritizes urgent tasks and suggests study blocks during free periods.",
  },
  {
    q: "Is my data secure?",
    a: "Absolutely. Your data is encrypted in transit and at rest. We follow industry best practices for security and never share your personal information with third parties.",
  },
  {
    q: "Can I use it on my phone?",
    a: "Campus Brain is fully responsive and works great on mobile browsers. A native mobile app is in development.",
  },
  {
    q: "How do I get started?",
    a: "Create a free account, add your courses and timetable, input your assignments and exam dates, and your dashboard will be ready in minutes. No credit card required.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="border-y border-border/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-primary">
            FAQ</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to know about Campus Brain.
          </p>
        </motion.div>

        <div className="mx-auto mt-16 max-w-3xl divide-y divide-border">
          {faqs.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between py-5 text-left transition-colors hover:text-foreground"
                aria-expanded={openIndex === i}
              >
                <span className="text-sm font-medium text-foreground sm:text-base">
                  {faq.q}
                </span>
                <ChevronDown
                  className={cn(
                    "ml-4 size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                    openIndex === i && "rotate-180",
                  )}
                />
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="pb-5 text-sm leading-relaxed text-muted-foreground">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
