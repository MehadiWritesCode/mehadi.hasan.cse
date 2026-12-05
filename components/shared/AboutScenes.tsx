"use client";

/*
 * Mehadi Hasan — Portfolio -  My personal portfolio
 * Copyright (C) 2026 Md. Mehadi Hasan
 *
 * SPDX-License-Identifier: AGPL-3.0-only
 *
 * Licensed under the GNU AGPL-3.0-only, with additional terms under
 * Section 7 of the AGPL-3.0. See LICENSE and NOTICE for details.
 *
 * Original Author: Md. Mehadi Hasan
 */

// components/shared/AboutScenes.tsx
// Three calm, themed backdrops that scroll with their section (like the Hero):
//   "castle"    moonlit castle on a hill
//   "medical"   ECG monitor line + DNA helix on a clinical teal grid
//   "blackhole" accretion disk + lensed ring in deep space
// Each has ONE focal element; everything else stays quiet.
// Pure CSS/SVG, animations pause off-screen and respect reduced motion.

import {
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
  type Ref,
} from "react";
import { STARS_DIM, STARS_BRIGHT, rng } from "./CyberCity";

export type AboutTheme = "castle" | "medical" | "blackhole";

// Accent colours so labels/heading match each theme
export const ACCENT: Record<
  AboutTheme,
  { text: string; shadow: string; hover: string }
> = {
  castle: {
    text: "text-amber-300",
    shadow: "[text-shadow:3px_3px_0_#7c2d12]",
    hover: "group-hover:text-amber-300",
  },
  medical: {
    text: "text-cyan-300",
    shadow: "[text-shadow:3px_3px_0_#0e7490]",
    hover: "group-hover:text-cyan-300",
  },
  blackhole: {
    text: "text-violet-300",
    shadow: "[text-shadow:3px_3px_0_#b45309]",
    hover: "group-hover:text-violet-300",
  },
};

const VEIL: Record<AboutTheme, number> = {
  castle: 0.5,
  medical: 0.5,
  blackhole: 0.45,
};

const FILL = "absolute inset-0";

// Mouse parallax: layers drift against the cursor at different depths
const par = (x: number, y: number): CSSProperties => ({
  transform: `translate3d(calc(var(--px, 0) * ${x}px), calc(var(--py, 0) * ${y}px), 0)`,
  transition: "transform 260ms ease-out",
  willChange: "transform",
});
const Par = ({
  x,
  y,
  children,
}: {
  x: number;
  y: number;
  children: ReactNode;
}) => (
  <div className="absolute -inset-8" style={par(x, y)}>
    {children}
  </div>
);

const RING: Record<AboutTheme, string> = {
  castle: "#fbbf24",
  medical: "#22d3ee",
  blackhole: "#a78bfa",
};

/* ─────────────────────────────── Castle ─────────────────────────────── */

const CRENELS = (x0: number, x1: number, y: number) =>
  Array.from({ length: Math.floor((x1 - x0) / 20) }, (_, i) => (
    <rect
      key={`${x0}-${i}`}
      x={x0 + i * 20 + 2}
      y={y - 9}
      width={11}
      height={10}
    />
  ));
const WINDOWS: [number, number, number][] = [
  [1030, 430, 1],
  [1352, 440, 2],
  [1180, 340, 3],
  [1060, 500, 2],
  [1140, 410, 1],
  [1232, 410, 3],
  [1300, 505, 1],
  [1190, 270, 2],
];

