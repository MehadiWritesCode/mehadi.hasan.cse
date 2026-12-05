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

// components/shared/CyberRing.tsx
// "Neon halo city". Scrolls WITH its section (like the Hero).
// Design rules for this version:
//  1. The ring is the one bright hero element.
//  2. Mid towers are dimmed so they never fight the cards.
//  3. A calm "reading lane" sits behind the content column; the city shows
//     fully on both sides.
//  4. Animations pause when the section is off-screen.

import { useEffect, useRef, type CSSProperties } from "react";
import { rng, makeStars } from "./CyberCity";

const GROUND = 700;
const VB = "0 0 1600 700";

const NEON = ["#22d3ee", "#f472b6", "#fef08a", "#a78bfa", "#67e8f9"];
const WIN = ["#fde68a", "#67e8f9", "#f9a8d4", "#ffffff", "#fdba74"];

type Pal = [string, string];
type Tower = {
  x: number;
  w: number;
  h: number;
  p: number;
  tier: boolean;
  neon?: string;
};

const FAR_PAL: Pal[] = [
  ["#ff7ac6", "#5b1a86"],
  ["#ffa3dc", "#7a2796"],
  ["#d65cff", "#4a1580"],
];
// Darker than before: matches the side towers instead of glowing behind cards
const MID_PAL: Pal[] = [
  ["#3a2a8f", "#12043a"],
  ["#6b2380", "#2a0838"],
  ["#17577a", "#0b1a4a"],
  ["#4d3a8f", "#1c0638"],
  ["#7a2f55", "#3a0a28"],
];
const NEAR_PAL: Pal[] = [
  ["#241066", "#07011a"],
  ["#2d0f6e", "#0a0220"],
  ["#190a48", "#04010d"],
];

function makeTowers(
  seed: number,
  o: {
    from: number;
    to: number;
    minW: number;
    maxW: number;
    minH: number;
    maxH: number;
    gap: number;
    pal: number;
    neonP?: number;
    low?: { a: number; b: number; minH: number; maxH: number };
  },
): Tower[] {
  const r = rng(seed);
  const out: Tower[] = [];
  let x = o.from;
  while (x < o.to) {
    const w = o.minW + r() * (o.maxW - o.minW);
    const cx = x + w / 2;
    let lo = o.minH;
    let hi = o.maxH;
    if (o.low && cx > o.low.a && cx < o.low.b) {
      lo = o.low.minH;
      hi = o.low.maxH;
    }
    out.push({
      x,
      w,
      h: lo + r() * (hi - lo),
      p: (r() * o.pal) | 0,
      tier: r() < 0.24,
      neon: r() < (o.neonP ?? 0.2) ? NEON[(r() * NEON.length) | 0] : undefined,
    });
    x += w + r() * o.gap;
  }
  return out;
}

type Win = { x: number; y: number; c: string; a: number };
function makeWindows(towers: Tower[], seed: number, density: number): Win[] {
  const r = rng(seed);
  const out: Win[] = [];
  towers.forEach((t) => {
    const cols = Math.floor((t.w - 4) / 7);
    const rows = Math.floor((t.h - 8) / 10);
    for (let gy = 0; gy < rows; gy++) {
      for (let gx = 0; gx < cols; gx++) {
        if (r() < density) {
          out.push({
            x: t.x + 3 + gx * 7 + 1,
            y: GROUND - t.h + 5 + gy * 10 + 2,
            c: WIN[(r() * WIN.length) | 0],
            a: r() < 0.2 ? 1 + ((r() * 3) | 0) : 0,
          });
        }
      }
    }
  });
  return out;
}

const FAR = makeTowers(11, {
  from: -20,
  to: 1620,
  minW: 30,
  maxW: 80,
  minH: 170,
  maxH: 340,
  gap: 6,
  pal: FAR_PAL.length,
  neonP: 0,
});
const MID = makeTowers(23, {
  from: -20,
  to: 1620,
  minW: 36,
  maxW: 84,
  minH: 210,
  maxH: 470,
  gap: 8,
  pal: MID_PAL.length,
  neonP: 0.3,
  low: { a: 560, b: 1040, minH: 130, maxH: 230 },
});
const NEAR = [
  ...makeTowers(37, {
    from: -30,
    to: 470,
    minW: 56,
    maxW: 110,
    minH: 300,
    maxH: 650,
    gap: 4,
    pal: NEAR_PAL.length,
    neonP: 0.55,
  }),
  ...makeTowers(53, {
    from: 1130,
    to: 1640,
    minW: 56,
    maxW: 110,
    minH: 300,
    maxH: 690,
    gap: 4,
    pal: NEAR_PAL.length,
    neonP: 0.55,
  }),
];
const WIN_MID = makeWindows(MID, 91, 0.13);
const WIN_NEAR = makeWindows(NEAR, 92, 0.1);

