import type { CSSProperties } from "react";
import { roadmap } from "@/data/content";
import SectionHeading from "./SectionHeading";

export default function Roadmap() {
  return (
    <section id="process" aria-labelledby="process-title" className="py-12 sm:py-14 lg:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div data-reveal>
          <SectionHeading id="process-title" eyebrow={roadmap.eyebrow} title={roadmap.title} description={roadmap.description} />
        </div>

        <ol className="relative mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Connecting line behind the step numbers (desktop) */}
          <div aria-hidden className="absolute top-[2.35rem] right-[12.5%] left-[12.5%] hidden h-px bg-gradient-to-r from-accent/60 via-line-strong to-line lg:block" />

          {roadmap.steps.map((step, i) => {
            const last = i === roadmap.steps.length - 1;
            return (
              <li
                key={step.when}
                data-reveal
                style={{ "--reveal-delay": `${i * 110}ms` } as CSSProperties}
                className={`relative flex flex-col rounded-3xl border p-6 ${
                  last ? "border-accent/30 bg-accent/[0.06]" : "border-line bg-surface"
                }`}
              >
                <span
                  className={`relative z-10 grid size-10 place-items-center rounded-full border font-mono text-sm lg:mx-auto ${
                    last ? "border-accent bg-accent text-accent-ink" : "border-line-strong bg-bg text-accent"
                  }`}
                >
                  {last ? "↻" : i + 1}
                </span>
                <p className="mt-5 font-mono text-[11px] tracking-[0.16em] text-muted uppercase">{step.when}</p>
                <h3 className="mt-1.5 text-xl font-medium tracking-tight">{step.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
