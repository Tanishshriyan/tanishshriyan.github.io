"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { siteConfig } from "@/lib/site";
import { useReducedMotion } from "@/lib/hooks";

const socials = [
  { label: "GitHub", href: siteConfig.links.github, meta: "@Tanishshriyan" },
  { label: "LinkedIn", href: siteConfig.links.linkedin, meta: "/in/tanishshriyan" },
  { label: "ORCID", href: siteConfig.links.orcid, meta: "0009-0002-7282-1425" },
] as const;

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [localTime, setLocalTime] = useState("");
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const update = () => {
      try {
        setLocalTime(
          new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setLocalTime("");
      }
    };
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-[var(--line)] bg-[var(--bg)] pt-24 pb-10 sm:pt-32 sm:pb-12"
    >
      {/* Subtle bottom cyan glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[420px]"
        style={{
          background:
            "radial-gradient(58% 72% at 50% 100%, rgba(56,214,232,0.14) 0%, rgba(15,111,127,0.08) 42%, transparent 74%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
          <div>
            <p className="font-mono-label text-[11px] text-[var(--accent)]">
              06 / Contact
            </p>
            <h2
              id="contact-heading"
              className="font-display mt-4 text-[clamp(2.5rem,6.5vw,5rem)] font-medium leading-[0.98] tracking-[-0.03em] text-[var(--ink)]"
            >
              Let’s build something{" "}
              <span className="italic text-[var(--accent)]">useful.</span>
            </h2>
            <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-[var(--muted)]">
              Open to conversations about software development, AI/ML,
              cybersecurity, and practical engineering projects.
            </p>

            {/* Primary email row with liquid-sweep hover */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <motion.a
                href={`mailto:${siteConfig.email}`}
                whileHover={reducedMotion ? undefined : { y: -2 }}
                className="group relative inline-flex max-w-full items-center overflow-hidden rounded-full border border-[var(--accent)]/40 bg-[var(--surface)] px-5 py-3.5 text-[14.5px] font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] sm:px-6 sm:text-[16px]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-[var(--accent)]/20 via-[var(--accent)]/35 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-0"
                />
                <span className="relative truncate">{siteConfig.email}</span>
              </motion.a>

              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                  copied
                    ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                    : "border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--accent)]/60 hover:text-[var(--accent)]"
                }`}
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? "Email address copied to clipboard" : ""}
              </span>
            </div>
          </div>

          {/* Social links with crisp sweep hover interaction */}
          <ul className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center justify-between gap-4 overflow-hidden px-2 py-5 transition-colors hover:bg-[var(--accent)]/[0.05]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-[2px] origin-bottom scale-y-0 bg-[var(--accent)] transition-transform duration-300 group-hover:scale-y-100"
                  />
                  <div className="pl-2 transition-transform duration-300 group-hover:translate-x-1.5">
                    <span className="font-display block text-2xl font-medium tracking-[-0.015em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                      {social.label}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--faint)]">
                      {social.meta}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="pr-2 font-mono text-lg text-[var(--muted)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                  >
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Footer bar */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[var(--line)] pt-6 font-mono text-[10.5px] uppercase tracking-[0.11em] text-[var(--faint)] sm:flex-row sm:items-center">
          <span>© 2026 {siteConfig.name}</span>
          <span>
            {siteConfig.location}
            {localTime ? ` · ${localTime} IST` : ""}
          </span>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
          >
            Back to top
            <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
