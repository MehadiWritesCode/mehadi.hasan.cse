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
// Three rich, layered backdrops that scroll with their section:
//   "castle"    moonlit castle: aurora, cloud-veiled moon, 3 parallax ridges,
//               pine forests, torch-lit gate, banner, bats, fireflies
//   "medical"   patient-monitor wall: ECG + pleth + resp traces, live vitals HUD,
//               double-helix DNA, drifting molecules, scan sweep, rising cells
//   "blackhole" nebula + 3 star depths, doppler-shaded accretion disk with sparks,
//               lensed ring, relativistic jets, shooting stars
// Each has ONE focal element; everything else stays quiet.
// Pure CSS/SVG. Animations pause off-screen and respect reduced motion.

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

/* ───────────────────────── Shared generators (built once) ───────────────────────── */

// extra star depths as box-shadow strings
const makeStars = (seed: number, n: number, palette: string[]) => {
  const r = rng(seed);
  return Array.from(
    { length: n },
    () =>
      `${(r() * 2200) | 0}px ${(r() * 1400) | 0}px 0 ${palette[(r() * palette.length) | 0]}`,
  ).join(",");
};
const STARS_FAR = makeStars(21, 170, [
  "rgba(255,255,255,.35)",
  "rgba(186,200,255,.4)",
  "rgba(255,226,190,.35)",
]);
const STARS_WARM = makeStars(33, 38, [
  "rgba(255,210,160,.95)",
  "rgba(190,210,255,.95)",
  "rgba(255,255,255,.95)",
]);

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
  [905, 460, 3],
  [1010, 345, 2],
];

// stepped pine silhouette
const f1 = (n: number) => n.toFixed(1);
const pine = (x: number, y: number, h: number) => {
  const w = h * 0.34;
  return `M${f1(x)} ${f1(y - h)}L${f1(x - w * 0.5)} ${f1(y - h * 0.6)}H${f1(x - w * 0.25)}L${f1(x - w * 0.75)} ${f1(y - h * 0.25)}H${f1(x - w * 0.4)}L${f1(x - w)} ${f1(y)}H${f1(x + w)}L${f1(x + w * 0.4)} ${f1(y - h * 0.25)}H${f1(x + w * 0.75)}L${f1(x + w * 0.25)} ${f1(y - h * 0.6)}H${f1(x + w * 0.5)}Z`;
};
const forest = (
  seed: number,
  x0: number,
  x1: number,
  y: number,
  hMin: number,
  hMax: number,
  gap: number,
) => {
  const r = rng(seed);
  let d = "";
  for (let x = x0; x < x1; x += gap * (0.6 + r() * 0.8))
    d += pine(x, y + r() * 8, hMin + r() * (hMax - hMin));
  return d;
};
const FOREST_FAR =
  forest(5, -20, 880, 604, 46, 92, 26) + forest(6, 1420, 1640, 590, 46, 92, 26);
const FOREST_NEAR_L = forest(9, -40, 540, 706, 120, 240, 40);
const FOREST_NEAR_R = forest(11, 1300, 1650, 706, 100, 200, 38);

const BATS = [
  { t: "12%", d: 26, dl: 2, s: 22 },
  { t: "22%", d: 34, dl: 11, s: 16 },
  { t: "8%", d: 30, dl: 19, s: 18 },
];

