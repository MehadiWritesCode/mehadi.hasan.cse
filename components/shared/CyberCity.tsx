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

// components/shared/CyberCity.tsx
// One source of truth for the neon city: used by BOTH the Hero and the Sidebar,
// so the two always look like one continuous scene.

// Tiny seeded RNG so server + client render the exact same scene (no hydration mismatch)
export function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

// [top color, bottom color]
export const PALETTES = [
  ["#7df3ff", "#2563eb"], // 0 cyan -> blue
  ["#ffb3e6", "#8b2cf5"], // 1 pink -> violet
  ["#ffc27a", "#f0125b"], // 2 orange -> hot red
  ["#6ff7e0", "#0891d9"], // 3 mint -> sky
  ["#b79bff", "#3b0764"], // 4 violet -> deep purple
  ["#5b21b6", "#1e1b4b"], // 5 dark low blocks
];

// [x, width, height, palette, hasTopTier]   (viewBox 1200 x 300, ground y = 300)
type Tower = [number, number, number, number, boolean?];

const FRONT: Tower[] = [
  [0, 60, 70, 5],
  [60, 50, 160, 0],
  [115, 40, 60, 5],
  [160, 34, 190, 0, true],
  [200, 50, 120, 1],
  [255, 58, 140, 1],
  [318, 50, 95, 1],
  [372, 44, 110, 4],
  [420, 50, 200, 2, true],
  [474, 36, 205, 2],
  [515, 60, 125, 3],
  [580, 62, 185, 3, true],
  [648, 56, 95, 1],
  [708, 70, 120, 4],
  [780, 40, 60, 0],
  [826, 56, 255, 1, true],
  [886, 48, 110, 4],
  [938, 54, 150, 0],
  [996, 46, 180, 0, true],
  [1046, 40, 80, 2],
  [1090, 52, 100, 3],
  [1148, 52, 70, 1],
];

const BACK: Tower[] = [
  [30, 70, 110, 4],
  [130, 60, 150, 4],
  [250, 70, 170, 4],
  [350, 60, 140, 4],
  [470, 70, 175, 4],
  [610, 60, 150, 4],
  [740, 70, 165, 4],
  [880, 60, 140, 4],
  [1010, 70, 160, 4],
  [1120, 60, 120, 4],
];

// Neon sign strips on a few towers (index in FRONT -> color)
const STRIPS: Record<number, string> = {
  3: "#22d3ee",
  8: "#fef08a",
  11: "#f472b6",
  15: "#f0abfc",
  18: "#67e8f9",
};

// Lit windows: some static, some blink at different speeds
const WIN_COLORS = ["#fde68a", "#67e8f9", "#f9a8d4", "#ffffff", "#fdba74"];
type Win = { x: number; y: number; c: string; a: number };
const WINDOWS: Win[] = (() => {
  const r = rng(99);
  const out: Win[] = [];
  FRONT.forEach(([x, w, h]) => {
    const cols = Math.floor((w - 4) / 6);
    const rows = Math.floor((h - 6) / 9);
    for (let gy = 0; gy < rows; gy++) {
      for (let gx = 0; gx < cols; gx++) {
        if (r() < 0.14) {
          out.push({
            x: x + 3 + gx * 6 + 1,
            y: 300 - h + 4 + gy * 9 + 2,
            c: WIN_COLORS[(r() * WIN_COLORS.length) | 0],
            a: r() < 0.38 ? 1 + ((r() * 4) | 0) : 0,
          });
        }
      }
    }
  });
  return out;
})();

