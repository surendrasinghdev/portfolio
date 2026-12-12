"use client";

import { useEffect, useRef, useState } from "react";
import { services } from "@/data/content";
import { CheckIcon } from "./Icons";
import SectionHeading from "./SectionHeading";
import ServiceScene from "./ServiceScene";

/**
 * Desktop: the scene on the left sticks while you scroll the six services
 * on the right; the one in the middle of the screen is "active".
 * Mobile: each service shows its own scene, played when it scrolls into view.
 */
export default function Services() {
  const [active, setActive] = useState(0);
  const [seen, setSeen] = useState<Set<number>>(() => new Set());
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const i = Number((entry.target as HTMLElement).dataset.index);
          setActive(i);
          setSeen((prev) => (prev.has(i) ? prev : new Set(prev).add(i)));
        }
      },
      // a thin band across the middle of the screen
      { rootMargin: "-45% 0px -45% 0px" },
    );
    itemRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const items = services.items;

  return (
    <section id="services" aria-labelledby="services-title" className="py-12 sm:py-14 lg:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div data-reveal>
          <SectionHeading
            id="services-title"
            eyebrow={services.eyebrow}
            title={services.title}
            description={services.description}
          />
        </div>

        <div className="mt-8 grid gap-10 sm:mt-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* Sticky scene (desktop only) */}
          <div className="hidden lg:block">
            <div className="sticky top-28 h-[min(480px,calc(100vh-9rem))]">
              <ServiceScene key={active} type={items[active].visual} />
              <div className="absolute right-5 bottom-4 flex gap-1.5" aria-hidden>
                {items.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1 rounded-full transition-all duration-500 ${
                      i === active ? "w-6 bg-accent" : "w-1.5 bg-white/20"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <ol className="space-y-6 lg:space-y-0">
            {items.map((item, i) => (
              <li
                key={item.name}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                data-index={i}
                className="lg:flex lg:min-h-[62vh] lg:items-center"
              >
                <article
                  className={`w-full rounded-3xl border border-line bg-surface p-5 transition-opacity duration-500 sm:p-7 lg:border-0 lg:bg-transparent lg:p-0 ${
                    // 80% keeps dimmed text readable (contrast stays above 4.5:1)
                    i === active ? "lg:opacity-100" : "lg:opacity-80"
                  }`}
                >
                  {/* Scene above the text on phones and tablets */}
                  <div className="mb-6 aspect-[4/3] lg:hidden">
                    {seen.has(i) ? (
                      <ServiceScene type={item.visual} />
                    ) : (
                      <div className="size-full rounded-3xl border border-line bg-[#0d0d0f]" />
                    )}
                  </div>

                  <p className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-2xl font-medium tracking-[-0.03em] sm:text-4xl">{item.name}</h3>
                  <p className="mt-3 text-base text-muted sm:text-lg">{item.tagline}</p>
                  <ul className="mt-5 space-y-2.5">
                    {item.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-fg">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                          <CheckIcon className="size-3" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