function Castle() {
  return (
    <>
      <div
        className={FILL}
        style={{
          background:
            "linear-gradient(to bottom, #02000a 0%, #140836 42%, #3a1048 70%, #6b2150 100%)",
        }}
      />

      {/* aurora ribbons */}
      <div
        className="ab-aurora absolute -inset-x-[10%] top-[2%] h-[34%] blur-3xl opacity-60"
        style={{
          background:
            "linear-gradient(100deg, transparent 4%, rgba(52,211,153,.22) 26%, rgba(167,139,250,.38) 52%, rgba(244,114,182,.24) 76%, transparent 96%)",
        }}
      />
      <div
        className="ab-aurora absolute -inset-x-[10%] top-[10%] h-[22%] blur-3xl opacity-40 [animation-direction:alternate-reverse] [animation-duration:26s]"
        style={{
          background:
            "linear-gradient(80deg, transparent 10%, rgba(56,189,248,.25) 40%, rgba(192,132,252,.3) 70%, transparent 92%)",
        }}
      />

      <Par x={-5} y={-3}>
        <div
          className="ab-twinkle absolute top-0 left-0 w-px h-px [animation-duration:7s]"
          style={{ boxShadow: STARS_FAR }}
        />
        <div
          className="ab-twinkle absolute top-0 left-0 w-px h-px"
          style={{ boxShadow: STARS_DIM }}
        />
        <div
          className="absolute top-0 left-0 w-[2px] h-[2px] pix-blink"
          style={{ boxShadow: STARS_BRIGHT }}
        />
        {/* moon + halo + craters */}
        <div className="absolute left-[12%] top-[9%] w-[104px] h-[104px]">
          <div className="absolute -inset-10 rounded-full border border-amber-200/[0.07]" />
          <div className="absolute -inset-5 rounded-full border border-amber-200/10" />
          <div
            className="absolute inset-0 rounded-full overflow-hidden"
            style={{
              background:
                "radial-gradient(circle at 38% 36%, #fffbe6, #fde68a 70%)",
              boxShadow:
                "0 0 70px 20px rgba(253,230,138,.32), 0 0 200px 70px rgba(253,230,138,.12)",
            }}
          >
            {(
              [
                [58, 30, 24],
                [24, 56, 18],
                [60, 64, 13],
                [38, 20, 10],
                [76, 52, 8],
              ] as const
            ).map(([l, t, s], i) => (
              <span
                key={i}
                className="absolute rounded-full"
                style={{
                  left: `${l}%`,
                  top: `${t}%`,
                  width: s,
                  height: s,
                  background:
                    "radial-gradient(circle at 60% 60%, rgba(180,140,60,.34), rgba(180,140,60,.08) 70%)",
                }}
              />
            ))}
          </div>
        </div>
        {/* slow clouds crossing the moon */}
        <div
          className="ab-cloud absolute left-0 top-[11%] w-72 h-10 rounded-full blur-2xl"
          style={{ background: "rgba(120,90,180,.28)" }}
        />
        <div
          className="ab-cloud absolute left-0 top-[19%] w-96 h-12 rounded-full blur-2xl [animation-duration:110s] [animation-delay:-40s]"
          style={{ background: "rgba(90,60,150,.22)" }}
        />
      </Par>

      <div
        className="absolute inset-x-0 bottom-0 h-[60%]"
        style={{
          background:
            "radial-gradient(ellipse at 74% 70%, rgba(251,146,60,.30), transparent 55%)",
        }}
      />

      {/* far mountains */}
      <Par x={-7} y={-2}>
        <div className="absolute inset-x-0 bottom-0 h-[clamp(420px,70%,740px)]">
          <svg
            viewBox="0 0 1600 700"
            preserveAspectRatio="xMidYMax slice"
            className={FILL + " w-full h-full"}
          >
            <defs>
              <linearGradient id="ab-m" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#3b1d6e" />
                <stop offset="1" stopColor="#1a0b3d" />
              </linearGradient>
            </defs>
            <path
              d="M0 470 L110 392 L200 440 L330 318 L440 420 L540 372 L690 468 L850 350 L980 448 L1110 372 L1250 458 L1400 330 L1500 408 L1600 372 V700 H0Z"
              fill="url(#ab-m)"
              stroke="#c4b5fd"
              strokeOpacity="0.18"
              strokeWidth="1.5"
            />
            {/* moonlit snow caps */}
            <path
              d="M330 318 L300 352 L320 346 L336 366 L352 344 L370 352Z M850 350 L820 384 L842 376 L858 396 L874 374 L892 384Z M1400 330 L1372 362 L1392 356 L1406 376 L1424 354 L1440 364Z"
              fill="#ede9fe"
              opacity="0.32"
            />
          </svg>
        </div>
      </Par>

      {/* hill, far pines, castle */}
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
              <radialGradient id="ab-gate" cx="0.5" cy="1" r="0.8">
                <stop offset="0" stopColor="#fde68a" />
                <stop offset="1" stopColor="#f59e0b" />
              </radialGradient>
            </defs>
            <path
              d="M0 560 Q300 470 620 540 T1220 510 T1600 490 V700 H0Z"
              fill="#150833"
            />
            <path d={FOREST_FAR} fill="#0d0526" opacity="0.95" />

            {/* castle */}
            <g
              fill="url(#ab-c)"
              stroke="#a78bfa"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            >
              <rect x="940" y="500" width="40" height="70" />
              <rect x="880" y="440" width="62" height="130" />
              <polygon points="872,440 911,384 950,440" />
              <rect x="980" y="470" width="420" height="100" />
              <rect x="1120" y="360" width="140" height="110" />
              <rect x="1150" y="300" width="80" height="170" />
              <rect x="1000" y="380" width="70" height="190" />
              <rect x="1330" y="390" width="70" height="180" />
              <rect x="1400" y="510" width="48" height="60" />
              <polygon points="1140,300 1190,220 1240,300" />
              <polygon points="990,380 1035,320 1080,380" />
              <polygon points="1320,390 1365,330 1410,390" />
              {CRENELS(980, 1400, 470)}
              {CRENELS(1120, 1260, 360)}
            </g>
            {/* wall arches */}
            <g fill="#0a0220" opacity="0.6">
              {[1090, 1260].map((x) => (
                <path
                  key={x}
                  d={`M${x} 570 V540 Q${x + 12} 520 ${x + 24} 540 V570Z`}
                />
              ))}
            </g>
            {/* banner */}
            <line
              x1="1190"
              y1="220"
              x2="1190"
              y2="188"
              stroke="#fff"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
            <polygon
              points="1190,188 1216,196 1190,204"
              fill="#fbbf24"
              className="ab-flag"
              style={{ transformOrigin: "1190px 196px" }}
            />
            <line
              x1="911"
              y1="384"
              x2="911"
              y2="362"
              stroke="#fff"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            <polygon
              points="911,362 929,368 911,374"
              fill="#f472b6"
              className="ab-flag [animation-delay:-.9s]"
              style={{ transformOrigin: "911px 368px" }}
            />

            {/* gate + drawbridge + torches */}
            <path
              d="M1165 570 V536 Q1190 506 1215 536 V570Z"
              fill="url(#ab-gate)"
              opacity="0.6"
              className="ab-pulse"
            />
            <path
              d="M1165 570 H1215 L1236 612 H1144Z"
              fill="#2a1208"
              stroke="#a78bfa"
              strokeOpacity="0.25"
            />
            {[1146, 1234].map((x, i) => (
              <g key={x}>
                <circle
                  cx={x}
                  cy={546}
                  r="16"
                  fill="#fb923c"
                  opacity="0.28"
                  className="ab-flick"
                  style={{ animationDelay: `${-i * 0.7}s` }}
                />
                <circle
                  cx={x}
                  cy={548}
                  r="3.4"
                  fill="#fde68a"
                  className="ab-flick"
                  style={{ animationDelay: `${-i * 0.7}s` }}
                />
              </g>
            ))}

            {WINDOWS.map(([x, y, k], i) => (
              <rect
                key={i}
                x={x}
                y={y}
                width="8"
                height="13"
                fill="#fbbf24"
                className="ab-wink"
                style={{
                  animationDelay: `${-k * 1.3}s`,
                  animationDuration: `${1.6 + k * 0.9}s`,
                }}
              />
            ))}
          </svg>
        </div>
      </Par>

      {/* foreground: near pines + ground (closest layer, moves most) */}
      <Par x={-24} y={-6}>
        <div className="absolute inset-x-0 bottom-0 h-[clamp(380px,62%,660px)]">
          <svg
            viewBox="0 0 1600 700"
            preserveAspectRatio="xMidYMax slice"
            className={FILL + " w-full h-full"}
          >
            <path d={FOREST_NEAR_L} fill="#05010f" />
            <path d={FOREST_NEAR_R} fill="#05010f" />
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
            "radial-gradient(ellipse at 30% 60%, rgba(167,139,250,.35), transparent 55%), radial-gradient(ellipse at 76% 55%, rgba(251,146,60,.25), transparent 55%)",
        }}
      />
    </>
  );
}

