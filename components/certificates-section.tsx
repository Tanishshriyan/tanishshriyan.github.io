"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { additionalCredentials, certificates } from "@/lib/site";
import { useReducedMotion } from "@/lib/hooks";

export function CertificatesSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (selectedIndex === null) return;

    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
        lastTriggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      // Keep keyboard focus inside the lightbox while it is open.
      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ) ?? []
      );

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || !dialogRef.current?.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !dialogRef.current?.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex]);

  return (
    <section
      id="certificates"
      aria-labelledby="certificates-heading"
      className="relative border-t border-[var(--line)] bg-[var(--surface)]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-label text-[11px] text-[var(--accent)]">
              05 / Certificates
            </p>
            <h2
              id="certificates-heading"
              className="font-display mt-3 text-[clamp(1.9rem,4vw,2.8rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[var(--ink)]"
            >
              Verified learning.
            </h2>
          </div>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--faint)]">
            Click any card to inspect
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert, index) => (
            <motion.button
              key={cert.image}
              type="button"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.42,
                delay: reducedMotion ? 0 : index * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={(event) => {
                lastTriggerRef.current = event.currentTarget;
                setSelectedIndex(index);
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--bg)]/80 text-left transition-colors hover:border-[var(--accent)]/45"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#10161e]">
                <Image
                  src={cert.image}
                  alt={cert.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-4">
                <h3 className="text-[14px] font-medium leading-snug text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                  {cert.title}
                </h3>
                <p className="mt-1.5 font-mono text-[10.5px] text-[var(--muted)]">
                  {cert.issuer}
                </p>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Additional verified text-only credentials */}
        <ul className="mt-6 flex flex-wrap gap-2.5 border-t border-[var(--line)] pt-6">
          {additionalCredentials.map((cred) => (
            <li
              key={cred}
              className="rounded-full border border-[var(--line)] bg-[var(--bg)]/50 px-3.5 py-1.5 font-mono text-[10.5px] text-[var(--muted)]"
            >
              {cred}
            </li>
          ))}
        </ul>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`certificate-title-${selectedIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.18 }}
            onClick={() => {
              setSelectedIndex(null);
              lastTriggerRef.current?.focus();
            }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
          >
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[var(--surface)]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--line)] px-5 py-3.5">
                <div className="min-w-0">
                  <h3
                    id={`certificate-title-${selectedIndex}`}
                    className="truncate text-sm font-medium text-[var(--ink)]"
                  >
                    {certificates[selectedIndex].title}
                  </h3>
                  <p className="font-mono text-[10.5px] text-[var(--muted)]">
                    {certificates[selectedIndex].issuer}
                  </p>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => {
                    setSelectedIndex(null);
                    lastTriggerRef.current?.focus();
                  }}
                  aria-label="Close certificate preview"
                  className="shrink-0 rounded-full border border-[var(--line-strong)] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Close ×
                </button>
              </div>
              <div className="relative h-[min(70vh,560px)] w-full bg-[#090d12]">
                <Image
                  src={certificates[selectedIndex].image}
                  alt={certificates[selectedIndex].title}
                  fill
                  sizes="90vw"
                  className="object-contain p-3"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