function Castle() {
  return (
    <>
      <div
        className={FILL}
        style={{
          background:
            "linear-gradient(to bottom, #02000a 0%, #140836 45%, #3a1048 72%, #6b2150 100%)",
        }}
      />
      <Par x={-5} y={-3}>
        <div
          className="absolute left-[12%] top-[9%] w-[104px] h-[104px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 38% 36%, #fffbe6, #fde68a 70%)",
            boxShadow: "0 0 70px 20px rgba(253,230,138,0.32)",
          }}
        />
        <div
          className="ab-twinkle absolute top-0 left-0 w-px h-px"
          style={{ boxShadow: STARS_DIM }}
        />
        <div
          className="absolute top-0 left-0 w-[2px] h-[2px] pix-blink"
          style={{ boxShadow: STARS_BRIGHT }}
        />
      </Par>
      <div
        className="absolute inset-x-0 bottom-0 h-[60%]"
        style={{
          background:
            "radial-gradient(ellipse at 74% 70%, rgba(251,146,60,0.30), transparent 55%)",
        }}
      />

      <Par x={-12} y={-4}>
        <div className="absolute inset-x-0 bottom-0 h-[clamp(380px,62%,660px)]">
          <svg
            viewBox="0 0 1600 700"
            preserveAspectRatio="xMidYMax slice"
            className={FILL + " w-full h-full"}
          >
            <defs>
              <linearGradient id="ab-c" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#24104d" />
                <stop offset="1" stopColor="#0a0220" />
              </linearGradient>
            </defs>
            <path
              d="M0 560 Q300 470 620 540 T1220 510 T1600 490 V700 H0Z"
              fill="#150833"
            />
            <g
              fill="url(#ab-c)"
              stroke="#a78bfa"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            >
              <rect x="980" y="470" width="420" height="100" />
              <rect x="1120" y="360" width="140" height="110" />
              <rect x="1150" y="300" width="80" height="170" />
              <rect x="1000" y="380" width="70" height="190" />
              <rect x="1330" y="390" width="70" height="180" />
              <polygon points="1140,300 1190,220 1240,300" />
              <polygon points="990,380 1035,320 1080,380" />
              <polygon points="1320,390 1365,330 1410,390" />
              {CRENELS(980, 1400, 470)}
              {CRENELS(1120, 1260, 360)}
            </g>
            <line
              x1="1190"
              y1="220"
              x2="1190"
              y2="188"
              stroke="#fff"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
            <polygon points="1190,188 1216,196 1190,204" fill="#fbbf24" />
            <path
              d="M1165 570 V536 Q1190 506 1215 536 V570Z"
              fill="#fbbf24"
              opacity="0.55"
              className="ab-pulse"
            />
            {WINDOWS.map(([x, y, k], i) => (
              <rect
                key={i}
                x={x}
                y={y}
                width="8"
                height="13"
                fill="#fbbf24"
                className={`ab-wink`}
                style={{
                  animationDelay: `${-k * 1.3}s`,
                  animationDuration: `${1.6 + k * 0.9}s`,
                }}
              />
            ))}
            <path
              d="M0 640 Q400 585 800 630 T1600 612 V700 H0Z"
              fill="#07010f"
            />
          </svg>
        </div>
      </Par>

      <div
        className="ab-fog absolute -inset-x-[10%] bottom-[10%] h-[18%] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 30% 60%, rgba(167,139,250,0.35), transparent 55%), radial-gradient(ellipse at 76% 55%, rgba(251,146,60,0.25), transparent 55%)",
        }}
      />
    </>
  );
}

/* ─────────────────────────────── Medical ─────────────────────────────── */

const ECG_D =
  "M0 60 H140 L165 60 L185 30 L205 60 H225 L238 14 L258 108 L278 60 H300 Q340 30 380 60 H600";