/* ─────────────────────────────── Medical ─────────────────────────────── */

const ECG_D =
  "M0 60 H140 L165 60 L185 30 L205 60 H225 L238 14 L258 108 L278 60 H300 Q340 30 380 60 H600";
const PLETH_D =
  "M0 40 C20 40 30 6 50 6 C70 6 70 34 90 38 C100 40 104 32 112 34 C122 36 124 40 140 40 H300";
const RESP_D = "M0 34 C225 -2 225 -2 450 34 S675 70 900 34";

function Trace({
  id,
  d,
  period,
  h,
  top,
  dur,
  stroke,
  glow,
  sw = 2,
  op = 1,
}: {
  id: string;
  d: string;
  period: number;
  h: number;
  top: string;
  dur: string;
  stroke: string;
  glow: string;
  sw?: number;
  op?: number;
}) {
  const reps = Math.ceil(4200 / period);
  const mask =
    "linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent)";
  return (
    <div
      className="absolute inset-x-0 -translate-y-1/2 overflow-hidden"
      style={{
        top,
        height: h,
        opacity: op,
        WebkitMaskImage: mask,
        maskImage: mask,
      }}
    >
      <svg
        width={reps * period}
        height={h}
        className="ab-trace"
        fill="none"
        style={
          {
            "--p": `${period}px`,
            animationDuration: dur,
            filter: `drop-shadow(0 0 6px ${glow})`,
          } as CSSProperties
        }
      >
        <defs>
          <path id={id} d={d} />
        </defs>
        {Array.from({ length: reps }, (_, k) => (
          <use
            key={k}
            href={`#${id}`}
            x={k * period}
            stroke={stroke}
            strokeWidth={sw}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        ))}
      </svg>
    </div>
  );
}

