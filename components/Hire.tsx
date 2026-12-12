import type { CSSProperties } from "react";
import { hire, links } from "@/data/content";
import { whatsappUrl } from "@/lib/whatsapp";
import { CheckIcon, MailIcon, WhatsAppIcon } from "./Icons";
import SectionHeading from "./SectionHeading";

export default function Hire() {
  return (
    <section id="hire" aria-labelledby="hire-title" className="py-12 sm:py-14 lg:py-18">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div data-reveal>
          <SectionHeading id="hire-title" eyebrow={hire.eyebrow} title={hire.title} description={hire.description} />
        </div>

        <ul className="mt-8 grid gap-4 sm:mt-10 lg:grid-cols-3">
          {hire.options.map((opt, i) => {
            const featured = Boolean(opt.badge);
            return (
              <li
                key={opt.name}
                data-reveal
                style={{ "--reveal-delay": `${i * 110}ms` } as CSSProperties}
                className={`relative flex flex-col rounded-3xl border p-6 sm:p-7 ${
                  featured
                    ? "border-accent/40 bg-gradient-to-b from-accent/[0.09] to-surface shadow-[0_30px_80px_-50px_rgb(200_241_105_/_0.6)]"
                    : "border-line bg-surface"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-2xl font-medium tracking-tight">{opt.name}</h3>
                  {featured && (
                    <span className="rounded-full bg-accent px-2.5 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-accent-ink uppercase">
                      {opt.badge}
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-muted">{opt.for}</p>

                <ul className="mt-6 space-y-2.5 border-t border-line pt-6">
                  {opt.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-sm text-fg">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                        <CheckIcon className="size-3" />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <a
                    href={whatsappUrl(opt.message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors ${
                      featured
                        ? "bg-fg text-bg hover:bg-accent"
                        : "border border-line-strong text-fg hover:border-fg/40 hover:bg-surface-2"
                    }`}
                  >
                    <WhatsAppIcon />
                    {opt.cta}
                    <span className="sr-only">(opens WhatsApp in a new tab)</span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 text-center text-sm text-muted" data-reveal>
          Prefer email?{" "}
          <a href={`mailto:${links.email}`} className="inline-flex items-center gap-1.5 text-fg underline-offset-4 hover:text-accent hover:underline">
            <MailIcon className="size-3.5" />
            {links.email}
          </a>
        </p>
      </div>
    </section>
  );
}