export function Skyline({
  id,
  reflect = false,
  align = "xMidYMax slice",
}: {
  id: string; // must be unique per <svg> on the page
  reflect?: boolean;
  align?: string; // SVG preserveAspectRatio
}) {
  const tower = ([x, w, h, p, tier]: Tower, i: number, dim = false) => {
    const y = 300 - h;
    const fill = `url(#${id}-g${p})`;
    const stroke = dim ? "none" : "#ffffff";
    return (
      <g key={`${x}-${i}`}>
        <rect
          x={x}
          y={y}
          width={w}
          height={h}
          fill={fill}
          stroke={stroke}
          strokeOpacity={0.85}
          strokeWidth={1.5}
        />
        <rect x={x} y={y} width={w} height={h} fill={`url(#${id}-w)`} />
        {!dim && STRIPS[i] && (
          <rect
            x={x + w - 8}
            y={y + h * 0.12}
            width={3}
            height={h * 0.55}
            fill={STRIPS[i]}
            className="cy-neon"
            style={{ animationDelay: `${-i * 0.7}s` }}
          />
        )}
        {tier && (
          <>
            <rect
              x={x + w * 0.2}
              y={y - 22}
              width={w * 0.6}
              height={22}
              fill={fill}
              stroke={stroke}
              strokeOpacity={0.85}
              strokeWidth={1.5}
            />
            <rect
              x={x + w * 0.2}
              y={y - 22}
              width={w * 0.6}
              height={22}
              fill={`url(#${id}-w)`}
            />
            <line
              x1={x + w / 2}
              y1={y - 22}
              x2={x + w / 2}
              y2={y - 42}
              stroke="#ffffff"
              strokeOpacity={0.8}
              strokeWidth={1.5}
            />
            {!dim && !reflect && (
              <circle
                cx={x + w / 2}
                cy={y - 43}
                r={2.6}
                fill="#ff3b3b"
                className="cy-beacon"
                style={{ animationDelay: `${-(i % 5) * 0.5}s` }}
              />
            )}
          </>
        )}
      </g>
    );
  };

  return (
    <svg
      viewBox="0 0 1200 300"
      preserveAspectRatio={align}
      className="absolute inset-0 w-full h-full"
      aria-hidden
    >
      <defs>
        {PALETTES.map(([a, b], i) => (
          <linearGradient
            key={i}
            id={`${id}-g${i}`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0" stopColor={a} />
            <stop offset="1" stopColor={b} />
          </linearGradient>
        ))}
        <pattern
          id={`${id}-w`}
          width="6"
          height="9"
          patternUnits="userSpaceOnUse"
        >
          <rect width="1" height="9" fill="#ffffff" fillOpacity="0.3" />
          <rect y="8" width="6" height="1" fill="#000000" fillOpacity="0.28" />
        </pattern>
        <filter id={`${id}-smear`} x="-5%" y="-5%" width="110%" height="110%">
          <feGaussianBlur stdDeviation="2 8" />
        </filter>
      </defs>

      <g opacity="0.32">{BACK.map((t, i) => tower(t, i, true))}</g>
      <g
        filter={reflect ? `url(#${id}-smear)` : undefined}
        style={
          reflect
            ? undefined
            : { filter: "drop-shadow(0 0 6px rgba(217,70,239,0.65))" }
        }
      >
        {FRONT.map((t, i) => tower(t, i))}
        {!reflect &&
          WINDOWS.map((w, i) => (
            <rect
              key={i}
              x={w.x}
              y={w.y}
              width={3}
              height={4}
              fill={w.c}
              opacity={0.92}
              className={w.a ? `cy-w${w.a}` : undefined}
              style={w.a ? { animationDelay: `${-(i % 9) * 0.8}s` } : undefined}
            />
          ))}
      </g>
    </svg>
  );
}

// Stars as one box-shadow list. xUnit "vw" for full-width sections, "px" for narrow ones.
export function makeStars(
  n: number,
  seed: number,
  colors: string[],
  xMax = 100,
  xUnit: "vw" | "px" = "vw",
) {
  const r = rng(seed);
  return Array.from(
    { length: n },
    () =>
      `${(r() * xMax).toFixed(1)}${xUnit} ${(r() * 58).toFixed(1)}vh 0 ${
        colors[(r() * colors.length) | 0]
      }`,
  ).join(",");
}
export const STARS_DIM = makeStars(110, 7, [
  "#ffffff",
  "#c4b5fd",
  "#f9a8d4",
  "#a5f3fc",
]);
export const STARS_BRIGHT = makeStars(30, 21, [
  "#ffffff",
  "#ffe232",
  "#f46ee8",
  "#67e8f9",
]);

// Rain: SVG tile (slanted streaks) used as a repeating background
function rainTile(
  size: number,
  n: number,
  seed: number,
  color: string,
  len: number,
) {
  const r = rng(seed);
  const lines = Array.from({ length: n }, () => {
    const x = 6 + r() * (size - 12);
    const y = r() * (size - len - 2);
    const l = len * (0.6 + r() * 0.4);
    return `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x - l * 0.14).toFixed(1)}" y2="${(y + l).toFixed(1)}" stroke="${color}" stroke-opacity="${(0.35 + r() * 0.65).toFixed(2)}" stroke-width="1"/>`;
  }).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}">${lines}</svg>`;
  return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
}
export const RAIN_A = rainTile(240, 11, 5, "#cfe0ff", 34);
export const RAIN_B = rainTile(170, 7, 17, "#f5b8ff", 26);