function Medical() {
  return (
    <>
      <div
        className={FILL}
        style={{
          background: "linear-gradient(to bottom, #00100f 0%, #021a20 100%)",
        }}
      />
      <Par x={-3} y={-2}>
        <div
          className={FILL + " opacity-[0.07]"}
          style={{
            backgroundImage:
              "linear-gradient(#22d3ee 1px, transparent 1px), linear-gradient(90deg, #22d3ee 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
      </Par>
      <div
        className="ab-pulse absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 w-[70%] h-[34%] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse, rgba(34,211,238,0.30), transparent 65%)",
        }}
      />

      {/* ECG: the one focal element */}
      <Par x={-8} y={-5}>
        <div
          className="absolute inset-x-0 top-[58%] -translate-y-1/2 h-[120px] overflow-hidden"
          style={{
            WebkitMaskImage:
              "linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent)",
            maskImage:
              "linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent)",
          }}
        >
          <svg
            width="3000"
            height="120"
            className="ab-ecg"
            fill="none"
            style={{ filter: "drop-shadow(0 0 6px #22d3ee)" }}
          >
            <defs>
              <path id="ab-ecg-p" d={ECG_D} />
            </defs>
            {[0, 1, 2, 3, 4].map((k) => (
              <use
                key={k}
                href="#ab-ecg-p"
                x={k * 600}
                stroke="#67e8f9"
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            ))}
          </svg>
        </div>
      </Par>

      {/* DNA helix */}
      <Par x={-14} y={-6}>
        <div className="absolute right-[6%] top-[8%] bottom-[8%] w-[80px] hidden md:flex flex-col justify-between opacity-60">
          {Array.from({ length: 16 }).map((_, i) => {
            const d = `${-i * 0.28}s`;
            return (
              <div key={i} className="relative h-3">
                <span
                  className="ab-rung absolute left-1/2 top-1/2 w-20 h-px -ml-10 bg-cyan-300/50"
                  style={{ animationDelay: d }}
                />
                <span
                  className="ab-da absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px] w-[6px] h-[6px] rounded-full bg-cyan-300"
                  style={{ animationDelay: d }}
                />
                <span
                  className="ab-db absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px] w-[6px] h-[6px] rounded-full bg-emerald-300"
                  style={{ animationDelay: d }}
                />
              </div>
            );
          })}
        </div>
      </Par>
    </>
  );
}

/* ─────────────────────────────── Black hole ─────────────────────────────── */

const DISK =
  "conic-gradient(from 0deg, #fde68a, #fb923c, #ec4899, #8b5cf6, #ec4899, #fb923c, #fde68a)";
const ringMask = (a: string) =>
  `radial-gradient(closest-side, transparent ${a}, #000 calc(${a} + 8%), #000 66%, transparent 100%)`;

function Disk({ front }: { front?: boolean }) {
  return (
    <div
      className="absolute inset-0"
      style={{
        transform:
          "rotateX(calc(74deg + var(--py, 0) * -7deg)) rotateZ(calc(var(--px, 0) * 5deg))",
        transition: "transform 260ms ease-out",
        ...(front ? { clipPath: "inset(50% 0 0 0)" } : {}),
      }}
    >
      <div
        className="ab-spin absolute inset-0 rounded-full"
        style={{
          background: DISK,
          WebkitMaskImage: ringMask("38%"),
          maskImage: ringMask("38%"),
        }}
      />
    </div>
  );
}

function BlackHole() {
  return (
    <>
      <div
        className={FILL}
        style={{
          background:
            "radial-gradient(ellipse at 75% 50%, #1a0836 0%, #07011a 45%, #010005 100%)",
        }}
      />
      <Par x={-4} y={-2}>
        <div
          className="ab-twinkle absolute top-0 left-0 w-px h-px"
          style={{ boxShadow: STARS_DIM }}
        />
        <div
          className="absolute top-0 left-0 w-[2px] h-[2px] pix-blink"
          style={{ boxShadow: STARS_BRIGHT }}
        />
      </Par>

      <Par x={-16} y={-8}>
        <div className="absolute right-[-12%] lg:right-[4%] top-1/2 -translate-y-1/2 w-[min(78vh,640px)] aspect-square [perspective:900px]">
          <div
            className="absolute -inset-[30%] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(251,146,60,0.30), rgba(139,92,246,0.18) 45%, transparent 70%)",
            }}
          />
          {/* lensed ring (light bent over the top and bottom) */}
          <div
            className="absolute inset-[16%] rounded-full ab-spin-slow opacity-90"
            style={{
              background: DISK,
              WebkitMaskImage:
                "radial-gradient(closest-side, transparent 80%, #000 86%, #000 91%, transparent 100%)",
              maskImage:
                "radial-gradient(closest-side, transparent 80%, #000 86%, #000 91%, transparent 100%)",
            }}
          />
          <Disk />
          <div
            className="absolute inset-[31%] rounded-full bg-black"
            style={{
              boxShadow:
                "0 0 0 2px rgba(255,214,150,0.85), 0 0 26px 6px rgba(251,146,60,0.55), 0 0 60px 10px rgba(0,0,0,0.9)",
            }}
          />
          <Disk front />
        </div>
      </Par>
    </>
  );
}

