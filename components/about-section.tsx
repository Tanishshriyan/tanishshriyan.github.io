"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aboutContent } from "@/lib/site";
import { useReducedMotion } from "@/lib/hooks";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const liquidRef = useRef<HTMLDivElement>(null);
  const streamRef = useRef<HTMLDivElement>(null);
  const waveFrontRef = useRef<SVGPathElement>(null);
  const waveBackRef = useRef<SVGPathElement>(null);
  const meterRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !liquidRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Animate liquid fill height from 6% up to 100% as user scrolls through About
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          end: "bottom 72%",
          scrub: 0.65,
          onUpdate: (self) => {
            if (meterRef.current) {
              meterRef.current.textContent = `${Math.round(self.progress * 100)}%`;
            }
          },
        },
      });

      tl.fromTo(
        liquidRef.current,
        { yPercent: 94 },
        { yPercent: 0, ease: "none" },
        0
      );

      if (streamRef.current) {
        tl.fromTo(
          streamRef.current,
          { scaleY: 0, opacity: 0.9 },
          { scaleY: 1, opacity: 0.9, ease: "power1.in", duration: 0.14 },
          0
        ).to(
          streamRef.current,
          { opacity: 0, scaleX: 0.2, ease: "power2.out", duration: 0.18 },
          0.82
        );
      }

      if (waveFrontRef.current) {
        tl.to(waveFrontRef.current, { x: -160, ease: "none" }, 0);
      }
      if (waveBackRef.current) {
        tl.to(waveBackRef.current, { x: 140, ease: "none" }, 0);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative isolate overflow-hidden border-t border-[var(--line)] bg-[var(--bg)] py-28 sm:py-36"
    >
      {/* Pour stream pouring from the pond hero edge into the section */}
      <div
        ref={streamRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 z-0 h-full w-[3px] origin-top -translate-x-1/2"
        style={{
          background:
            "linear-gradient(to bottom, rgba(56,214,232,0.85) 0%, rgba(56,214,232,0.35) 55%, rgba(56,214,232,0) 100%)",
          boxShadow: "0 0 18px rgba(56,214,232,0.55)",
          opacity: reducedMotion ? 0 : 0.7,
        }}
      />

      {/* Rising liquid fill layer */}
      <div
        ref={liquidRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          transform: reducedMotion ? "translateY(28%)" : "translateY(94%)",
          willChange: "transform",
        }}
      >
        {/* Dual-layer animated wave meniscus */}
        <svg
          className="absolute -top-[58px] left-[-18%] h-[62px] w-[136%]"
          viewBox="0 0 1600 62"
          preserveAspectRatio="none"
        >
          <path
            ref={waveBackRef}
            d="M0,34 C180,8 340,56 540,30 C740,4 940,54 1140,28 C1340,4 1480,46 1600,32 L1600,62 L0,62 Z"
            fill="rgba(15, 111, 127, 0.42)"
          />
          <path
            ref={waveFrontRef}
            d="M0,38 C160,58 320,12 520,36 C720,60 920,14 1120,38 C1320,60 1460,20 1600,36 L1600,62 L0,62 Z"
            fill="#071820"
            stroke="rgba(56, 214, 232, 0.55)"
            strokeWidth="1.5"
          />
        </svg>

        {/* Liquid body */}
        <div
          className="h-full w-full"
          style={{
            background:
              "linear-gradient(180deg, #071820 0%, #09212a 48%, #071319 100%)",
          }}
        >
          {/* Subtle caustic glow inside the liquid */}
          <div
            className="absolute inset-0 opacity-50"
            style={{
              background:
                "radial-gradient(50% 42% at 22% 28%, rgba(56, 214, 232, 0.16) 0%, transparent 70%), radial-gradient(45% 38% at 78% 72%, rgba(15, 111, 127, 0.25) 0%, transparent 72%)",
            }}
          />
        </div>
      </div>

      {/* Section content — always crisp & legible regardless of liquid level */}
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[240px_1fr] lg:gap-16">
          {/* Left index column */}
          <div className="flex flex-row items-center justify-between lg:flex-col lg:items-start lg:justify-start lg:gap-6">
            <div>
              <p className="font-mono-label text-[11px] text-[var(--accent)]">
                01 / {aboutContent.eyebrow}
              </p>
              <p className="mt-2 hidden text-xs text-[var(--faint)] lg:block">
                Pour scroll depth
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--bg)]/60 px-3 py-1 font-mono text-[11px] text-[var(--accent)] backdrop-blur-sm">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                aria-hidden="true"
              />
              <span ref={meterRef} aria-hidden="true">
                {reducedMotion ? "72%" : "0%"}
              </span>
            </div>
          </div>

          {/* Right narrative column */}
          <div>
            <h2
              id="about-heading"
              className="font-display max-w-3xl text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[1.03] tracking-[-0.025em] text-[var(--ink)]"
            >
              {aboutContent.headline}
            </h2>

            <p className="mt-8 max-w-2xl text-[18px] leading-[1.6] text-[var(--ink)]/95 sm:text-[21px]">
              {aboutContent.lead}
            </p>

            <div className="mt-6 max-w-2xl space-y-5 text-[15.5px] leading-[1.75] text-[var(--muted)] sm:text-[16.5px]">
              {aboutContent.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Real highlight facts */}
            <dl className="mt-12 grid grid-cols-1 gap-4 border-t border-[var(--line-strong)] pt-8 sm:grid-cols-3 sm:gap-6">
              {aboutContent.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--bg)]/45 p-5 backdrop-blur-sm"
                >
                  <dt className="font-mono-label text-[10.5px] text-[var(--faint)]">
                    {item.label}
                  </dt>
                  <dd className="font-display mt-2 text-3xl font-medium tracking-[-0.02em] text-[var(--ink)]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
