import { hero, links } from "@/data/content";
import { withBase } from "@/lib/withBase";
import { ArrowUpRightIcon, DownloadIcon } from "./Icons";
import VideoPlayer from "./VideoPlayer";

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative overflow-x-clip pt-10 pb-12 sm:pt-16 sm:pb-14 lg:pt-20 lg:pb-18"
    >
      {/* Soft drifting glow behind the hero */}
      <div aria-hidden className="glow-orb pointer-events-none absolute -top-40 right-[-10%] -z-10 size-[40rem] rounded-full" />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pr-3.5 pl-3 text-xs text-fg sm:text-sm">
            <span aria-hidden className="pulse-dot relative size-2 rounded-full bg-accent" />
            {hero.availability}
          </p>

          <p className="mt-6 font-mono text-xs tracking-[0.08em] text-muted sm:text-sm">{hero.eyebrow}</p>

          <h1
            id="hero-title"
            className="mt-4 text-[2.6rem] leading-[1.02] font-medium tracking-[-0.045em] text-balance sm:text-6xl lg:text-[3.5rem] xl:text-[4.1rem]"
          >
            {hero.headline} <span className="text-sheen">{hero.headlineAccent}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base text-muted sm:text-lg">{hero.subtext}</p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={hero.primaryHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent"
            >
              {hero.primaryCta}
              <ArrowUpRightIcon />
            </a>
            <a
              href={withBase(links.resume)}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-fg transition-colors hover:border-fg/40 hover:bg-surface"
            >
              <DownloadIcon />
              {hero.secondaryCta}
              <span className="sr-only">(PDF, opens in a new tab)</span>
            </a>
          </div>

          {/* Services strip that keeps moving */}
          <div
            className="marquee mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
            aria-label="What I do"
            role="region"
          >
            <ul className="marquee-track flex w-max gap-3">
              {[...hero.marquee, ...hero.marquee].map((item, i) => (
                <li
                  key={i}
                  aria-hidden={i >= hero.marquee.length}
                  className="flex items-center gap-3 rounded-full border border-line bg-surface/60 px-4 py-1.5 font-mono text-xs whitespace-nowrap text-muted"
                >
                  <span aria-hidden className="size-1 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <VideoPlayer />
      </div>
    </section>
  );
}
