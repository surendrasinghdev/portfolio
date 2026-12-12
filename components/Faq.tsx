import { faq } from "@/data/content";
import SectionHeading from "./SectionHeading";

/** Accessible accordion built on <details>, no JavaScript needed. */
export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="py-12 sm:py-14 lg:py-18">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div data-reveal>
          <SectionHeading id="faq-title" eyebrow={faq.eyebrow} title={faq.title} />
        </div>

        <div className="divide-y divide-line border-y border-line" data-reveal>
          {faq.items.map((item, i) => (
            <details key={item.q} className="group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base font-medium text-fg transition-colors hover:text-accent sm:text-lg [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden
                  className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-transform duration-300 group-open:rotate-45 group-open:border-accent/40 group-open:text-accent"
                >
                  +
                </span>
              </summary>
              <p className="pr-12 pb-6 text-sm leading-relaxed text-muted sm:text-base">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
