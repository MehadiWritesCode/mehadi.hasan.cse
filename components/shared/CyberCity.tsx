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
//
// Depth stack (back to front):
//   far haze towers -> back towers + dim windows -> atmospheric haze
//   -> roof bloom + street light pools -> front towers
//      (rim light, shading, neon bands, billboards, rooftop props, crown lights)
//   -> holograms -> ground glow
// Public API is unchanged: rng, PALETTES, Skyline, makeStars, STARS_DIM,
// STARS_BRIGHT, RAIN_A, RAIN_B, CITY_CSS.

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

// Farthest layer: soft haze silhouettes, only there to give the city depth
const FAR: Tower[] = [
  [0, 50, 80, 4],
  [70, 44, 112, 4],
  [150, 56, 96, 4],
  [240, 40, 132, 4],
  [330, 60, 102, 4],
  [410, 48, 138, 4],
  [520, 56, 106, 4],
  [610, 44, 142, 4],
  [700, 60, 102, 4],
  [790, 50, 152, 4],
  [880, 46, 116, 4],
  [960, 58, 136, 4],
  [1050, 50, 102, 4],
  [1130, 56, 122, 4],
];

// Neon sign strips on a few towers (index in FRONT -> color)
const STRIPS: Record<number, string> = {
  3: "#22d3ee",
  8: "#fef08a",
  11: "#f472b6",
  15: "#f0abfc",
  18: "#67e8f9",
};

// Billboards: a dark panel with a neon frame and blinking LED bars
// (i = index in FRONT, fy = how far down the tower, 0..1)
const SIGNS: { i: number; fy: number; c: string; c2: string }[] = [
  { i: 4, fy: 0.32, c: "#f472b6", c2: "#67e8f9" },
  { i: 5, fy: 0.2, c: "#22d3ee", c2: "#fde68a" },
  { i: 8, fy: 0.5, c: "#fb7185", c2: "#fde68a" },
  { i: 11, fy: 0.45, c: "#fde68a", c2: "#f472b6" },
  { i: 15, fy: 0.55, c: "#f0abfc", c2: "#22d3ee" },
  { i: 17, fy: 0.3, c: "#67e8f9", c2: "#fb923c" },
];
const SIGN_H = 18;
const SIGN_BARS = [0.9, 0.55, 0.75];

// Window colours follow the tower's palette so each block has its own mood
const TOWER_WIN: string[][] = [
  ["#67e8f9", "#ffffff", "#fde68a"],
  ["#f9a8d4", "#fde68a", "#ffffff"],
  ["#fdba74", "#fde68a", "#fecaca"],
  ["#6ff7e0", "#ffffff", "#a5f3fc"],
  ["#c4b5fd", "#f9a8d4", "#ffffff"],
  ["#a78bfa", "#fde68a", "#ffffff"],
];

// Lit windows: some static, some blink at different speeds. Whole floors
// light up together now and then, which reads like real offices at night.
type Win = { x: number; y: number; c: string; a: number };
const WINDOWS: Win[] = (() => {
  const r = rng(99);
  const out: Win[] = [];
  FRONT.forEach(([x, w, h, p], ti) => {
    const cols = Math.floor((w - 4) / 6);
    const rows = Math.floor((h - 6) / 9);
    const sign = SIGNS.find((s) => s.i === ti);
    const pal = TOWER_WIN[p];
    for (let gy = 0; gy < rows; gy++) {
      const rowProb = r() < 0.18 ? 0.7 : 0.12;
      for (let gx = 0; gx < cols; gx++) {
        if (r() < rowProb) {
          const wy = 300 - h + 4 + gy * 9 + 2;
          if (sign) {
            const sy = 300 - h + h * sign.fy;
            if (wy > sy - 4 && wy < sy + SIGN_H + 2) continue;
          }
          out.push({
            x: x + 3 + gx * 6 + 1,
            y: wy,
            c: pal[(r() * pal.length) | 0],
            a: r() < 0.38 ? 1 + ((r() * 4) | 0) : 0,
          });
        }
      }
    }
  });
  return out;
})();

// Tiny dim windows on the back layer (depth cue)
const BACK_WIN = (() => {
  const r = rng(41);
  return BACK.flatMap(([x, w, h]) =>
    Array.from({ length: 8 }, () => ({
      x: x + 4 + r() * (w - 10),
      y: 300 - h + 8 + r() * (h - 20),
      c: ["#c4b5fd", "#f9a8d4", "#a5f3fc"][(r() * 3) | 0],
    })),
  );
})();