const riverEdge = (y: number): [number, number] => {
  const k = (y - 560) / 140;
  return [600 - 240 * k, 1000 + 240 * k];
};
const RIPPLES = [572, 584, 598, 614, 634, 658, 686];
const STREAKS = [
  { x: 770, d: 0 },
  { x: 800, d: -1.4 },
  { x: 826, d: -2.6 },
  { x: 720, d: -0.8 },
  { x: 880, d: -2 },
];

const RING_STARS = makeStars(110, 14, [
  "#ffffff",
  "#f9a8d4",
  "#c4b5fd",
  "#a5f3fc",
]);
const RING_STARS_BRIGHT = makeStars(28, 41, [
  "#ffffff",
  "#ffe232",
  "#ff7ac8",
  "#67e8f9",
]);

const CARS = [
  { t: "20%", d: 18, dl: 0, c: "#fde68a", r: false, w: 30 },
  { t: "28%", d: 24, dl: -8, c: "#f9a8d4", r: true, w: 22 },
  { t: "34%", d: 14, dl: -4, c: "#67e8f9", r: false, w: 26 },
];

const BOKEH_COLORS = ["#ff2d55", "#ff4fa3", "#22d3ee", "#ff9bd0", "#fdba74"];
const BOKEH = (() => {
  const r = rng(808);
  return Array.from({ length: 14 }, () => ({
    // keep bokeh on the two sides, away from the reading lane
    l: `${(r() < 0.5 ? r() * 16 : 84 + r() * 14).toFixed(1)}%`,
    b: `${(r() * 22).toFixed(1)}%`,
    s: 8 + ((r() * 26) | 0),
    c: BOKEH_COLORS[(r() * BOKEH_COLORS.length) | 0],
    o: 0.25 + r() * 0.35,
  }));
})();

