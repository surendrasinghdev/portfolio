import type { CSSProperties } from "react";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * A number whose digits roll up from 0 when its parent (with data-reveal)
 * scrolls into view. Screen readers and search engines get the plain value.
 */
export default function RollingNumber({ value, suffix = "" }: { value: number; suffix?: string }) {
  const digits = String(value).split("");

  return (
    <>
      <span className="sr-only">{`${value}${suffix}`}</span>
      <span aria-hidden className="inline-flex items-baseline">
        {digits.map((d, i) => (
          <span key={i} className="digit-col">
            <span className="digit-ghost">{d}</span>
            <span
              className="digit-strip"
              style={{ "--d": d, transitionDelay: `${i * 110}ms` } as CSSProperties}
            >
              {DIGITS.map((n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </span>
        ))}
        {suffix}
      </span>
    </>
  );
}