// Rooftop props, one per front tower (antenna / tank / AC units / dish)
const PROPS = (() => {
  const r = rng(61);
  return FRONT.map(() => ({ kind: (r() * 4) | 0, k: r() }));
})();

// Thin glowing floor bands across some towers
const BANDS = (() => {
  const r = rng(77);
  return FRONT.map(([x, w, h, p]) =>
    Array.from({ length: (r() * 3) | 0 }, () => ({
      x,
      w,
      y: 300 - h + 12 + r() * (h - 32),
      c: PALETTES[p][0],
    })),
  );
})();

// Neon light pools on the street
const POOLS: [number, string][] = [
  [120, "#22d3ee"],
  [330, "#f472b6"],
  [640, "#fde68a"],
  [900, "#f0abfc"],
  [1100, "#67e8f9"],
];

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
    const cx = x + w / 2;
    const fill = `url(#${id}-g${p})`;
    const stroke = dim ? "none" : "#ffffff";
    const detail = !dim && !reflect;
    const prop = PROPS[i];
    const sign = detail ? SIGNS.find((s) => s.i === i) : undefined;
    const crownN = 4;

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
        {/* side shading: dark on the left, neon rim on the right */}
        {!dim && (
          <rect x={x} y={y} width={w} height={h} fill={`url(#${id}-sh)`} />
        )}

        {/* glowing floor bands */}
        {detail &&
          BANDS[i]?.map((b, k) => (
            <rect
              key={k}
              x={b.x}
              y={b.y}
              width={b.w}
              height={1.4}
              fill={b.c}
              opacity={0.6}
            />
          ))}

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

        {/* billboard */}
        {sign && (
          <g>
            <rect
              x={x + 5}
              y={y + h * sign.fy}
              width={w - 10}
              height={SIGN_H}
              fill="#07010f"
              fillOpacity={0.88}
              stroke={sign.c}
              strokeWidth={1.2}
              className="cy-neon"
              style={{ animationDelay: `${-i * 0.5}s` }}
            />
            {SIGN_BARS.map((f, j) => (
              <rect
                key={j}
                x={x + 8}
                y={y + h * sign.fy + 3 + j * 4.6}
                width={(w - 16) * f}
                height={2.2}
                fill={j % 2 ? sign.c2 : sign.c}
                className="cy-led"
                style={{ animationDelay: `${-j * 0.45 - i * 0.2}s` }}
              />
            ))}
          </g>
        )}

        {/* rooftop props on towers without a crown tier */}
        {!dim && !tier && prop && (
          <g
            stroke="#ffffff"
            strokeOpacity={0.55}
            strokeWidth={1}
            fill="#120630"
          >
            {prop.kind === 0 && (
              <>
                <line
                  x1={cx}
                  y1={y}
                  x2={cx}
                  y2={y - 10 - prop.k * 14}
                  fill="none"
                />
                {detail && (
                  <circle
                    cx={cx}
                    cy={y - 11 - prop.k * 14}
                    r={1.8}
                    fill="#ff3b3b"
                    stroke="none"
                    className="cy-beacon"
                    style={{ animationDelay: `${-(i % 5) * 0.4}s` }}
                  />
                )}
              </>
            )}
            {prop.kind === 1 && (
              <>
                <rect x={x + w * 0.25} y={y - 9} width={w * 0.3} height={7} />
                <line x1={x + w * 0.3} y1={y - 2} x2={x + w * 0.3} y2={y} />
                <line x1={x + w * 0.5} y1={y - 2} x2={x + w * 0.5} y2={y} />
              </>
            )}
            {prop.kind === 2 && (
              <>
                <rect x={x + 4} y={y - 5} width={9} height={5} />
                <rect x={x + 16} y={y - 8} width={11} height={8} />
              </>
            )}
            {prop.kind === 3 && (
              <path d={`M${cx - 6} ${y} Q${cx} ${y - 13} ${cx + 6} ${y}Z`} />
            )}
          </g>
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
            {/* crown lights chase along the roof of the tier */}
            {detail &&
              Array.from({ length: crownN }, (_, j) => (
                <circle
                  key={j}
                  cx={x + w * 0.2 + 2 + (j * (w * 0.6 - 4)) / (crownN - 1)}
                  cy={y - 24}
                  r={1.1}
                  fill="#ffffff"
                  className="cy-led"
                  style={{ animationDelay: `${-j * 0.28}s` }}
                />
              ))}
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
        <filter id={`${id}-bl`} x="-10%" y="-40%" width="120%" height="180%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
        {/* left shade -> right neon rim */}
        <linearGradient id={`${id}-sh`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000010" stopOpacity="0.5" />
          <stop offset="0.55" stopColor="#000010" stopOpacity="0" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.16" />
        </linearGradient>
        <linearGradient id={`${id}-far`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a78bfa" stopOpacity="0.9" />
          <stop offset="1" stopColor="#5b21b6" stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id={`${id}-haze`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.3" stopColor="#8b2cf5" stopOpacity="0" />
          <stop offset="1" stopColor="#f472b6" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id={`${id}-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0abfc" stopOpacity="0" />
          <stop offset="1" stopColor="#f0abfc" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* farthest haze */}
      <g opacity="0.22">
        {FAR.map(([x, w, h], i) => (
          <rect
            key={i}
            x={x}
            y={300 - h}
            width={w}
            height={h}
            fill={`url(#${id}-far)`}
          />
        ))}
      </g>

      {/* back layer + tiny lit windows */}
      <g opacity="0.32">{BACK.map((t, i) => tower(t, i, true))}</g>
      {!reflect && (
        <g opacity="0.45">
          {BACK_WIN.map((w, i) => (
            <rect key={i} x={w.x} y={w.y} width={2} height={3} fill={w.c} />
          ))}
        </g>
      )}

      {/* atmosphere between the layers */}
      <rect width="1200" height="300" fill={`url(#${id}-haze)`} />

      {/* roof bloom + street light pools (one blur pass for all) */}
      {!reflect && (
        <g filter={`url(#${id}-bl)`} opacity="0.55">
          {FRONT.map(([x, w, , p], i) => (
            <rect
              key={i}
              x={x}
              y={300 - FRONT[i][2] - 2}
              width={w}
              height={6}
              fill={PALETTES[p][0]}
            />
          ))}
          {POOLS.map(([x, c]) => (
            <ellipse key={x} cx={x} cy={298} rx={46} ry={5} fill={c} />
          ))}
        </g>
      )}

      {/* front towers */}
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

      {/* holograms floating above two towers */}
      {!reflect && (
        <g>
          <g
            className="cy-holo"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          >
            <polygon
              points="177,34 188,50 177,66 166,50"
              fill="rgba(34,211,238,0.14)"
              stroke="#22d3ee"
              strokeWidth="1.2"
            />
            <line
              x1="177"
              y1="34"
              x2="177"
              y2="66"
              stroke="#22d3ee"
              strokeOpacity="0.6"
            />
          </g>
          <g
            className="cy-holo"
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              animationDelay: "-1.7s",
            }}
          >
            <ellipse
              cx="1019"
              cy="56"
              rx="13"
              ry="13"
              fill="rgba(240,171,252,0.12)"
              stroke="#f0abfc"
              strokeWidth="1.2"
            />
            <ellipse
              cx="1019"
              cy="56"
              rx="13"
              ry="5"
              fill="none"
              stroke="#f0abfc"
              strokeOpacity="0.6"
            />
          </g>
        </g>
      )}

      {/* ground glow */}
      {!reflect && (
        <rect y="266" width="1200" height="34" fill={`url(#${id}-ground)`} />
      )}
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
  @keyframes cy-led     { 0%,100%{opacity:1} 50%{opacity:.2} }
  @keyframes cy-holo    { 0%,100%{transform:scaleX(1);opacity:.95} 50%{transform:scaleX(.18);opacity:.5} }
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
  .cy-led    { animation: cy-led 1.4s steps(2,end) infinite; }
  .cy-holo   { animation: cy-holo 4s ease-in-out infinite; }
  .cy-shoot  { animation: cy-shoot var(--d) linear var(--dl) infinite; }
  .cy-beam   { animation: cy-sweep 9s ease-in-out infinite alternate; }
  .cy-fog    { animation: cy-drift 22s ease-in-out infinite alternate; }
  .cy-rain-a { animation: cy-rain-a .7s linear infinite; }
  .cy-rain-b { animation: cy-rain-b .5s linear infinite; }
  .cy-glitch { animation: cy-glitch 8s steps(1,end) infinite; }
  @media (prefers-reduced-motion: reduce) {
    .cy-breathe,.cy-pulse,.cy-ripple,.cy-w1,.cy-w2,.cy-w3,.cy-w4,.cy-neon,
    .cy-beacon,.cy-led,.cy-holo,.cy-shoot,.cy-beam,.cy-fog,.cy-rain-a,.cy-rain-b,.cy-glitch { animation:none; }
    .cy-car, .cy-shoot, .cy-rain { display:none; }
  }
`;
