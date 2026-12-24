import type { ProjectSpread } from "@/lib/site";

export function ProjectPlaceholder({
  project,
  compact = false,
}: {
  project: ProjectSpread;
  compact?: boolean;
}) {
  return (
    <div
      className={`relative flex w-full flex-col justify-between overflow-hidden rounded-xl border border-dashed border-[var(--accent)]/35 bg-[#080d12] ${
        compact ? "aspect-[16/10] p-4" : "h-full min-h-[240px] p-5"
      }`}
    >
      {/* Subtle architectural grid background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(56,214,232,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,214,232,0.08) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 55% at 50% 50%, rgba(56,214,232,0.12) 0%, transparent 72%)",
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
        <span className="rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-2.5 py-1 text-[var(--accent)]">
          Temporary Placeholder
        </span>
        <span className="text-[var(--faint)]">Plate {project.number}</span>
      </div>

      <div className="relative z-10 my-4 flex flex-col items-center text-center">
        <div
          aria-hidden="true"
          className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--line-strong)] bg-[var(--surface-2)]/90 text-[var(--accent)]"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <circle cx="9" cy="9" r="2" />
            <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
          </svg>
        </div>
        <p className="font-display text-lg font-medium text-[var(--ink)]">
          {project.title}
        </p>
        <p className="mt-1 font-mono text-[10.5px] text-[var(--muted)]">
          Drop screenshot at{" "}
          <span className="text-[var(--accent)]">
            {project.screenshotPlaceholder}
          </span>
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[var(--line)] pt-2.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-[var(--faint)]">
        <span>{project.category}</span>
        <span>Awaiting asset</span>
      </div>
    </div>
  );
}
