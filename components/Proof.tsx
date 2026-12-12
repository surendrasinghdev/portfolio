import Image from "next/image";
import type { CSSProperties } from "react";
import { proof } from "@/data/content";
import { withBase } from "@/lib/withBase";
import SectionHeading from "./SectionHeading";

export default function Proof() {
  return (
    <section id="results" aria-labelledby="results-title" className="py-12 sm:py-14 lg:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div data-reveal>
          <SectionHeading id="results-title" eyebrow={proof.eyebrow} title={proof.title} description={proof.description} />
        </div>

        <ul className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {proof.items.map((item, i) => (
            <li
              key={item.service}
              data-reveal
              style={{ "--reveal-delay": `${(i % 3) * 100}ms` } as CSSProperties}
              className="flex flex-col overflow-hidden rounded-3xl border border-line bg-surface"
            >
              {item.image ? (
                <Image
                  src={withBase(item.image)}
                  alt={item.imageAlt}
                  width={1200}
                  height={750}
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                  loading="lazy"
                  className="aspect-[16/10] w-full border-b border-line object-cover object-top"
                />
              ) : (
                // Placeholder until a real screenshot is added in content.ts
                <div className="m-3 flex aspect-[16/10] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-line-strong bg-white/[0.02] p-4 text-center">
                  <svg viewBox="0 0 24 24" className="size-6 text-muted" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                    <rect x="3" y="4" width="18" height="16" rx="2.5" />
                    <circle cx="8.5" cy="9.5" r="1.5" />
                    <path d="m21 16-5-5-8 8" />
                  </svg>
                  <p className="text-sm text-fg">{item.hint}</p>
                  <p className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">{proof.placeholderNote}</p>
                </div>
              )}
              <div className="flex flex-1 flex-col p-5 pt-3">
                <p className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">{item.service}</p>
                <h3 className="mt-2 text-lg font-medium tracking-tight">{item.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{item.result}</p>
              </div>
            </li>
          ))}

          {/* Closing card */}
          <li
            data-reveal
            style={{ "--reveal-delay": "200ms" } as CSSProperties}
            className="flex flex-col justify-between rounded-3xl border border-accent/30 bg-accent/[0.06] p-6"
          >
            <p className="font-mono text-[11px] tracking-[0.16em] text-accent uppercase">Your business</p>
            <div>
              <h3 className="text-2xl font-medium tracking-tight">Could be the next result here.</h3>
              <a
                href="#hire"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent"
              >
                Let&apos;s talk
              </a>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