function LayerDefs({ id, pals }: { id: string; pals: Pal[] }) {
  return (
    <defs>
      {pals.map(([a, b], i) => (
        <linearGradient key={i} id={`${id}-g${i}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      ))}
      <pattern
        id={`${id}-w`}
        width="7"
        height="10"
        patternUnits="userSpaceOnUse"
      >
        <rect width="1" height="10" fill="#ffffff" fillOpacity="0.22" />
        <rect y="9" width="7" height="1" fill="#000000" fillOpacity="0.3" />
      </pattern>
    </defs>
  );
}

function Towers({
  id,
  towers,
  edge,
  edgeOp,
  beacons,
}: {
  id: string;
  towers: Tower[];
  edge: string;
  edgeOp: number;
  beacons: boolean;
}) {
  return (
    <>
      {towers.map((t, i) => {
        const y = GROUND - t.h;
        const fill = `url(#${id}-g${t.p})`;
        const stroke =
          edge === "none"
            ? "none"
            : edge === "neon"
              ? (t.neon ?? "#e879f9")
              : edge;
        return (
          <g key={`${t.x}-${i}`}>
            <rect
              x={t.x}
              y={y}
              width={t.w}
              height={t.h}
              fill={fill}
              stroke={stroke}
              strokeOpacity={edgeOp}
              strokeWidth={1.5}
            />
            <rect
              x={t.x}
              y={y}
              width={t.w}
              height={t.h}
              fill={`url(#${id}-w)`}
            />
            {t.neon && edge !== "none" && (
              <rect
                x={t.x + t.w - 8}
                y={y + t.h * 0.1}
                width={3}
                height={t.h * 0.5}
                fill={t.neon}
                className="cr-neon"
                style={{ animationDelay: `${-(i % 7) * 0.7}s` }}
              />
            )}
            {t.tier && (
              <>
                <rect
                  x={t.x + t.w * 0.2}
                  y={y - 22}
                  width={t.w * 0.6}
                  height={22}
                  fill={fill}
                  stroke={stroke}
                  strokeOpacity={edgeOp}
                  strokeWidth={1.5}
                />
                <line
                  x1={t.x + t.w / 2}
                  y1={y - 22}
                  x2={t.x + t.w / 2}
                  y2={y - 44}
                  stroke="#ffffff"
                  strokeOpacity={0.7}
                  strokeWidth={1.5}
                />
                {beacons && (
                  <circle
                    cx={t.x + t.w / 2}
                    cy={y - 45}
                    r={2.6}
                    fill="#ff3b3b"
                    className="cr-beacon"
                    style={{ animationDelay: `${-(i % 5) * 0.5}s` }}
                  />
                )}
              </>
            )}
          </g>
        );
      })}
    </>
  );
}

function Windows({ list }: { list: Win[] }) {
  return (
    <>
      {list.map((w, i) => (
        <rect
          key={i}
          x={w.x}
          y={w.y}
          width={3}
          height={4}
          fill={w.c}
          opacity={0.92}
          className={w.a ? `cr-w${w.a}` : undefined}
          style={w.a ? { animationDelay: `${-(i % 9) * 0.8}s` } : undefined}
        />
      ))}
    </>
  );
}

const SVG_CLS = "absolute inset-0 w-full h-full";
const ALIGN = "xMidYMax slice";
// Skyline box: proportional on normal sections, capped on very tall ones so the
// ring and the city never drift far apart.
const CITY_H = "h-[clamp(420px,64%,720px)]";

export function CyberRingScene() {
  const rootRef = useRef<HTMLDivElement>(null);

  // Pause every CSS animation while the section is off-screen
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([en]) => el.classList.toggle("cr-paused", !en.isIntersecting),
      { rootMargin: "120px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      <style>{RING_CSS}</style>

      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, #04010b 0%, #12052a 22%, #3a0b55 44%, #7d1163 60%, #d01672 72%, #ff3d9a 80%, #b0125f 100%)",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 12% 8%, rgba(88,28,135,0.45), transparent 45%), radial-gradient(ellipse at 90% 14%, rgba(30,64,175,0.32), transparent 45%)",
          }}
        />

        <div
          className="absolute top-0 left-0 w-px h-px"
          style={{ boxShadow: RING_STARS }}
        />
        <div
          className="absolute top-0 left-0 w-[2px] h-[2px] pix-blink"
          style={{ boxShadow: RING_STARS_BRIGHT }}
        />

        <div
          className="cr-shoot absolute w-[90px] h-[2px]"
          style={
            {
              top: "6%",
              left: "70%",
              background: "linear-gradient(90deg, #ffffff, transparent)",
              boxShadow: "0 0 8px 1px rgba(255,255,255,0.8)",
              opacity: 0,
              "--d": "13s",
              "--dl": "3s",
            } as CSSProperties
          }
        />
        {CARS.map((c, i) => (
          <div
            key={i}
            className="cr-car absolute left-0 h-[2px] rounded-full"
            style={{
              top: c.t,
              width: c.w,
              background: `linear-gradient(${c.r ? 270 : 90}deg, transparent, ${c.c})`,
              boxShadow: `0 0 8px 1px ${c.c}`,
              animation: `${c.r ? "cr-fly-r" : "cr-fly"} ${c.d}s linear ${c.dl}s infinite`,
            }}
          />
        ))}

        {/* warm glow along the horizon */}
        <div
          className="absolute inset-x-0 bottom-0 h-[clamp(420px,70%,780px)]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 55%, rgba(255,61,154,0.5), transparent 60%)",
          }}
        />

        {/* THE RING: the one bright element, pinned near the top */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[clamp(24px,5%,90px)] w-[min(46vh,52vw,440px)] aspect-square">
          <div
            className="absolute -inset-[25%] rounded-full blur-2xl"
            style={{
              background:
                "radial-gradient(circle, rgba(255,61,154,0.4), transparent 62%)",
            }}
          />
          <div
            className="absolute inset-[3%] rounded-full"
            style={{
              background:
                "radial-gradient(circle at 62% 28%, rgba(255,160,210,0.2) 0 8%, transparent 9%), radial-gradient(circle at 30% 60%, rgba(40,0,50,0.5) 0 7%, transparent 8%), radial-gradient(circle at 70% 68%, rgba(40,0,50,0.4) 0 5%, transparent 6%), radial-gradient(circle at 40% 30%, rgba(255,120,190,0.25), rgba(130,14,100,0.55) 60%, rgba(40,0,60,0.8) 100%)",
            }}
          />
          <div
            className="cr-ring absolute inset-[3%] rounded-full"
            style={{
              border: "4px solid #ff5fae",
              boxShadow:
                "0 0 5px 1px #ffd0ea, 0 0 18px 4px #ff2d95, 0 0 60px 14px rgba(255,45,149,0.6), 0 0 140px 34px rgba(255,45,149,0.3), inset 0 0 28px 4px rgba(255,45,149,0.55)",
            }}
          />
        </div>

        {/* far: hazy silhouettes */}
        <div
          className={`absolute inset-x-0 bottom-0 ${CITY_H} opacity-50`}
          style={{ filter: "blur(1.5px)" }}
        >
          <svg viewBox={VB} preserveAspectRatio={ALIGN} className={SVG_CLS}>
            <LayerDefs id="rf" pals={FAR_PAL} />
            <Towers
              id="rf"
              towers={FAR}
              edge="none"
              edgeOp={0}
              beacons={false}
            />
          </svg>
        </div>

        <div
          className="cr-fog absolute -inset-x-[10%] bottom-[18%] h-[200px] blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at 30% 60%, rgba(255,61,154,0.45), transparent 55%), radial-gradient(ellipse at 74% 55%, rgba(139,92,246,0.4), transparent 55%)",
          }}
        />

        {/* mid: dimmed so it stays behind the content */}
        <div className={`absolute inset-x-0 bottom-0 ${CITY_H}`}>
          <svg viewBox={VB} preserveAspectRatio={ALIGN} className={SVG_CLS}>
            <LayerDefs id="rm" pals={MID_PAL} />
            <defs>
              <linearGradient id="rm-river" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ff5fae" />
                <stop offset="0.35" stopColor="#d1167f" />
                <stop offset="1" stopColor="#3d0a50" />
              </linearGradient>
              <radialGradient id="rm-refl" cx="50%" cy="30%" r="60%">
                <stop offset="0" stopColor="#ffd0ea" stopOpacity="0.95" />
                <stop offset="0.4" stopColor="#ff3d9a" stopOpacity="0.6" />
                <stop offset="1" stopColor="#ff3d9a" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="rm-streak" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffe3f3" stopOpacity="0.9" />
                <stop offset="1" stopColor="#ff3d9a" stopOpacity="0" />
              </linearGradient>
            </defs>

            <g
              opacity={0.6}
              style={{
                filter:
                  "saturate(0.8) drop-shadow(0 0 4px rgba(255,90,190,0.4))",
              }}
            >
              <Towers
                id="rm"
                towers={MID}
                edge="#ff9be0"
                edgeOp={0.4}
                beacons
              />
              <Windows list={WIN_MID} />
            </g>

            <polygon
              points="600,560 1000,560 1240,700 360,700"
              fill="url(#rm-river)"
              opacity="0.95"
            />
            <ellipse cx="800" cy="610" rx="170" ry="70" fill="url(#rm-refl)" />
            {RIPPLES.map((y, i) => {
              const [l, r] = riverEdge(y);
              return (
                <line
                  key={y}
                  x1={l + 8}
                  x2={r - 8}
                  y1={y}
                  y2={y}
                  stroke="#ffc2e6"
                  strokeOpacity={0.4}
                  strokeWidth={1}
                  className="cr-shimmer"
                  style={{ animationDelay: `${-i * 0.6}s` }}
                />
              );
            })}
            {STREAKS.map((s, i) => (
              <rect
                key={i}
                x={s.x}
                y={566}
                width={5}
                height={120}
                fill="url(#rm-streak)"
                className="cr-shimmer"
                style={{ animationDelay: `${s.d}s` }}
              />
            ))}
            <g fill="#12031f" stroke="#ff7ad1" strokeOpacity="0.6">
              <rect x="640" y="598" width="320" height="4" />
              <rect x="560" y="636" width="480" height="5" />
              <rect x="690" y="602" width="5" height="12" />
              <rect x="905" y="602" width="5" height="12" />
              <rect x="640" y="641" width="6" height="14" />
              <rect x="950" y="641" width="6" height="14" />
              <rect x="770" y="576" width="60" height="16" />
              <path d="M778 576 Q800 548 822 576 Z" />
            </g>
            <circle
              cx="800"
              cy="549"
              r="2.4"
              fill="#ff3b3b"
              className="cr-beacon"
            />
          </svg>
        </div>

        <div
          className="cr-fog2 absolute -inset-x-[10%] bottom-[6%] h-[160px] blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at 22% 60%, rgba(99,102,241,0.4), transparent 55%), radial-gradient(ellipse at 80% 55%, rgba(236,72,153,0.4), transparent 55%)",
          }}
        />

        {/* near: framing towers with neon edges */}
        <div className={`absolute inset-x-0 bottom-0 ${CITY_H}`}>
          <svg viewBox={VB} preserveAspectRatio={ALIGN} className={SVG_CLS}>
            <LayerDefs id="rn" pals={NEAR_PAL} />
            <g style={{ filter: "drop-shadow(0 0 7px rgba(217,70,239,0.65))" }}>
              <Towers id="rn" towers={NEAR} edge="neon" edgeOp={0.85} beacons />
              <Windows list={WIN_NEAR} />
            </g>
          </svg>
        </div>

        {BOKEH.map((b, i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: b.l,
              bottom: b.b,
              width: b.s,
              height: b.s,
              background: b.c,
              opacity: b.o,
              filter: "blur(2px)",
              boxShadow: `0 0 14px 4px ${b.c}`,
            }}
          />
        ))}

        {/* READING LANE: calm band behind the content, city shows on the sides */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(4,0,12,0.5) 20%, rgba(4,0,12,0.5) 80%, transparent 100%)",
          }}
        />
        <div className="absolute inset-0 md:hidden bg-[rgba(4,0,12,0.45)]" />

        {/* blend into neighbouring sections */}
        <div
          className="absolute inset-x-0 top-0 h-24"
          style={{
            background:
              "linear-gradient(to bottom, rgba(3,0,10,0.85), transparent)",
          }}
        />

        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(0,0,0,0.12) 0px, rgba(0,0,0,0.12) 1px, transparent 1px, transparent 3px)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.55) 100%)",
          }}
        />
      </div>
    </div>
  );
}