/* ───────────────── Roaming mini black hole (replaces the cursor glow) ───────────────── */

const MINI: Record<AboutTheme, string> = {
  castle:
    "conic-gradient(from 0deg, #fde68a, #fb923c, #f43f5e, #fb923c, #fde68a)",
  medical:
    "conic-gradient(from 0deg, #a5f3fc, #22d3ee, #34d399, #22d3ee, #a5f3fc)",
  blackhole:
    "conic-gradient(from 0deg, #fde68a, #fb923c, #ec4899, #8b5cf6, #fb923c, #fde68a)",
};
const MINI_MASK =
  "radial-gradient(closest-side, transparent 44%, #000 54%, #000 74%, transparent 100%)";

function MiniHole({
  theme,
  holeRef,
}: {
  theme: AboutTheme;
  holeRef: Ref<HTMLDivElement>;
}) {
  const disk = (front?: boolean) => (
    <div
      className="absolute inset-0"
      style={{
        transform: "rotateX(72deg)",
        ...(front ? { clipPath: "inset(50% 0 0 0)" } : {}),
      }}
    >
      <div
        className="ab-spin-fast absolute inset-0 rounded-full"
        style={{
          background: MINI[theme],
          WebkitMaskImage: MINI_MASK,
          maskImage: MINI_MASK,
        }}
      />
    </div>
  );
  return (
    <div
      ref={holeRef}
      className="absolute left-0 top-0 w-16 h-16 opacity-0 pointer-events-none transition-opacity duration-700 will-change-transform"
    >
      <div className="ab-bh-in absolute inset-0 [perspective:260px]">
        {disk()}
        <div
          className="absolute inset-[30%] rounded-full bg-black"
          style={{
            boxShadow: `0 0 0 1.5px rgba(255,220,170,0.85), 0 0 12px 3px ${RING[theme]}aa, 0 0 22px 6px rgba(0,0,0,0.9)`,
          }}
        />
        {disk(true)}
      </div>
    </div>
  );
}

/* ───────────────── Atmosphere: falling stars, fireflies, particles ───────────────── */

const SHOOT = [
  { t: "6%", l: "82%", d: 6, dl: 0.5 },
  { t: "14%", l: "50%", d: 8, dl: 3 },
  { t: "3%", l: "64%", d: 9, dl: 5.5 },
  { t: "20%", l: "94%", d: 7, dl: 2 },
  { t: "11%", l: "30%", d: 10, dl: 7.5 },
];
const FLIES = (() => {
  const r = rng(7);
  return Array.from({ length: 16 }, () => ({
    l: `${(35 + r() * 62).toFixed(1)}%`,
    b: `${(6 + r() * 34).toFixed(1)}%`,
    s: 3 + ((r() * 3) | 0),
    d: 8 + r() * 8,
    dl: -r() * 12,
    f: 2 + r() * 3,
  }));
})();
const CELLS = (() => {
  const r = rng(13);
  return Array.from({ length: 14 }, () => ({
    l: `${(r() * 96).toFixed(1)}%`,
    s: 8 + ((r() * 10) | 0),
    d: 14 + r() * 14,
    dl: -r() * 24,
    o: 0.35 + r() * 0.4,
  }));
})();

