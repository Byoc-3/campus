"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Chioma O.",
    role: "Computer Science, University of Lagos",
    content:
      "Campus Brain completely transformed how I manage my semester. The daily planner is a lifesaver during exam periods. I went from missing deadlines to staying weeks ahead.",
    rating: 5,
  },
  {
    name: "David A.",
    role: "Mechanical Engineering, OAU",
    content:
      "I used to juggle Google Calendar, a notebook, and sticky notes. Now everything is in one place. The assignment tracking alone saved me from failing two courses.",
    rating: 5,
  },
  {
    name: "Temitope F.",
    role: "Medicine & Surgery, UI",
    content:
      "The study recommendations are surprisingly accurate. It factors in my free time, exam dates, and assignment deadlines to suggest what to work on. Game changer.",
    rating: 5,
  },
  {
    name: "Emeka N.",
    role: "Business Administration, UNN",
    content:
      "I was skeptical at first, but after one semester using Campus Brain, I can't imagine going back. The notifications keep me accountable and the dashboard is beautiful.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="border-y border-border/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-medium uppercase tracking-widest text-primary">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Loved by students across Nigeria
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Hear from students who transformed their academic experience.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex flex-col rounded-xl border border-border bg-card p-6"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="size-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
                &ldquo;{t.content}&rdquo;
              </p>
              <div className="mt-6 border-t border-border/50 pt-4">
                <p className="text-sm font-semibold text-foreground">
                  {t.name}
                </p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
