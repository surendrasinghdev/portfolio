import type { CSSProperties, ReactNode } from "react";

/** CSS custom properties helper (animation delay, path length, etc.) */
const v = (vars: Record<string, string | number>) => vars as CSSProperties;

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="scene relative flex size-full items-center justify-center overflow-hidden rounded-3xl border border-line bg-[#0d0d0f] p-5 sm:p-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:radial-gradient(rgb(255_255_255/0.06)_1px,transparent_1px)] [background-size:18px_18px]"
      />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 left-1/2 h-48 w-[80%] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
      <span className="absolute top-4 left-5 font-mono text-[10px] tracking-[0.18em] text-muted uppercase">{label}</span>
      <div className="relative w-full max-w-[420px]">{children}</div>
    </div>
  );
}

function Website() {
  return (
    <Frame label="Build">
      <div className="overflow-hidden rounded-xl border border-white/10 bg-[#141417] shadow-2xl">
        <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
          <span className="mx-auto rounded bg-white/5 px-3 py-0.5 font-mono text-[9px] text-muted">yourbusiness.com</span>
        </div>
        <div className="space-y-3 p-4">
          <div className="flex items-center gap-2">
            <span className="a-grow-x h-2.5 w-10 rounded bg-fg/70" />
            <span className="ml-auto a-grow-x h-1.5 w-8 rounded bg-white/15" style={v({ "--delay": "100ms" })} />
            <span className="a-grow-x h-1.5 w-8 rounded bg-white/15" style={v({ "--delay": "150ms" })} />
            <span className="a-pop h-5 w-14 rounded-full bg-accent" style={v({ "--delay": "250ms" })} />
          </div>
          <div className="space-y-2 pt-3">
            <div className="a-grow-x h-4 w-4/5 rounded bg-fg/80" style={v({ "--delay": "300ms" })} />
            <div className="a-grow-x h-4 w-3/5 rounded bg-fg/60" style={v({ "--delay": "420ms" })} />
            <div className="a-grow-x h-2 w-2/3 rounded bg-white/15" style={v({ "--delay": "540ms" })} />
          </div>
          <div className="a-pop h-7 w-24 rounded-full bg-accent/90" style={v({ "--delay": "700ms" })} />
          <div className="grid grid-cols-3 gap-2 pt-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="a-pop h-14 rounded-lg bg-white/[0.06]" style={v({ "--delay": `${850 + i * 120}ms` })} />
            ))}
          </div>
        </div>
      </div>
      <div
        className="a-pop absolute -right-3 -bottom-5 flex items-center gap-2.5 rounded-2xl border border-white/10 bg-[#161618] px-3 py-2 shadow-xl"
        style={v({ "--delay": "1200ms" })}
      >
        <svg viewBox="0 0 44 44" className="size-9 -rotate-90">
          <circle cx="22" cy="22" r="18" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="4" />
          <circle
            className="a-draw"
            cx="22"
            cy="22"
            r="18"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="4"
            strokeLinecap="round"
            style={v({ "--len": 113, "--delay": "1300ms" })}
          />
        </svg>
        <div className="leading-tight">
          <p className="font-mono text-sm text-fg">Fast</p>
          <p className="text-[10px] text-muted">Core Web Vitals</p>
        </div>
      </div>
    </Frame>
  );
}

function Seo() {
  const query = "web designer near me";
  return (
    <Frame label="Rank">
      <div className="flex items-center gap-3 rounded-full border border-white/10 bg-[#161618] px-4 py-3 shadow-xl">
        <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-muted" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <span className="a-type font-mono text-sm text-fg" style={v({ "--chars": query.length })}>
          {query}
        </span>
      </div>
      <div className="mt-4 space-y-2">
        <div
          className="a-pop flex items-center gap-3 rounded-xl border border-accent/40 bg-accent/10 p-3"
          style={v({ "--delay": "1500ms" })}
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-accent font-mono text-xs font-semibold text-accent-ink">
            #1
          </span>
          <div className="min-w-0 flex-1 space-y-1.5">
            <p className="truncate text-sm text-fg">Your Business · Website design</p>
            <div className="h-1.5 w-3/4 rounded bg-white/15" />
          </div>
        </div>
        {[0, 1].map((i) => (
          <div
            key={i}
            className="a-pop flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] p-3 opacity-70"
            style={v({ "--delay": `${1650 + i * 120}ms` })}
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/5 font-mono text-xs text-muted">
              #{i + 2}
            </span>
            <div className="flex-1 space-y-1.5">
              <div className="h-2 w-1/2 rounded bg-white/15" />
              <div className="h-1.5 w-2/3 rounded bg-white/10" />
            </div>
          </div>
        ))}
      </div>
      <div className="relative mt-4 h-24 overflow-hidden rounded-xl border border-white/5 bg-[#131315]">
        <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgb(255_255_255/0.06)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.06)_1px,transparent_1px)] [background-size:24px_24px]" />
        {[
          { l: "22%", t: "42%", d: 1900, main: false },
          { l: "50%", t: "30%", d: 2050, main: true },
          { l: "76%", t: "55%", d: 2200, main: false },
        ].map((p, i) => (
          <span key={i} className="absolute" style={{ left: p.l, top: p.t }}>
            {p.main && <span className="a-ping absolute -inset-2 rounded-full bg-accent/40" style={v({ "--delay": "2400ms" })} />}
            <svg
              viewBox="0 0 24 24"
              className={`a-drop relative ${p.main ? "size-6 text-accent" : "size-4 text-white/40"}`}
              fill="currentColor"
              style={v({ "--delay": `${p.d}ms` })}
            >
              <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
            </svg>
          </span>
        ))}
      </div>
    </Frame>
  );
}