function Atmos({ theme }: { theme: AboutTheme }) {
  if (theme === "medical")
    return (
      <>
        {CELLS.map((c, i) => (
          <svg
            key={i}
            viewBox="0 0 10 10"
            width={c.s}
            height={c.s}
            className="ab-rise absolute bottom-0"
            style={{
              left: c.l,
              opacity: c.o,
              fill: i % 3 ? "#67e8f9" : "#6ee7b7",
              animationDuration: `${c.d}s`,
              animationDelay: `${c.dl}s`,
              filter: "drop-shadow(0 0 4px #22d3ee)",
            }}
          >
            <path d="M4 0h2v4h4v2H6v4H4V6H0V4h4z" />
          </svg>
        ))}
      </>
    );
  return (
    <>
      {SHOOT.map((s, i) => (
        <div
          key={i}
          className="ab-shoot absolute w-[120px] h-[2px]"
          style={
            {
              top: s.t,
              left: s.l,
              opacity: 0,
              background: "linear-gradient(90deg, #ffffff, transparent)",
              boxShadow: "0 0 10px 2px rgba(255,255,255,0.85)",
              "--d": `${s.d}s`,
              "--dl": `${s.dl}s`,
            } as CSSProperties
          }
        />
      ))}
      {theme === "castle" &&
        FLIES.map((f, i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: f.l,
              bottom: f.b,
              width: f.s,
              height: f.s,
              background: "#fde68a",
              boxShadow: "0 0 10px 3px rgba(253,230,138,0.8)",
              animation: `ab-fly ${f.d}s ease-in-out ${f.dl}s infinite, ab-fb ${f.f}s ease-in-out ${f.dl}s infinite`,
            }}
          />
        ))}
    </>
  );
}

/* ─────────────────────────────── Shell ─────────────────────────────── */