const VITALS = [
  { k: "HR", v: "72", u: "bpm", c: "#6ee7b7", heart: true },
  { k: "SpO₂", v: "98", u: "%", c: "#67e8f9", heart: false },
  { k: "NIBP", v: "118/76", u: "mmHg", c: "#fcd34d", heart: false },
];

const MOLECULES = [
  { l: "38%", t: "13%", s: 110, d: 22, dl: 0 },
  { l: "60%", t: "76%", s: 140, d: 28, dl: -9 },
  { l: "22%", t: "72%", s: 90, d: 19, dl: -4 },
];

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
        <svg className={FILL + " w-full h-full opacity-[0.16]"} aria-hidden>
          <defs>
            <pattern
              id="ab-plus"
              width="48"
              height="48"
              patternUnits="userSpaceOnUse"
            >
              <path d="M24 20v8M20 24h8" stroke="#22d3ee" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ab-plus)" />
        </svg>
      </Par>

      <div
        className="ab-pulse absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2 w-[70%] h-[34%] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse, rgba(34,211,238,.30), transparent 65%)",
        }}
      />

      {/* scan sweep */}
      <div
        className="ab-sweep absolute top-0 bottom-0 left-0 w-40"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(34,211,238,.10), transparent)",
        }}
      />

      {/* drifting molecules */}
      <Par x={-10} y={-5}>
        {MOLECULES.map((m, i) => (
          <svg
            key={i}
            viewBox="0 0 120 120"
            width={m.s}
            height={m.s}
            className="ab-drift absolute opacity-40"
            style={{
              left: m.l,
              top: m.t,
              animationDuration: `${m.d}s`,
              animationDelay: `${m.dl}s`,
              filter: "drop-shadow(0 0 5px #22d3ee)",
            }}
            fill="none"
            stroke="#67e8f9"
            strokeWidth="1.6"
          >
            <polygon points="88,60 74,84.2 46,84.2 32,60 46,35.8 74,35.8" />
            <line x1="88" y1="60" x2="110" y2="60" />
            <line x1="46" y1="35.8" x2="34" y2="14" />
            <line x1="46" y1="84.2" x2="34" y2="106" />
            {[
              [88, 60],
              [74, 84.2],
              [46, 84.2],
              [32, 60],
              [46, 35.8],
              [74, 35.8],
            ].map(([x, y], k) => (
              <circle
                key={k}
                cx={x}
                cy={y}
                r="3"
                fill="#22d3ee"
                stroke="none"
              />
            ))}
            <circle cx="110" cy="60" r="5" fill="#6ee7b7" stroke="none" />
            <circle cx="34" cy="14" r="4" fill="#6ee7b7" stroke="none" />
            <circle cx="34" cy="106" r="4" fill="#22d3ee" stroke="none" />
          </svg>
        ))}
      </Par>

      {/* secondary traces (quiet) */}
      <Par x={-5} y={-3}>
        <Trace
          id="ab-resp-p"
          d={RESP_D}
          period={900}
          h={70}
          top="34%"
          dur="3.6s"
          stroke="#7dd3fc"
          glow="#38bdf8"
          sw={1.8}
          op={0.32}
        />
        <Trace
          id="ab-pleth-p"
          d={PLETH_D}
          period={300}
          h={60}
          top="80%"
          dur="1.2s"
          stroke="#6ee7b7"
          glow="#34d399"
          sw={2}
          op={0.5}
        />
      </Par>

      {/* ECG: the one focal element */}
      <Par x={-8} y={-5}>
        <Trace
          id="ab-ecg-p"
          d={ECG_D}
          period={600}
          h={120}
          top="58%"
          dur="2.4s"
          stroke="#67e8f9"
          glow="#22d3ee"
          sw={2.5}
        />
      </Par>

      {/* vitals HUD */}
      <Par x={-6} y={-4}>
        <div className="absolute left-[5%] top-[9%] hidden sm:flex flex-col gap-5 opacity-85 select-none">
          {VITALS.map((x) => (
            <div key={x.k} className="font-mono leading-none">
              <div
                className="flex items-center gap-2 text-[10px] tracking-[0.25em] opacity-70"
                style={{ color: x.c }}
              >
                {x.heart && (
                  <svg
                    viewBox="0 0 24 24"
                    width="12"
                    height="12"
                    className="ab-beat"
                    fill={x.c}
                  >
                    <path d="M12 21s-7-4.6-9.5-9C.9 8.6 3 5 6.5 5c2 0 3.5 1.2 5.5 3 2-1.8 3.5-3 5.5-3C21 5 23 8.6 21.5 12 19 16.4 12 21 12 21z" />
                  </svg>
                )}
                {x.k}
              </div>
              <div
                className="mt-1.5 flex items-baseline gap-1.5"
                style={{ color: x.c, textShadow: `0 0 14px ${x.c}88` }}
              >
                <span className="text-[34px] font-bold">{x.v}</span>
                <span className="text-[11px] opacity-70">{x.u}</span>
              </div>
            </div>
          ))}
        </div>
      </Par>

      {/* DNA helix */}
      <Par x={-14} y={-6}>
        <div className="absolute right-[6%] top-[8%] bottom-[8%] w-[80px] hidden md:flex flex-col justify-between opacity-65">
          {Array.from({ length: 24 }).map((_, i) => {
            const d = `${-i * 0.2}s`;
            return (
              <div key={i} className="relative h-3">
                <span
                  className="ab-rung absolute left-1/2 top-1/2 w-20 h-px -ml-10 bg-gradient-to-r from-cyan-300/60 via-white/10 to-emerald-300/60"
                  style={{ animationDelay: d }}
                />
                <span
                  className="ab-da absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px] w-[6px] h-[6px] rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee]"
                  style={{ animationDelay: d }}
                />
                <span
                  className="ab-db absolute left-1/2 top-1/2 -ml-[3px] -mt-[3px] w-[6px] h-[6px] rounded-full bg-emerald-300 shadow-[0_0_8px_#34d399]"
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

// glowing debris riding the disk
const SPARKS = (() => {
  const r = rng(3);
  return Array.from({ length: 30 }, () => {
    const a = r() * Math.PI * 2;
    const rad = 21 + r() * 18;
    return {
      l: 50 + Math.cos(a) * rad,
      t: 50 + Math.sin(a) * rad,
      s: 2 + r() * 3,
      o: 0.5 + r() * 0.5,
    };
  });
})();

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
      >
        {SPARKS.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-amber-100"
            style={{
              left: `${s.l}%`,
              top: `${s.t}%`,
              width: s.s,
              height: s.s,
              opacity: s.o,
              boxShadow: "0 0 6px 1px rgba(253,230,138,.8)",
            }}
          />
        ))}
      </div>
      {/* doppler shading: the receding side runs dimmer */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            "linear-gradient(90deg, rgba(2,0,10,.62), rgba(2,0,10,0) 58%)",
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

      {/* nebula + dust band */}
      <div
        className="ab-neb absolute -left-[10%] top-[8%] w-[60%] h-[60%] rounded-full blur-3xl opacity-60"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,.35), transparent 65%)",
        }}
      />
      <div
        className="ab-neb absolute left-[20%] bottom-[-10%] w-[50%] h-[50%] rounded-full blur-3xl opacity-40 [animation-delay:-14s]"
        style={{
          background:
            "radial-gradient(circle, rgba(236,72,153,.28), transparent 65%)",
        }}
      />
      <div
        className="absolute -inset-x-[10%] top-[38%] h-[22%] blur-2xl opacity-30 -rotate-[24deg]"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(196,181,253,.35) 40%, rgba(253,186,116,.25) 60%, transparent)",
        }}
      />

      {/* three star depths */}
      <Par x={-2} y={-1}>
        <div
          className="ab-twinkle absolute top-0 left-0 w-px h-px [animation-duration:8s]"
          style={{ boxShadow: STARS_FAR }}
        />
      </Par>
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
      <Par x={-9} y={-4}>
        <div
          className="ab-twinkle absolute top-0 left-0 w-[2px] h-[2px] [animation-duration:5s]"
          style={{ boxShadow: STARS_WARM }}
        />
      </Par>

      <Par x={-16} y={-8}>
        <div className="absolute right-[-12%] lg:right-[4%] top-1/2 -translate-y-1/2 w-[min(78vh,640px)] aspect-square [perspective:900px]">
          <div
            className="absolute -inset-[30%] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(251,146,60,.30), rgba(139,92,246,.18) 45%, transparent 70%)",
            }}
          />
          {/* relativistic jets */}
          <div
            className="ab-jet absolute left-1/2 -translate-x-1/2 bottom-1/2 w-[3%] h-[85%] blur-md"
            style={{
              background:
                "linear-gradient(to top, rgba(196,181,253,.75), rgba(139,92,246,.25) 40%, transparent)",
            }}
          />
          <div
            className="ab-jet absolute left-1/2 -translate-x-1/2 top-1/2 w-[3%] h-[85%] blur-md"
            style={{
              background:
                "linear-gradient(to bottom, rgba(196,181,253,.75), rgba(139,92,246,.25) 40%, transparent)",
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
                "0 0 0 2px rgba(255,214,150,.85), 0 0 26px 6px rgba(251,146,60,.55), 0 0 60px 10px rgba(0,0,0,.9)",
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
            boxShadow: `0 0 0 1.5px rgba(255,220,170,.85), 0 0 12px 3px ${RING[theme]}aa, 0 0 22px 6px rgba(0,0,0,.9)`,
          }}
        />
        {disk(true)}
      </div>
    </div>
  );
}

