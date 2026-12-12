"use client";

import { useEffect, useRef, useState } from "react";
import { journey } from "@/data/content";
import SectionHeading from "./SectionHeading";

/**
 * A glowing dot travels from "Searches on Google" to "Becomes a customer"
 * as you scroll through the section; each stop lights up when reached.
 */
export default function LeadJourney() {
  const ref = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(journey.stops.length); // all lit before JS / reduced motion

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }

    const n = journey.stops.length;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the track enters the lower part of the screen, 1 near the top
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      el.style.setProperty("--p", p.toFixed(4));
      setLit(Math.floor(p * (n - 1) + 0.05) + 1);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const stops = journey.stops;

  return (
    <section id="journey" aria-labelledby="journey-title" className="py-12 sm:py-14 lg:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div data-reveal>
          <SectionHeading
            id="journey-title"
            eyebrow={journey.eyebrow}
            title={journey.title}
            description={journey.description}
          />
        </div>

        <div
          ref={ref}
          className="relative mt-10 rounded-3xl border border-line bg-surface p-6 sm:p-10"
          style={{ "--p": 1 } as React.CSSProperties}
        >
          {/* Track: vertical on phones, horizontal from md up */}
          {/* Positions line up with the centre of the first and last circle */}
          <div
            aria-hidden
            className="absolute top-11 bottom-11 left-[2.75rem] w-px bg-line sm:top-[3.75rem] sm:bottom-[3.75rem] sm:left-[3.75rem] md:top-16 md:right-[calc(2.5rem+(100%-9rem)*0.1)] md:bottom-auto md:left-[calc(2.5rem+(100%-9rem)*0.1)] md:h-px md:w-auto"
          >
            <div className="absolute inset-0 origin-top scale-y-[var(--p)] bg-accent md:origin-left md:scale-x-[var(--p)] md:scale-y-100" />
            <div className="absolute top-[calc(var(--p)*100%)] left-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_24px_6px_rgb(200_241_105_/_0.55)] md:top-1/2 md:left-[calc(var(--p)*100%)]" />
          </div>

          <ol className="relative grid gap-8 md:grid-cols-5 md:gap-4">
            {stops.map((s, i) => {
              const on = i < lit;
              const last = i === stops.length - 1;
              return (
                <li key={s.label} className="flex items-center gap-4 md:flex-col md:text-center">
                  <span
                    className={`relative z-10 grid size-10 shrink-0 place-items-center rounded-full border font-mono text-xs transition-all duration-500 md:size-12 ${
                      on
                        ? "border-accent bg-accent text-accent-ink shadow-[0_0_30px_-4px_rgb(200_241_105_/_0.7)]"
                        : "border-line-strong bg-bg text-muted"
                    }`}
                  >
                    {last ? "★" : i + 1}
                  </span>
                  <div className="md:mt-4">
                    <p className={`text-base font-medium transition-colors duration-500 ${on ? "text-fg" : "text-muted"}`}>
                      {s.label}
                    </p>
                    <p className="mt-1 font-mono text-[11px] tracking-[0.08em] text-muted uppercase">{s.service}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