const CSS = `
  @keyframes ab-spin  { to { transform: rotate(360deg); } }
  @keyframes ab-pulse { 0%,100%{opacity:.75} 50%{opacity:1} }
  @keyframes ab-fog   { from{transform:translateX(-6%)} to{transform:translateX(6%)} }
  @keyframes ab-wink  { 0%,100%{opacity:.95} 50%{opacity:.15} }
  @keyframes ab-ecg   { from{transform:translateX(0)} to{transform:translateX(-600px)} }
  @keyframes ab-da { 0%,100%{transform:translateX(-40px) scale(.7);opacity:.5} 50%{transform:translateX(40px) scale(1.15);opacity:1} }
  @keyframes ab-db { 0%,100%{transform:translateX(40px) scale(1.15);opacity:1} 50%{transform:translateX(-40px) scale(.7);opacity:.5} }
  @keyframes ab-rung { 0%,100%{transform:scaleX(1)} 50%{transform:scaleX(0)} }
  @keyframes ab-shoot {
    0%   { opacity:0; transform:translate(0,0) rotate(-30deg); }
    1.5% { opacity:1; }
    12%  { opacity:0; transform:translate(-460px,266px) rotate(-30deg); }
    100% { opacity:0; transform:translate(-460px,266px) rotate(-30deg); }
  }
  @keyframes ab-twinkle { 0%,100%{opacity:.5} 50%{opacity:1} }
  @keyframes ab-rise {
    from { transform:translateY(0) rotate(0deg); opacity:0; }
    12%  { opacity:.8; }
    88%  { opacity:.8; }
    to   { transform:translateY(-75vh) rotate(180deg); opacity:0; }
  }
  @keyframes ab-fly { 0%,100%{transform:translate(0,0)} 25%{transform:translate(20px,-24px)} 50%{transform:translate(-14px,-44px)} 75%{transform:translate(-24px,-16px)} }
  @keyframes ab-fb  { 0%,100%{opacity:.1} 50%{opacity:1} }
  @keyframes ab-ring { from{transform:translate(-50%,-50%) scale(.15);opacity:.9} to{transform:translate(-50%,-50%) scale(1);opacity:0} }
  @keyframes ab-cstar { from{opacity:1;transform:translate(0,0) rotate(-30deg)} to{opacity:0;transform:translate(-360px,208px) rotate(-30deg)} }
  .ab-shoot  { animation: ab-shoot var(--d) linear var(--dl) infinite; }
  .ab-twinkle { animation: ab-twinkle 4s ease-in-out infinite; }
  .ab-rise   { animation: ab-rise 20s linear infinite; }
  .ab-ring   { position:absolute; width:280px; height:280px; border-radius:9999px; border:2px solid var(--c);
               box-shadow:0 0 26px var(--c), inset 0 0 20px var(--c); pointer-events:none; animation: ab-ring .9s ease-out forwards; }
  .ab-cstar  { position:absolute; width:120px; height:2px; pointer-events:none;
               background:linear-gradient(90deg,#fff,transparent); box-shadow:0 0 10px 2px rgba(255,255,255,.85);
               animation: ab-cstar 1s ease-out forwards; }
  @keyframes ab-bhp { 0%{transform:scale(1)} 40%{transform:scale(1.8)} 100%{transform:scale(1)} }
  .ab-bh-pulse .ab-bh-in { animation: ab-bhp .65s ease-out; }
  .ab-spin-fast { animation: ab-spin 4s linear infinite; }
  .ab-spin      { animation: ab-spin 16s linear infinite; }
  .ab-spin-slow { animation: ab-spin 60s linear infinite; }
  .ab-pulse { animation: ab-pulse 6s ease-in-out infinite; }
  .ab-fog   { animation: ab-fog 24s ease-in-out infinite alternate; }
  .ab-wink  { animation: ab-wink 4s ease-in-out infinite; }
  .ab-ecg   { animation: ab-ecg 2.4s linear infinite; }
  .ab-da    { animation: ab-da 3s ease-in-out infinite; }
  .ab-db    { animation: ab-db 3s ease-in-out infinite; }
  .ab-rung  { animation: ab-rung 1.5s ease-in-out infinite; }
  .ab-paused, .ab-paused * { animation-play-state: paused !important; }
  @media (prefers-reduced-motion: reduce) {
    .ab-spin,.ab-spin-slow,.ab-pulse,.ab-fog,.ab-wink,.ab-ecg,.ab-da,.ab-db,.ab-rung,.ab-shoot,.ab-twinkle,.ab-rise,.ab-spin-fast { animation: none; }
    .ab-shoot, .ab-rise { display: none; }
  }
`;

const SCENES: Record<AboutTheme, () => ReactNode> = {
  castle: Castle,
  medical: Medical,
  blackhole: BlackHole,
};

