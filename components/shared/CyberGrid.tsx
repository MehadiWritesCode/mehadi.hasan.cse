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

// components/shared/CyberGrid.tsx
// The "no buildings" sibling of CyberCity: same neon night palette as the Hero,
// but built from a synthwave sun, a perspective grid floor, circuit traces,
// falling data streams and floating hexagons.

import type { CSSProperties } from "react";
import { rng, makeStars } from "./CyberCity";

export const GRID_STARS = makeStars(70, 11, [
  "#ffffff",
  "#c4b5fd",
  "#f9a8d4",
  "#a5f3fc",
]);
export const GRID_STARS_BRIGHT = makeStars(18, 31, [
  "#ffffff",
  "#ffe232",
  "#f46ee8",
  "#67e8f9",
]);

// ── Data streams (seeded, so server + client match) ───────────────────
const STREAM_CHARS = "01<>{}[]/#$%&*+=;:";
const STREAM_COLORS = ["#67e8f9", "#f0abfc", "#a78bfa", "#fde68a"];
const STREAMS = (() => {
  const r = rng(404);
  return Array.from({ length: 16 }, (_, i) => {
    const len = 8 + ((r() * 10) | 0);
    return {
      left: `${(i * 6.2 + r() * 3).toFixed(1)}%`,
      dur: 10 + r() * 12,
      dl: -(r() * 14),
      color: STREAM_COLORS[(r() * STREAM_COLORS.length) | 0],
      op: 0.22 + r() * 0.3,
      text: Array.from(
        { length: len },
        () => STREAM_CHARS[(r() * STREAM_CHARS.length) | 0],
      ).join("\n"),
    };
  });
})();

// ── Circuit traces (viewBox 1200 x 800) ───────────────────────────────
const TRACES: { d: string; c: string; dl: string }[] = [
  { d: "M0 120 H180 L230 170 H430", c: "#22d3ee", dl: "0s" },
  { d: "M1200 250 H990 L940 300 H770", c: "#e879f9", dl: "-3s" },
  { d: "M0 610 H140 L190 560 H340 L380 600 H470", c: "#a78bfa", dl: "-6s" },
  { d: "M1200 640 H1040 L990 690 H830 L790 650 H710", c: "#22d3ee", dl: "-9s" },
  { d: "M0 380 H90 L130 340 H210", c: "#e879f9", dl: "-12s" },
];

const HEXES: { l: string; t: string; s: number; c: string; d: number }[] = [
  { l: "6%", t: "14%", s: 54, c: "#22d3ee", d: 0 },
  { l: "88%", t: "10%", s: 40, c: "#e879f9", d: -2 },
  { l: "93%", t: "46%", s: 62, c: "#a78bfa", d: -4 },
  { l: "3%", t: "58%", s: 36, c: "#fde68a", d: -1 },
  { l: "46%", t: "6%", s: 30, c: "#67e8f9", d: -3 },
];

function Hex({ s, c }: { s: number; c: string }) {
  return (
    <svg width={s} height={s} viewBox="0 0 100 100" fill="none">
      <polygon
        points="50,3 93,27 93,73 50,97 7,73 7,27"
        stroke={c}
        strokeWidth="2.5"
        strokeOpacity="0.85"
      />
      <polygon
        points="50,26 73,38 73,62 50,74 27,62 27,38"
        stroke={c}
        strokeWidth="2"
        strokeOpacity="0.4"
      />
    </svg>
  );
}

const SUN_SLITS =
  "linear-gradient(to bottom, #000 0 52%, transparent 52% 57%, #000 57% 66%, transparent 66% 72%, #000 72% 80%, transparent 80% 87%, #000 87% 94%, transparent 94%)";

const GRID_LINES =
  "linear-gradient(rgba(217,70,239,0.75) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.55) 1px, transparent 1px)";

