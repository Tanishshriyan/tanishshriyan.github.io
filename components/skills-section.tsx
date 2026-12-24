"use client";

import { motion } from "motion/react";
import { skillCategories } from "@/lib/site";
import { useReducedMotion } from "@/lib/hooks";

export function SkillsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative border-t border-[var(--line)] bg-[var(--surface)]/55 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-16">
          <div>
            <p className="font-mono-label text-[11px] text-[var(--accent)]">
              03 / Skills
            </p>
            <h2
              id="skills-heading"
              className="font-display mt-3 text-[clamp(2.1rem,4.6vw,3.4rem)] font-medium leading-[1.04] tracking-[-0.025em] text-[var(--ink)]"
            >
              A focused toolkit for{" "}
              <span className="italic text-[var(--accent)]">building.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
              Languages, models, web frameworks, and security utilities used to
              move from question to working prototype.
            </p>
          </div>

          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.5,
                  delay: reducedMotion ? 0 : index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group grid gap-4 py-6 transition-colors sm:grid-cols-[220px_1fr] sm:items-center sm:gap-6 sm:py-7"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[11px] text-[var(--accent)]/80">
                    {category.index}
                  </span>
                  <h3 className="text-[15px] font-medium tracking-[-0.01em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                    {category.title}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2" aria-label={category.title}>
                  {category.items.map((skill) => (
                    <motion.li
                      key={skill}
                      whileHover={reducedMotion ? undefined : { y: -2 }}
                      transition={{ type: "spring", stiffness: 420, damping: 26 }}
                      className="rounded-full border border-[var(--line-strong)] bg-[var(--bg)]/70 px-3.5 py-1.5 font-mono text-[11.5px] text-[var(--ink)]/90 transition-colors hover:border-[var(--accent)]/55 hover:bg-[var(--accent)]/[0.08] hover:text-[var(--accent)]"
                    >
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
