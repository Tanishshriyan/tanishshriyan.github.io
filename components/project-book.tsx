"use client";

import { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import type { ProjectSpread } from "@/lib/site";
import { ProjectPlaceholder } from "@/components/project-placeholder";

interface FlipBookHandle {
  pageFlip: () => {
    flipNext: (corner?: "top" | "bottom") => void;
    flipPrev: (corner?: "top" | "bottom") => void;
    turnToPage: (pageNum: number) => void;
    getCurrentPageIndex: () => number;
    getPageCount: () => number;
  };
}

const Page = forwardRef<
  HTMLDivElement,
  { children: React.ReactNode; className?: string; density?: "hard" | "soft" }
>(function Page({ children, className = "", density = "soft" }, ref) {
  return (
    <div
      ref={ref}
      data-density={density}
      className={`book-page relative h-full w-full overflow-hidden border border-[var(--line-strong)] bg-[#0b1016] text-[var(--ink)] ${className}`}
    >
      {children}
    </div>
  );
});

export function ProjectBook({ projects }: { projects: ProjectSpread[] }) {
  const bookRef = useRef<FlipBookHandle | null>(null);
  const [pageIndex, setPageIndex] = useState(0);
  const totalPages = useMemo(() => projects.length * 2 + 2, [projects.length]);

  // Human-readable active spread label
  const activeProjectIndex =
    pageIndex === 0
      ? -1
      : pageIndex >= totalPages - 1
      ? projects.length
      : Math.floor((pageIndex - 1) / 2);

  const flipPrev = useCallback(() => {
    bookRef.current?.pageFlip()?.flipPrev();
  }, []);

  const flipNext = useCallback(() => {
    bookRef.current?.pageFlip()?.flipNext();
  }, []);

  const jumpToSpread = useCallback((projectIdx: number) => {
    // Page 0 = cover, Spread i starts at page (1 + i * 2)
    bookRef.current?.pageFlip()?.turnToPage(1 + projectIdx * 2);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) {
        return;
      }
      if (event.key === "ArrowRight") flipNext();
      if (event.key === "ArrowLeft") flipPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [flipNext, flipPrev]);

  return (
    <div className="flex flex-col items-center">
      {/* Quick-jump spread tabs */}
      <div
        role="tablist"
        aria-label="Jump to project spread"
        className="mb-7 flex flex-wrap items-center justify-center gap-2"
      >
        <button
          type="button"
          onClick={() => bookRef.current?.pageFlip()?.turnToPage(0)}
          className={`rounded-full border px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] transition-colors ${
            activeProjectIndex === -1
              ? "border-[var(--accent)]/60 bg-[var(--accent)]/15 text-[var(--accent)]"
              : "border-[var(--line)] bg-[var(--surface)]/70 text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
          }`}
        >
          Cover
        </button>
        {projects.map((project, idx) => (
          <button
            key={project.slug}
            type="button"
            role="tab"
            aria-selected={activeProjectIndex === idx}
            onClick={() => jumpToSpread(idx)}
            className={`rounded-full border px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.1em] transition-colors ${
              activeProjectIndex === idx
                ? "border-[var(--accent)]/60 bg-[var(--accent)]/15 text-[var(--accent)]"
                : "border-[var(--line)] bg-[var(--surface)]/70 text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--ink)]"
            }`}
          >
            {project.number} · {project.title}
          </button>
        ))}
      </div>

      {/* Flip book stage */}
      <div className="relative flex w-full justify-center py-2">
        <div
          className="relative mx-auto w-full max-w-[1040px] drop-shadow-[0_32px_60px_rgba(0,0,0,0.65)]"
          style={{ minHeight: "540px" }}
        >
          {/* @ts-expect-error react-pageflip types omit optional children/ref props cleanly */}
          <HTMLFlipBook
            ref={bookRef}
            width={500}
            height={540}
            size="stretch"
            minWidth={320}
            maxWidth={540}
            minHeight={440}
            maxHeight={600}
            maxShadowOpacity={0.55}
            showCover={true}
            mobileScrollSupport={false}
            useMouseEvents={true}
            flippingTime={720}
            drawShadow={true}
            className="mx-auto"
            onFlip={(e: { data: number }) => setPageIndex(e.data)}
          >
            {/* Front Cover */}
            <Page
              density="hard"
              className="rounded-r-xl border-[var(--accent)]/25 bg-[linear-gradient(155deg,#0f1a24_0%,#080c12_62%,#06080b_100%)] p-10"
            >
              <div className="flex h-full flex-col justify-between">
                <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  <span>Selected Works</span>
                  <span>Vol. 01</span>
                </div>

                <div>
                  <p className="font-mono-label text-[11px] text-[var(--faint)]">
                    Tanish Shriyan
                  </p>
                  <h3 className="font-display mt-3 text-5xl font-medium leading-[0.94] tracking-[-0.03em] text-[var(--ink)]">
                    Field
                    <span className="block italic text-[var(--accent)]">
                      Notebook.
                    </span>
                  </h3>
                  <p className="mt-5 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
                    Five documented engineering builds across cybersecurity,
                    machine learning, and agentic AI systems.
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[var(--line-strong)] pt-4 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--muted)]">
                  <span>Click or turn page</span>
                  <span className="text-[var(--accent)]">→</span>
                </div>
              </div>
            </Page>

            {/* Project two-page spreads */}
            {projects.flatMap((project) => [
              // Left Page: Screenshot / Temporary Placeholder
              <Page
                key={`${project.slug}-left`}
                className="border-r-black/60 bg-[linear-gradient(90deg,#0c1219_0%,#0a0f15_92%,#05070a_100%)] p-7"
              >
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--accent)]">
                      {project.number} / {project.category}
                    </span>
                    {project.status && (
                      <span className="rounded-full border border-[var(--accent)]/45 bg-[var(--accent)]/12 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[var(--accent)]">
                        {project.status}
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-h-0">
                    <ProjectPlaceholder project={project} />
                  </div>

                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--faint)]">
                    {project.title} · Visual Plate
                  </p>
                </div>
              </Page>,

              // Right Page: Narrative, Problem, Built, Limitations, Tech, Links
              <Page
                key={`${project.slug}-right`}
                className="border-l-white/[0.04] bg-[linear-gradient(270deg,#0c1219_0%,#0a0f15_92%,#05070a_100%)] p-7"
              >
                <div className="flex h-full flex-col justify-between gap-4 overflow-y-auto">
                  <div>
                    <h3 className="font-display text-3xl font-medium leading-[1.04] tracking-[-0.025em] text-[var(--ink)]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-[12.5px] leading-relaxed text-[var(--muted)]">
                      {project.subtitle}
                    </p>

                    <div className="mt-4 space-y-3 border-t border-[var(--line)] pt-3.5 text-[12.5px] leading-[1.58]">
                      <div>
                        <h4 className="font-mono-label text-[9.5px] text-[var(--accent)]">
                          Problem
                        </h4>
                        <p className="mt-1 text-[var(--muted)]">
                          {project.problem}
                        </p>
                      </div>

                      <div>
                        <h4 className="font-mono-label text-[9.5px] text-[var(--accent)]">
                          What I Built
                        </h4>
                        <p className="mt-1 text-[var(--ink)]/90">
                          {project.built}
                        </p>
                      </div>

                      {project.limitations && (
                        <div className="rounded-lg border border-amber-400/25 bg-amber-500/[0.06] px-3 py-2">
                          <h4 className="font-mono-label text-[9px] text-amber-300">
                            Prototype Limitations
                          </h4>
                          <p className="mt-1 text-[11.5px] leading-[1.5] text-amber-100/80">
                            {project.limitations}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-[var(--line)] pt-3">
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

                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--accent)] transition-opacity hover:opacity-80"
                        >
                          {link.label}
                          <span aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </Page>,
            ])}

            {/* Back Cover */}
            <Page
              density="hard"
              className="rounded-l-xl border-[var(--accent)]/25 bg-[linear-gradient(205deg,#0f1a24_0%,#080c12_62%,#06080b_100%)] p-10"
            >
              <div className="flex h-full flex-col justify-between text-right">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--faint)]">
                  End of Volume 01
                </span>
                <div>
                  <h3 className="font-display text-4xl font-medium tracking-[-0.02em] text-[var(--ink)]">
                    More builds in progress.
                  </h3>
                  <p className="ml-auto mt-4 max-w-xs text-sm leading-relaxed text-[var(--muted)]">
                    Explore every public repository on GitHub or reach out to
                    talk systems, security, and ML.
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--line-strong)] pt-4 font-mono text-[10.5px] uppercase tracking-[0.12em]">
                  <span className="text-[var(--accent)]">← Turn back</span>
                  <span className="text-[var(--faint)]">TS · 2026</span>
                </div>
              </div>
            </Page>
          </HTMLFlipBook>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 flex items-center gap-4">
        <button
          type="button"
          onClick={flipPrev}
          disabled={pageIndex === 0}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span aria-hidden="true">←</span>
          Prev
        </button>

        <span
          className="min-w-[110px] text-center font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--muted)]"
          aria-live="polite"
        >
          {activeProjectIndex === -1
            ? "Cover"
            : activeProjectIndex >= projects.length
            ? "Back Cover"
            : `Spread ${activeProjectIndex + 1} / ${projects.length}`}
        </span>

        <button
          type="button"
          onClick={flipNext}
          disabled={pageIndex >= totalPages - 1}
          className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface)] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink)] transition-colors hover:border-[var(--accent)]/50 hover:text-[var(--accent)] disabled:cursor-not-allowed disabled:opacity-40"
        >
          Next
          <span aria-hidden="true">→</span>
        </button>
      </div>

      <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.11em] text-[var(--faint)]">
        Use Left / Right arrow keys, drag corners, or tap spread tabs
      </p>
    </div>
  );
}