// All keyframes + classes for the city (inject once per component with <style>{CITY_CSS}</style>)
export const CITY_CSS = `
  @keyframes cy-breathe { 0%,100%{opacity:.75} 50%{opacity:1} }
  @keyframes cy-pulse   { 0%,100%{opacity:.93} 50%{opacity:1} }
  @keyframes cy-ripple  { 0%,100%{transform:translateX(0)} 50%{transform:translateX(3px)} }
  @keyframes cy-wink    { 0%,100%{opacity:.95} 50%{opacity:.08} }
  @keyframes cy-wink2   { 0%,40%{opacity:.95} 41%,70%{opacity:.05} 71%,100%{opacity:.95} }
  @keyframes cy-neon    { 0%,18%,22%,25%,53%,57%,100%{opacity:1} 20%,24%,55%{opacity:.2} }
  @keyframes cy-beacon  { 0%,55%{opacity:1} 56%,100%{opacity:.08} }
  @keyframes cy-fly     { from{transform:translateX(-12vw)} to{transform:translateX(112vw)} }
  @keyframes cy-fly-r   { from{transform:translateX(112vw)} to{transform:translateX(-12vw)} }
  @keyframes cy-shoot {
    0%   { opacity:0; transform:translate(0,0) rotate(-28deg); }
    1.5% { opacity:1; }
    6%   { opacity:0; transform:translate(-260px,140px) rotate(-28deg); }
    100% { opacity:0; transform:translate(-260px,140px) rotate(-28deg); }
  }
  @keyframes cy-sweep { from{transform:rotate(-20deg)} to{transform:rotate(20deg)} }
  @keyframes cy-drift { from{transform:translateX(-6%)} to{transform:translateX(6%)} }
  @keyframes cy-rain-a { from{transform:translateY(0)} to{transform:translateY(240px)} }
  @keyframes cy-rain-b { from{transform:translateY(0)} to{transform:translateY(170px)} }
  @keyframes cy-glitch {
    0%,92%,100% { transform:none; }
    93% { text-shadow:-3px 0 0 #22d3ee,3px 0 0 #f43f5e,4px 4px 0 #b45309; transform:translateX(2px); }
    95% { text-shadow:3px 0 0 #22d3ee,-3px 0 0 #f43f5e,4px 4px 0 #b45309; transform:translateX(-2px); }
    97% { text-shadow:-2px 0 0 #22d3ee,2px 0 0 #f43f5e; transform:none; }
  }
  .cy-breathe { animation: cy-breathe 8s ease-in-out infinite; }
  .cy-pulse   { animation: cy-pulse 6s ease-in-out infinite; }
  .cy-ripple  { animation: cy-ripple 7s ease-in-out infinite; }
  .cy-w1 { animation: cy-wink 3s ease-in-out infinite; }
  .cy-w2 { animation: cy-wink 4.5s ease-in-out infinite; }
  .cy-w3 { animation: cy-wink2 6s linear infinite; }
  .cy-w4 { animation: cy-wink2 8s linear infinite; }
  .cy-neon   { animation: cy-neon 5s linear infinite; }
  .cy-beacon { animation: cy-beacon 2.2s steps(1,end) infinite; }
  .cy-shoot  { animation: cy-shoot var(--d) linear var(--dl) infinite; }
  .cy-beam   { animation: cy-sweep 9s ease-in-out infinite alternate; }
  .cy-fog    { animation: cy-drift 22s ease-in-out infinite alternate; }
  .cy-rain-a { animation: cy-rain-a .7s linear infinite; }
  .cy-rain-b { animation: cy-rain-b .5s linear infinite; }
  .cy-glitch { animation: cy-glitch 8s steps(1,end) infinite; }
  @media (prefers-reduced-motion: reduce) {
    .cy-breathe,.cy-pulse,.cy-ripple,.cy-w1,.cy-w2,.cy-w3,.cy-w4,.cy-neon,
    .cy-beacon,.cy-shoot,.cy-beam,.cy-fog,.cy-rain-a,.cy-rain-b,.cy-glitch { animation:none; }
    .cy-car, .cy-shoot, .cy-rain { display:none; }
  }
`;