export function CyberGridScene() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{
        background: "linear-gradient(to bottom, #010005 0%, #05010f 100%)",
      }}
    >
      <style>{GRID_CSS}</style>

      {/* nebula tint */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 15% 10%, rgba(88,28,135,0.34), transparent 48%), radial-gradient(ellipse at 88% 18%, rgba(30,64,175,0.28), transparent 45%), radial-gradient(ellipse at 55% 55%, rgba(190,24,93,0.14), transparent 50%)",
        }}
      />

      {/* stars */}
      <div
        className="absolute top-0 left-0 w-px h-px"
        style={{ boxShadow: GRID_STARS }}
      />
      <div
        className="absolute top-0 left-0 w-[2px] h-[2px] pix-blink"
        style={{ boxShadow: GRID_STARS_BRIGHT }}
      />

      {/* falling data streams */}
      <div className="cg-streams absolute inset-0 overflow-hidden">
        {STREAMS.map((s, i) => (
          <div
            key={i}
            className="cg-stream absolute font-mono text-[10px] leading-[13px] whitespace-pre"
            style={
              {
                left: s.left,
                color: s.color,
                opacity: s.op,
                textShadow: `0 0 6px ${s.color}`,
                animationDuration: `${s.dur}s`,
                animationDelay: `${s.dl}s`,
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent, #000 70%)",
                maskImage: "linear-gradient(to bottom, transparent, #000 70%)",
              } as CSSProperties
            }
          >
            {s.text}
          </div>
        ))}
      </div>

      {/* circuit traces + travelling pulses */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 1200 800"
        preserveAspectRatio="none"
        fill="none"
      >
        {TRACES.map((t, i) => (
          <g key={i}>
            <path
              d={t.d}
              stroke={t.c}
              strokeOpacity="0.22"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={t.d}
              stroke={t.c}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="36 420"
              vectorEffect="non-scaling-stroke"
              className="cg-pulse-trace"
              style={{
                animationDelay: t.dl,
                filter: `drop-shadow(0 0 5px ${t.c})`,
              }}
            />
          </g>
        ))}
      </svg>

      {/* floating hexagons */}
      {HEXES.map((h, i) => (
        <div
          key={i}
          className="cg-hex absolute"
          style={{
            left: h.l,
            top: h.t,
            animationDelay: `${h.d}s`,
            filter: `drop-shadow(0 0 8px ${h.c})`,
          }}
        >
          <Hex s={h.s} c={h.c} />
        </div>
      ))}

      {/* synthwave sun on the horizon */}
      <div
        className="cg-sun absolute right-[7%] bottom-[26%] w-[280px] h-[280px] rounded-full"
        style={{
          background:
            "linear-gradient(to bottom, #fde047 0%, #fb7185 38%, #d946ef 70%, #6d28d9 100%)",
          WebkitMaskImage: SUN_SLITS,
          maskImage: SUN_SLITS,
          boxShadow: "0 0 90px 20px rgba(217,70,239,0.35)",
          opacity: 0.55,
        }}
      />

      {/* floor + perspective grid */}
      <div
        className="absolute inset-x-0 bottom-0 h-[28%] overflow-hidden"
        style={{
          background:
            "linear-gradient(to bottom, #0b0220 0%, #04010c 60%, #02000a 100%)",
          perspective: "340px",
          perspectiveOrigin: "50% 0%",
        }}
      >
        <div
          className="cg-grid absolute -inset-x-[70%] top-0 h-[320%]"
          style={{
            transformOrigin: "50% 0%",
            transform: "rotateX(74deg)",
            backgroundImage: GRID_LINES,
            backgroundSize: "64px 64px",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 30%)",
            maskImage: "linear-gradient(to bottom, transparent 0%, #000 30%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(236,72,153,0.4), transparent 62%)",
          }}
        />
      </div>

      {/* horizon glow line */}
      <div
        className="cy-breathe absolute inset-x-0 h-px bg-fuchsia-400/90"
        style={{
          bottom: "28%",
          boxShadow:
            "0 0 12px 2px rgba(232,121,249,0.85), 0 0 42px 8px rgba(139,92,246,0.5)",
        }}
      />

      {/* slow scan bar */}
      <div
        className="cg-scan absolute inset-x-0 top-0 h-[120px]"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(167,139,250,0.10) 50%, transparent)",
        }}
      />

      {/* keep content readable */}
      <div className="absolute inset-0 bg-[rgba(2,0,10,0.38)]" />

      {/* CRT scanlines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.14) 0px, rgba(0,0,0,0.14) 1px, transparent 1px, transparent 3px)",
        }}
      />

      {/* vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.6) 100%)",
        }}
      />
    </div>
  );
}

// ── Narrow version for the sidebar rail ───────────────────────────────
// Same ingredients as the About scene (stars, data streams, hexes, grid floor,
// horizon line, scanlines) so Hero / About / sidebar read as one world.
const RAIL_STARS = makeStars(
  34,
  3,
  ["#ffffff", "#c4b5fd", "#f9a8d4", "#a5f3fc"],
  250,
  "px",
);
const RAIL_STARS_BRIGHT = makeStars(
  10,
  8,
  ["#ffffff", "#ffe232", "#f46ee8"],
  250,
  "px",
);

export function CyberGridRail() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{
        background: "linear-gradient(to bottom, #010005 0%, #05010f 100%)",
      }}
    >
      <style>{GRID_CSS}</style>

      {/* nebula tint */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 20% 10%, rgba(88,28,135,0.38), transparent 55%), radial-gradient(ellipse at 95% 38%, rgba(30,64,175,0.26), transparent 50%)",
        }}
      />

      {/* stars */}
      <div
        className="absolute top-0 left-0 w-px h-px"
        style={{ boxShadow: RAIL_STARS }}
      />
      <div
        className="absolute top-0 left-0 w-[2px] h-[2px] pix-blink"
        style={{ boxShadow: RAIL_STARS_BRIGHT }}
      />

      {/* data streams */}
      <div className="cg-streams absolute inset-0 overflow-hidden">
        {STREAMS.slice(0, 7).map((s, i) => (
          <div
            key={i}
            className="cg-stream absolute font-mono text-[10px] leading-[13px] whitespace-pre"
            style={
              {
                left: `${6 + i * 14}%`,
                color: s.color,
                opacity: s.op * 0.8,
                textShadow: `0 0 6px ${s.color}`,
                animationDuration: `${s.dur}s`,
                animationDelay: `${s.dl}s`,
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent, #000 70%)",
                maskImage: "linear-gradient(to bottom, transparent, #000 70%)",
              } as CSSProperties
            }
          >
            {s.text}
          </div>
        ))}
      </div>

      {/* a few hexes */}
      {[
        { l: "74%", t: "9%", s: 30, c: "#22d3ee", d: 0 },
        { l: "10%", t: "47%", s: 24, c: "#e879f9", d: -3 },
      ].map((h, i) => (
        <div
          key={i}
          className="cg-hex absolute"
          style={{
            left: h.l,
            top: h.t,
            animationDelay: `${h.d}s`,
            filter: `drop-shadow(0 0 6px ${h.c})`,
          }}
        >
          <Hex s={h.s} c={h.c} />
        </div>
      ))}

      {/* circuit trace along the bottom, flowing into the grid */}
      <svg
        className="absolute inset-x-0 bottom-[30%] w-full h-[90px]"
        viewBox="0 0 240 90"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M0 70 H60 L80 50 H150 L170 30 H240"
          stroke="#22d3ee"
          strokeOpacity="0.25"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0 70 H60 L80 50 H150 L170 30 H240"
          stroke="#22d3ee"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="36 420"
          vectorEffect="non-scaling-stroke"
          className="cg-pulse-trace"
          style={{ filter: "drop-shadow(0 0 5px #22d3ee)" }}
        />
      </svg>

      {/* floor + perspective grid */}
      <div
        className="absolute inset-x-0 bottom-0 h-[28%] overflow-hidden"
        style={{
          background:
            "linear-gradient(to bottom, #0b0220 0%, #04010c 60%, #02000a 100%)",
          perspective: "260px",
          perspectiveOrigin: "50% 0%",
        }}
      >
        <div
          className="cg-grid absolute -inset-x-[70%] top-0 h-[320%]"
          style={{
            transformOrigin: "50% 0%",
            transform: "rotateX(74deg)",
            backgroundImage: GRID_LINES,
            backgroundSize: "48px 48px",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, #000 30%)",
            maskImage: "linear-gradient(to bottom, transparent 0%, #000 30%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 0%, rgba(236,72,153,0.4), transparent 62%)",
          }}
        />
      </div>

      {/* horizon glow line */}
      <div
        className="cy-breathe absolute inset-x-0 h-px bg-fuchsia-400/90"
        style={{
          bottom: "28%",
          boxShadow:
            "0 0 12px 2px rgba(232,121,249,0.85), 0 0 42px 8px rgba(139,92,246,0.5)",
        }}
      />

      {/* darken the top so the menu text stays crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(3,0,10,0.9) 0%, rgba(3,0,10,0.8) 40%, rgba(3,0,10,0.5) 68%, rgba(3,0,10,0.1) 100%)",
        }}
      />

      {/* CRT scanlines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.14) 0px, rgba(0,0,0,0.14) 1px, transparent 1px, transparent 3px)",
        }}
      />
    </div>
  );
}

// keyframes + classes (cy-breathe comes from CITY_CSS; it is redefined here so
// this scene also works on its own)
export const GRID_CSS = `
  @keyframes cy-breathe { 0%,100%{opacity:.75} 50%{opacity:1} }
  @keyframes cg-scroll  { from{background-position:0 0} to{background-position:0 64px} }
  @keyframes cg-fall    { from{top:-220px} to{top:100%} }
  @keyframes cg-dash    { from{stroke-dashoffset:0} to{stroke-dashoffset:-456} }
  @keyframes cg-float   { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-14px) rotate(10deg)} }
  @keyframes cg-sun     { 0%,100%{filter:brightness(.9)} 50%{filter:brightness(1.15)} }
  @keyframes cg-scan    { from{transform:translateY(-120px)} to{transform:translateY(1400px)} }
  .cy-breathe { animation: cy-breathe 8s ease-in-out infinite; }
  .cg-grid    { animation: cg-scroll 1.6s linear infinite; }
  .cg-stream  { animation: cg-fall 14s linear infinite; }
  .cg-pulse-trace { animation: cg-dash 7s linear infinite; }
  .cg-hex     { animation: cg-float 9s ease-in-out infinite; }
  .cg-sun     { animation: cg-sun 6s ease-in-out infinite; }
  .cg-scan    { animation: cg-scan 12s linear infinite; }
  @media (prefers-reduced-motion: reduce) {
    .cy-breathe,.cg-grid,.cg-stream,.cg-pulse-trace,.cg-hex,.cg-sun,.cg-scan { animation:none; }
    .cg-streams, .cg-scan { display:none; }
  }
`;