function Ads() {
  return (
    <Frame label="Advertise">
      <div className="rounded-2xl border border-white/10 bg-[#161618] p-4 shadow-xl">
        <p className="text-[10px] text-muted">
          <span className="font-semibold text-fg">Sponsored</span> · yourbusiness.com
        </p>
        <p className="mt-1.5 text-base text-[#8ab4f8]">Same-day service · Free quote</p>
        <div className="mt-2 space-y-1.5">
          <div className="a-grow-x h-1.5 w-full rounded bg-white/15" style={v({ "--delay": "150ms" })} />
          <div className="a-grow-x h-1.5 w-4/5 rounded bg-white/15" style={v({ "--delay": "250ms" })} />
        </div>
        <div className="mt-3 flex gap-2">
          <span className="relative rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-ink">
            <span className="a-ping absolute inset-0 rounded-full bg-accent/50" style={v({ "--delay": "900ms" })} />
            <span className="relative">Call now</span>
          </span>
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-muted">Get a quote</span>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { label: "Clicks", h: "55%" },
          { label: "Calls", h: "75%" },
          { label: "Leads", h: "92%" },
        ].map((m, i) => (
          <div key={m.label} className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
            <div className="flex h-16 items-end">
              <div
                className="a-grow-y w-full rounded-md bg-gradient-to-t from-accent/30 to-accent"
                style={v({ height: m.h, "--delay": `${600 + i * 180}ms` })}
              />
            </div>
            <p className="mt-2 font-mono text-[10px] text-muted">{m.label} ↑</p>
          </div>
        ))}
      </div>
      <div
        className="a-pop absolute -top-6 -right-2 flex items-center gap-2 rounded-full border border-white/10 bg-[#161618] px-3 py-1.5 text-xs text-fg shadow-xl"
        style={v({ "--delay": "1500ms" })}
      >
        <span className="size-1.5 rounded-full bg-accent" />
        New call from Google Ads
      </div>
    </Frame>
  );
}

function Automation() {
  return (
    <Frame label="Automate">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111b16] shadow-xl">
        <div className="flex items-center gap-2.5 border-b border-white/10 bg-[#13241b] px-4 py-2.5">
          <span className="grid size-7 place-items-center rounded-full bg-[#25d366] text-[11px] font-semibold text-black">YB</span>
          <div className="leading-tight">
            <p className="text-xs text-fg">Your Business</p>
            <p className="text-[10px] text-[#25d366]">WhatsApp · online</p>
          </div>
        </div>
        <div className="space-y-2.5 p-4 text-[12px] leading-snug">
          <p className="a-pop max-w-[80%] rounded-2xl rounded-tl-sm bg-[#1f2c34] px-3 py-2 text-fg" style={v({ "--delay": "150ms" })}>
            Hi, are you open tomorrow? I need a quote.
          </p>
          <div
            className="a-typing flex w-fit gap-1 rounded-2xl bg-[#1f2c34] px-3 py-2.5"
            style={{ animation: "later .3s ease-out .7s both, vanish .3s ease-out 1.6s both" }}
          >
            <span className="size-1.5 rounded-full bg-white/70" />
            <span className="size-1.5 rounded-full bg-white/70" />
            <span className="size-1.5 rounded-full bg-white/70" />
          </div>
          <div className="a-later ml-auto max-w-[85%]" style={v({ "--delay": "1700ms" })}>
            <p className="rounded-2xl rounded-tr-sm bg-[#005c4b] px-3 py-2 text-fg">
              {"Hi! Thanks for messaging. Yes, we're open 9-6. Send your address and we'll share a quote today."}
            </p>
            <p className="mt-1 text-right font-mono text-[9px] text-[#25d366]">Auto-reply · 2s</p>
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <span className="a-pop rounded-full border border-white/10 bg-[#161618] px-3 py-1.5 text-xs text-fg" style={v({ "--delay": "2400ms" })}>
          ✓ Lead saved
        </span>
        <span className="a-pop rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 text-xs text-accent" style={v({ "--delay": "2650ms" })}>
          Follow-up scheduled · Day 2
        </span>
      </div>
    </Frame>
  );
}

