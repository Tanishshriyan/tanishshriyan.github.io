"use client";

import { motion } from "motion/react";
import { education } from "@/lib/site";
import { useReducedMotion } from "@/lib/hooks";

export function EducationSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative border-t border-[var(--line)] bg-[var(--bg)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-16">
          <div>
            <p className="font-mono-label text-[11px] text-[var(--accent)]">
              04 / Education
            </p>
            <h2
              id="education-heading"
              className="font-display mt-3 text-[clamp(1.9rem,4vw,2.8rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[var(--ink)]"
            >
              Academic foundation.
            </h2>
          </div>

          <ol className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {education.map((entry, idx) => (
              <motion.li
                key={entry.degree}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.45,
                  delay: reducedMotion ? 0 : idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="grid gap-2 py-5 sm:grid-cols-[150px_1fr] sm:items-baseline sm:gap-6 sm:py-6"
              >
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--muted)]">
                  {entry.status === "Ongoing" && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]"
                      aria-hidden="true"
                    />
                  )}
                  <time>{entry.period}</time>
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[16px] font-medium text-[var(--ink)]">
                      {entry.degree}
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--faint)]">
                      {entry.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {entry.institution}
                  </p>
                  <p className="mt-1 font-mono text-[11.5px] text-[var(--accent)]/90">
                    {entry.detail}
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