export function AboutScene({ theme }: { theme: AboutTheme }) {
  const ref = useRef<HTMLDivElement>(null);
  const fxRef = useRef<HTMLDivElement>(null);
  const bhRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const fx = fxRef.current;
    if (!el || !fx) return;
    const section = el.parentElement;

    // pause animations when off-screen
    let visible = true;
    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([en]) => {
              visible = en.isIntersecting;
              el.classList.toggle("ab-paused", !visible);
            },
            { rootMargin: "120px" },
          )
        : null;
    io?.observe(el);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => io?.disconnect();
    }

    // mouse: parallax + cursor glow
    let raf = 0;
    let last: PointerEvent | null = null;
    let mouse: { x: number; y: number } | null = null;
    const apply = () => {
      raf = 0;
      if (!last) return;
      const r = el.getBoundingClientRect();
      const x = last.clientX - r.left;
      const y = last.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) {
        mouse = null;
        return;
      }
      mouse = { x, y };
      el.style.setProperty("--px", ((x / r.width - 0.5) * 2).toFixed(3));
      el.style.setProperty("--py", ((y / r.height - 0.5) * 2).toFixed(3));
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      mouse = null;
      ["--px", "--py"].forEach((v) => el.style.setProperty(v, "0"));
      ["--mx", "--my"].forEach((v) => el.style.setProperty(v, "-999px"));
    };

    // click / tap: ripple (+ a shooting star on sky themes)
    const spawn = (cls: string, x: number, y: number, ms: number) => {
      const n = document.createElement("div");
      n.className = cls;
      n.style.cssText = `left:${x}px;top:${y}px;--c:${RING[theme]}`;
      fx.appendChild(n);
      setTimeout(() => n.remove(), ms);
    };
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a,button,input,textarea,select"))
        return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      spawn("ab-ring", x, y, 1000);
      const bh = bhRef.current;
      if (bh) {
        bh.classList.add("ab-bh-pulse");
        setTimeout(() => bh.classList.remove("ab-bh-pulse"), 700);
      }
      if (theme !== "medical") spawn("ab-cstar", x, y, 1100);
    };

    // roaming black hole: follows the cursor, otherwise drifts around the visible part
    const bh = bhRef.current;
    let bx = 0;
    let by = 0;
    let started = false;
    let raf2 = 0;
    const loop = (t: number) => {
      raf2 = requestAnimationFrame(loop);
      if (!bh || !visible || document.hidden) return;
      const r = el.getBoundingClientRect();
      let tx: number;
      let ty: number;
      if (mouse) {
        tx = mouse.x;
        ty = mouse.y;
      } else {
        const top = Math.max(0, -r.top) + 80;
        const bottom = Math.min(r.height, window.innerHeight - r.top) - 80;
        const mid = (top + bottom) / 2;
        const amp = Math.max(0, (bottom - top) / 2) * 0.8;
        tx = r.width * (0.5 + 0.4 * Math.sin(t * 0.00022));
        ty = mid + amp * Math.sin(t * 0.00041 + 1.3);
      }
      if (!started) {
        bx = tx;
        by = ty;
        started = true;
        bh.style.opacity = "1";
      }
      bx += (tx - bx) * 0.07;
      by += (ty - by) * 0.07;
      bh.style.transform = `translate3d(${(bx - 32).toFixed(1)}px, ${(by - 32).toFixed(1)}px, 0)`;
    };
    raf2 = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    section?.addEventListener("pointerleave", onLeave);
    section?.addEventListener("pointerdown", onDown);
    return () => {
      io?.disconnect();
      if (raf) cancelAnimationFrame(raf);
      cancelAnimationFrame(raf2);
      window.removeEventListener("pointermove", onMove);
      section?.removeEventListener("pointerleave", onLeave);
      section?.removeEventListener("pointerdown", onDown);
    };
  }, [theme]);

  const Scene = SCENES[theme];
  return (
    <div
      ref={ref}
      aria-hidden
      className="absolute inset-0 overflow-hidden pointer-events-none bg-[#02000a]"
    >
      <style>{CSS}</style>
      <Scene />

      {/* veil keeps text readable; scanlines + vignette match the Hero */}
      <div
        className={FILL}
        style={{ background: `rgba(2,0,10,${VEIL[theme]})` }}
      />

      {/* things that fall / drift / rise (above the veil so they stay bright) */}
      <Atmos theme={theme} />

      {/* roaming black hole */}
      <MiniHole theme={theme} holeRef={bhRef} />

      <div
        className={FILL}
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.14) 0px, rgba(0,0,0,0.14) 1px, transparent 1px, transparent 3px)",
        }}
      />
      <div
        className={FILL}
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.6) 100%)",
        }}
      />

      {/* click effects are appended here */}
      <div ref={fxRef} className={FILL} />
    </div>
  );
}