/* ───────────────── Atmosphere: falling stars, bats, fireflies, cells ───────────────── */

const SHOOT = [
  { t: "6%", l: "82%", d: 6, dl: 0.5 },
  { t: "14%", l: "50%", d: 8, dl: 3 },
  { t: "3%", l: "64%", d: 9, dl: 5.5 },
  { t: "20%", l: "94%", d: 7, dl: 2 },
  { t: "11%", l: "30%", d: 10, dl: 7.5 },
];
const FLIES = (() => {
  const r = rng(7);
  return Array.from({ length: 20 }, () => ({
    l: `${(30 + r() * 68).toFixed(1)}%`,
    b: `${(6 + r() * 34).toFixed(1)}%`,
    s: 3 + ((r() * 3) | 0),
    d: 8 + r() * 8,
    dl: -r() * 12,
    f: 2 + r() * 3,
  }));
})();
const CELLS = (() => {
  const r = rng(13);
  return Array.from({ length: 18 }, () => ({
    l: `${(r() * 96).toFixed(1)}%`,
    s: 8 + ((r() * 10) | 0),
    d: 14 + r() * 14,
    dl: -r() * 24,
    o: 0.35 + r() * 0.4,
    round: r() > 0.7,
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
            {c.round ? (
              <circle cx="5" cy="5" r="4" />
            ) : (
              <path d="M4 0h2v4h4v2H6v4H4V6H0V4h4z" />
            )}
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
              boxShadow: "0 0 10px 2px rgba(255,255,255,.85)",
              "--d": `${s.d}s`,
              "--dl": `${s.dl}s`,
            } as CSSProperties
          }
        />
      ))}
      {theme === "castle" && (
        <>
          {BATS.map((b, i) => (
            <div
              key={i}
              className="ab-bat absolute"
              style={
                {
                  top: b.t,
                  left: "105%",
                  "--d": `${b.d}s`,
                  "--dl": `${b.dl}s`,
                } as CSSProperties
              }
            >
              <svg
                viewBox="0 0 20 10"
                width={b.s}
                height={b.s / 2}
                className="ab-flap"
                fill="#2b1260"
                stroke="#a78bfa"
                strokeOpacity=".55"
                strokeWidth=".6"
              >
                <path d="M0 6 Q5 0 10 5 Q15 0 20 6 Q15 4 10 9 Q5 4 0 6Z" />
              </svg>
            </div>
          ))}
          {FLIES.map((f, i) => (
            <span
              key={i}
              className="absolute rounded-full"
              style={{
                left: f.l,
                bottom: f.b,
                width: f.s,
                height: f.s,
                background: "#fde68a",
                boxShadow: "0 0 10px 3px rgba(253,230,138,.8)",
                animation: `ab-fly ${f.d}s ease-in-out ${f.dl}s infinite, ab-fb ${f.f}s ease-in-out ${f.dl}s infinite`,
              }}
            />
          ))}
        </>
      )}
    </>
  );
}

