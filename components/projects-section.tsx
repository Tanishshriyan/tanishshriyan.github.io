"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { projects } from "@/lib/site";
import { ProjectCardsMobile } from "@/components/project-cards-mobile";

const ProjectBook = dynamic(
  () =>
    import("@/components/project-book").then((mod) => ({
      default: mod.ProjectBook,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="mx-auto flex h-[520px] max-w-[1000px] items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--surface)]/50 font-mono text-xs uppercase tracking-[0.12em] text-[var(--faint)]">
        Loading project book…
      </div>
    ),
  }
);

export function ProjectsSection() {
  const [isDesktopBook, setIsDesktopBook] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktopBook(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative border-t border-[var(--line)] bg-[var(--bg)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-4 sm:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-label text-[11px] text-[var(--accent)]">
              02 / Projects
            </p>
            <h2
              id="projects-heading"
              className="font-display mt-3 text-[clamp(2.2rem,5vw,3.9rem)] font-medium leading-[1.02] tracking-[-0.025em] text-[var(--ink)]"
            >
              Work built to be{" "}
              <span className="italic text-[var(--accent)]">examined.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--muted)]">
            {isDesktopBook
              ? "Turn the pages of the field notebook to inspect each build, its problem, stack, and links."
              : "Swipe through each build to inspect the problem, implementation, stack, and links."}
          </p>
        </div>

        {isDesktopBook ? (
          <ProjectBook projects={projects} />
        ) : (
          <ProjectCardsMobile projects={projects} />
        )}
      </div>
    </section>
  );
}
