import { about } from "@/data/content";
import RollingNumber from "./RollingNumber";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-12 sm:py-14 lg:py-18">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div data-reveal>
          <SectionHeading id="about-title" eyebrow={about.eyebrow} title={about.title} />
        </div>

        <div>
          <div className="space-y-4 text-base leading-relaxed text-muted sm:text-lg" data-reveal>
            {about.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {/* data-reveal here also makes the numbers roll when they come into view */}
          <dl className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3" data-reveal>
            {about.stats.map((s) => (
              <div key={s.label} className="flex flex-col rounded-2xl border border-line bg-surface p-5">
                <dt className="text-sm text-muted">{s.label}</dt>
                {/* mt-auto keeps the numbers on one line even when a label wraps */}
                <dd className="mt-auto pt-2 text-4xl font-medium tracking-tight text-fg">
                  <RollingNumber value={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