export const RING_CSS = `
  @keyframes cr-ring    { 0%,100%{filter:brightness(.92)} 50%{filter:brightness(1.22)} }
  @keyframes cr-wink    { 0%,100%{opacity:.95} 50%{opacity:.08} }
  @keyframes cr-wink2   { 0%,40%{opacity:.95} 41%,70%{opacity:.05} 71%,100%{opacity:.95} }
  @keyframes cr-neon    { 0%,18%,22%,25%,53%,57%,100%{opacity:1} 20%,24%,55%{opacity:.2} }
  @keyframes cr-beacon  { 0%,55%{opacity:1} 56%,100%{opacity:.08} }
  @keyframes cr-fog     { from{transform:translateX(-6%)} to{transform:translateX(6%)} }
  @keyframes cr-fog2    { from{transform:translateX(5%)} to{transform:translateX(-5%)} }
  @keyframes cr-shimmer { 0%,100%{opacity:.25} 50%{opacity:.8} }
  @keyframes cr-fly     { from{transform:translateX(-12vw)} to{transform:translateX(112vw)} }
  @keyframes cr-fly-r   { from{transform:translateX(112vw)} to{transform:translateX(-12vw)} }
  @keyframes cr-shoot {
    0%   { opacity:0; transform:translate(0,0) rotate(-28deg); }
    1.5% { opacity:1; }
    6%   { opacity:0; transform:translate(-260px,140px) rotate(-28deg); }
    100% { opacity:0; transform:translate(-260px,140px) rotate(-28deg); }
  }
  .cr-ring    { animation: cr-ring 5s ease-in-out infinite; }
  .cr-w1 { animation: cr-wink 3s ease-in-out infinite; }
  .cr-w2 { animation: cr-wink 4.5s ease-in-out infinite; }
  .cr-w3 { animation: cr-wink2 6s linear infinite; }
  .cr-neon    { animation: cr-neon 5s linear infinite; }
  .cr-beacon  { animation: cr-beacon 2.2s steps(1,end) infinite; }
  .cr-fog     { animation: cr-fog 22s ease-in-out infinite alternate; }
  .cr-fog2    { animation: cr-fog2 28s ease-in-out infinite alternate; }
  .cr-shimmer { animation: cr-shimmer 4s ease-in-out infinite; }
  .cr-shoot   { animation: cr-shoot var(--d) linear var(--dl) infinite; }
  .cr-paused, .cr-paused * { animation-play-state: paused !important; }
  @media (prefers-reduced-motion: reduce) {
    .cr-ring,.cr-w1,.cr-w2,.cr-w3,.cr-neon,.cr-beacon,.cr-fog,.cr-fog2,
    .cr-shimmer,.cr-shoot { animation:none; }
    .cr-car, .cr-shoot { display:none; }
  }
`;