function Social() {
  const tiles = [
    "from-[#c8f169]/50 to-[#c8f169]/5",
    "from-[#8ab4f8]/40 to-[#8ab4f8]/5",
    "from-[#f9a8d4]/40 to-[#f9a8d4]/5",
    "from-[#fde68a]/40 to-[#fde68a]/5",
    "from-[#c8f169]/30 to-white/5",
    "from-[#a78bfa]/40 to-[#a78bfa]/5",
  ];
  return (
    <Frame label="Engage">
      <div className="rounded-2xl border border-white/10 bg-[#161618] p-4 shadow-xl">
        <div className="flex items-center justify-between">
          <p className="text-xs text-fg">Content calendar</p>
          <p className="font-mono text-[10px] text-muted">This week</p>
        </div>
        <div className="mt-3 grid grid-cols-7 gap-1 text-center font-mono text-[9px] text-muted">
          {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
            <span key={i} className={i % 2 === 0 ? "rounded bg-accent/15 py-1 text-accent" : "py-1"}>
              {d}
            </span>
          ))}
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {tiles.map((t, i) => (
            <div
              key={i}
              className={`a-pop relative aspect-square rounded-lg bg-gradient-to-br ${t}`}
              style={v({ "--delay": `${200 + i * 140}ms` })}
            >
              <span className="absolute right-1.5 bottom-1.5 grid size-4 place-items-center rounded-full bg-black/50 text-[8px] text-accent">
                ✓
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {["Instagram", "Facebook", "LinkedIn"].map((n, i) => (
          <span
            key={n}
            className="a-pop rounded-full border border-white/10 bg-[#161618] px-3 py-1.5 text-xs text-muted"
            style={v({ "--delay": `${1200 + i * 150}ms` })}
          >
            Scheduled · {n}
          </span>
        ))}
      </div>
    </Frame>
  );
}

function Analytics() {
  return (
    <Frame label="Measure">
      <div className="rounded-2xl border border-white/10 bg-[#161618] p-4 shadow-xl">
        <div className="flex items-center justify-between">
          <p className="text-xs text-fg">Leads by source</p>
          <p className="font-mono text-[10px] text-muted">Last 30 days</p>
        </div>
        <svg viewBox="0 0 300 110" className="mt-3 h-28 w-full" fill="none">
          {[20, 50, 80].map((y) => (
            <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="rgb(255 255 255 / 0.06)" />
          ))}
          <path
            className="a-draw"
            d="M0 95 C 30 90, 50 80, 75 82 S 120 60, 150 58 S 200 40, 225 34 S 270 18, 300 12"
            stroke="var(--color-accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={v({ "--len": 340, "--delay": "200ms" })}
          />
          <path
            className="a-draw"
            d="M0 100 C 40 98, 60 92, 90 90 S 140 80, 170 76 S 230 66, 300 58"
            stroke="#8ab4f8"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.7"
            style={v({ "--len": 320, "--delay": "450ms" })}
          />
        </svg>
        <div className="mt-2 flex gap-3 font-mono text-[10px] text-muted">
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-accent" /> Google Ads
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-[#8ab4f8]" /> Organic
          </span>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {["Calls", "Forms", "Sales"].map((k, i) => (
          <div
            key={k}
            className="a-pop rounded-xl border border-white/5 bg-white/[0.03] px-3 py-2.5"
            style={v({ "--delay": `${1300 + i * 150}ms` })}
          >
            <p className="font-mono text-[10px] text-muted">{k}</p>
            <p className="mt-0.5 text-sm text-accent">tracked ↑</p>
          </div>
        ))}
      </div>
    </Frame>
  );
}

const SCENES: Record<string, () => ReactNode> = {
  website: Website,
  seo: Seo,
  ads: Ads,
  automation: Automation,
  social: Social,
  analytics: Analytics,
};

/** Decorative animated illustration for one service. */
export default function ServiceScene({ type }: { type: string }) {
  const Scene = SCENES[type] ?? Website;
  return (
    <div aria-hidden className="size-full">
      <Scene />
    </div>
  );
}
