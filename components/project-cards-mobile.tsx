"use client";

import { useRef, useState } from "react";
import type { ProjectSpread } from "@/lib/site";
import { ProjectPlaceholder } from "@/components/project-placeholder";

export function ProjectCardsMobile({ projects }: { projects: ProjectSpread[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el || el.clientWidth === 0) return;
    const cardStep = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 16
      : el.clientWidth;
    const idx = Math.round(el.scrollLeft / cardStep);
    setActiveIndex(Math.max(0, Math.min(projects.length - 1, idx)));
  };

  const scrollTo = (idx: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.children[idx] as HTMLElement | undefined;
    if (card) {
      el.scrollTo({ left: card.offsetLeft - 20, behavior: "smooth" });
    }
  };

  return (
    <div>
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Swipeable project cards"
      >
        {projects.map((project) => (
          <article
            key={project.slug}
            className="flex w-[86vw] max-w-[340px] shrink-0 snap-center flex-col justify-between rounded-2xl border border-[var(--line-strong)] bg-[var(--surface)] p-5"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent)]">
                  {project.number} / {project.category}
                </span>
                {project.status && (
                  <span className="rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/12 px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.08em] text-[var(--accent)]">
                    {project.status}
                  </span>
                )}
              </div>

              <ProjectPlaceholder project={project} compact />

              <h3 className="font-display mt-4 text-2xl font-medium tracking-[-0.02em] text-[var(--ink)]">
                {project.title}
              </h3>

              <div className="mt-3 space-y-2.5 text-[13px] leading-[1.6]">
                <div>
                  <span className="font-mono-label text-[9.5px] text-[var(--accent)]">
                    Problem
                  </span>
                  <p className="mt-0.5 text-[var(--muted)]">{project.problem}</p>
                </div>
                <div>
                  <span className="font-mono-label text-[9.5px] text-[var(--accent)]">
                    What I Built
                  </span>
                  <p className="mt-0.5 text-[var(--ink)]/90">{project.built}</p>
                </div>
                {project.limitations && (
                  <div className="rounded-lg border border-amber-400/25 bg-amber-500/[0.06] px-3 py-2">
                    <span className="font-mono-label text-[9px] text-amber-300">
                      Prototype Limitations
                    </span>
                    <p className="mt-0.5 text-[12px] leading-[1.5] text-amber-100/80">
                      {project.limitations}
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-5 border-t border-[var(--line)] pt-3.5">
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-[var(--line-strong)] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.06em] text-[var(--muted)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-3.5 flex flex-wrap gap-4">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--accent)]"
                  >
                    {link.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination dots & counter */}
      <div className="mt-3 flex items-center justify-between px-1">
        <div className="flex items-center gap-2" role="tablist" aria-label="Project slides">
          {projects.map((project, idx) => (
            <button
              key={project.slug}
              type="button"
              role="tab"
              aria-selected={activeIndex === idx}
              aria-label={`Show ${project.title}`}
              onClick={() => scrollTo(idx)}
              className={`h-1.5 rounded-full transition-all ${
                activeIndex === idx
                  ? "w-6 bg-[var(--accent)]"
                  : "w-1.5 bg-[var(--line-strong)]"
              }`}
            />
          ))}
        </div>
        <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--muted)]">
          {activeIndex + 1} / {projects.length} · Swipe
        </span>
      </div>
    </div>
  );
}