/* ─────────────────────────────── Shell ─────────────────────────────── */

const CSS = `
  @keyframes ab-spin  { to { transform: rotate(360deg); } }
  @keyframes ab-pulse { 0%,100%{opacity:.75} 50%{opacity:1} }
  @keyframes ab-fog   { from{transform:translateX(-6%)} to{transform:translateX(6%)} }
  @keyframes ab-wink  { 0%,100%{opacity:.95} 50%{opacity:.15} }
  @keyframes ab-trace { to { transform: translateX(calc(var(--p) * -1)); } }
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
  @keyframes ab-bhp { 0%{transform:scale(1)} 40%{transform:scale(1.8)} 100%{transform:scale(1)} }

  /* new */
  @keyframes ab-aurora { from{transform:translateX(-4%) skewY(-6deg) scaleY(.9)} to{transform:translateX(4%) skewY(-3deg) scaleY(1.15)} }
  @keyframes ab-cloud  { from{transform:translateX(-30vw)} to{transform:translateX(120vw)} }
  @keyframes ab-flick  { 0%,100%{opacity:.9} 30%{opacity:.55} 60%{opacity:1} 80%{opacity:.7} }
  @keyframes ab-flag   { 0%,100%{transform:scaleX(1) skewY(0)} 50%{transform:scaleX(.7) skewY(8deg)} }
  @keyframes ab-bat    { 0%{transform:translate(0,0)} 50%{transform:translate(-70vw,-5vh)} 100%{transform:translate(-140vw,2vh)} }
  @keyframes ab-flap   { 0%,100%{transform:scaleY(1)} 50%{transform:scaleY(.35)} }
  @keyframes ab-sweep  { from{transform:translateX(-20vw)} to{transform:translateX(120vw)} }
  @keyframes ab-drift  { 0%,100%{transform:translate(0,0) rotate(0)} 50%{transform:translate(18px,-26px) rotate(12deg)} }
  @keyframes ab-beat   { 0%,100%{transform:scale(1)} 15%{transform:scale(1.4)} 30%{transform:scale(1)} }
  @keyframes ab-neb    { from{transform:translate(0,0) scale(1)} to{transform:translate(4%,-3%) scale(1.12)} }
  @keyframes ab-jet    { 0%,100%{opacity:.55;transform:translateX(-50%) scaleX(.8)} 50%{opacity:1;transform:translateX(-50%) scaleX(1.25)} }

  .ab-shoot  { animation: ab-shoot var(--d) linear var(--dl) infinite; }
  .ab-twinkle { animation: ab-twinkle 4s ease-in-out infinite; }
  .ab-rise   { animation: ab-rise 20s linear infinite; }
  .ab-ring   { position:absolute; width:280px; height:280px; border-radius:9999px; border:2px solid var(--c);
               box-shadow:0 0 26px var(--c), inset 0 0 20px var(--c); pointer-events:none; animation: ab-ring .9s ease-out forwards; }
  .ab-cstar  { position:absolute; width:120px; height:2px; pointer-events:none;
               background:linear-gradient(90deg,#fff,transparent); box-shadow:0 0 10px 2px rgba(255,255,255,.85);
               animation: ab-cstar 1s ease-out forwards; }
  .ab-bh-pulse .ab-bh-in { animation: ab-bhp .65s ease-out; }
  .ab-spin-fast { animation: ab-spin 4s linear infinite; }
  .ab-spin      { animation: ab-spin 16s linear infinite; }
  .ab-spin-slow { animation: ab-spin 60s linear infinite; }
  .ab-pulse { animation: ab-pulse 6s ease-in-out infinite; }
  .ab-fog   { animation: ab-fog 24s ease-in-out infinite alternate; }
  .ab-wink  { animation: ab-wink 4s ease-in-out infinite; }
  .ab-trace { animation: ab-trace linear infinite; }
  .ab-da    { animation: ab-da 3s ease-in-out infinite; }
  .ab-db    { animation: ab-db 3s ease-in-out infinite; }
  .ab-rung  { animation: ab-rung 1.5s ease-in-out infinite; }
  .ab-aurora { animation: ab-aurora 18s ease-in-out infinite alternate; }
  .ab-cloud  { animation: ab-cloud 80s linear infinite; }
  .ab-flick  { animation: ab-flick 1.6s ease-in-out infinite; }
  .ab-flag   { animation: ab-flag 2.2s ease-in-out infinite; }
  .ab-bat    { animation: ab-bat var(--d) linear var(--dl) infinite; }
  .ab-flap   { animation: ab-flap .35s ease-in-out infinite; transform-origin: center; }
  .ab-sweep  { animation: ab-sweep 9s linear infinite; }
  .ab-drift  { animation: ab-drift 22s ease-in-out infinite; }
  .ab-beat   { animation: ab-beat 1.2s ease-in-out infinite; transform-origin: center; }
  .ab-neb    { animation: ab-neb 28s ease-in-out infinite alternate; }
  .ab-jet    { animation: ab-jet 5s ease-in-out infinite; }
  .ab-paused, .ab-paused * { animation-play-state: paused !important; }
  @media (prefers-reduced-motion: reduce) {
    .ab-spin,.ab-spin-slow,.ab-spin-fast,.ab-pulse,.ab-fog,.ab-wink,.ab-trace,.ab-da,.ab-db,.ab-rung,
    .ab-shoot,.ab-twinkle,.ab-rise,.ab-aurora,.ab-cloud,.ab-flick,.ab-flag,.ab-bat,.ab-flap,.ab-sweep,
    .ab-drift,.ab-beat,.ab-neb,.ab-jet { animation: none; }
    .ab-shoot, .ab-rise, .ab-bat, .ab-sweep { display: none; }
  }
`;

const SCENES: Record<AboutTheme, () => ReactNode> = {
  castle: Castle,
  medical: Medical,
  blackhole: BlackHole,
};

export function AboutScene({
  theme,
  veil,
}: {
  theme: AboutTheme;
  /** 0–1 darkness of the readability veil (defaults per theme) */
  veil?: number;
}) {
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
        style={{ background: `rgba(2,0,10,${veil ?? VEIL[theme]})` }}
      />

      {/* things that fall / drift / rise (above the veil so they stay bright) */}
      <Atmos theme={theme} />

      {/* roaming black hole */}
      <MiniHole theme={theme} holeRef={bhRef} />

      <div
        className={FILL}
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,.14) 0px, rgba(0,0,0,.14) 1px, transparent 1px, transparent 3px)",
        }}
      />
      <div
        className={FILL}
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,.6) 100%)",
        }}
      />

      {/* click effects are appended here */}
      <div ref={fxRef} className={FILL} />
    </div>
  );
}
