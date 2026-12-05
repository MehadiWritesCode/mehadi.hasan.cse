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

// components/shared/SidebarScene.tsx
// "Orbital descent": the sidebar is a vertical window from deep space down to a
// night-side planet. Scrolling the page lowers a glowing capsule along the right
// edge (its trail is the scroll-progress bar), and the planet's atmosphere
// brightens as you approach Contact.
//
//   deep-space gradient -> nebula wisps -> 3 star depths -> shooting stars
//   -> tilted orbit rings + satellite -> planet (city lights, limb glow, aurora)
//   -> altimeter ticks (left edge) -> descent trail + capsule (right edge)
//
// Always dark (it does not depend on the `dark:` variant), pure CSS, no JS.
// `wide` = full-width (mobile menu). Otherwise it is sized for the 240px rail.

import type { CSSProperties } from "react";
import { rng } from "./CyberCity";

// Stars as box-shadows. x is a fraction of --sw (rail width) so the same sets
// work in the 240px rail and in the full-width mobile menu.
const stars = (n: number, seed: number, colors: string[], maxVh = 100) => {
  const r = rng(seed);
  return Array.from(
    { length: n },
    () =>
      `calc(var(--sw) * ${r().toFixed(3)}) ${(r() * maxVh).toFixed(1)}vh 0 ${
        colors[(r() * colors.length) | 0]
      }`,
  ).join(",");
};
const S_DIM = stars(80, 11, [
  "rgba(255,255,255,.55)",
  "rgba(196,181,253,.6)",
  "rgba(165,243,252,.55)",
]);
const S_MID = stars(28, 23, ["#ffffff", "#f9a8d4", "#a5f3fc"], 90);
const S_BRIGHT = stars(9, 37, ["#ffffff", "#ffe232", "#67e8f9"], 82);

// irregular clusters of city lights on the planet's night side
const CITY_MASK = [
  "radial-gradient(ellipse 24% 6% at 22% 4%, #000, transparent)",
  "radial-gradient(ellipse 18% 5% at 58% 2.5%, #000, transparent)",
  "radial-gradient(ellipse 22% 7% at 84% 6%, #000, transparent)",
  "radial-gradient(ellipse 12% 4% at 40% 9%, #000, transparent)",
].join(",");

const SHOOT = [
  { t: "9%", l: "88%", d: 11, dl: 2 },
  { t: "31%", l: "96%", d: 15, dl: 8 },
  { t: "52%", l: "90%", d: 13, dl: 13 },
];

const CSS = `
  @keyframes sb-neb    { from{transform:translate(0,0) scale(1)} to{transform:translate(6%,-4%) scale(1.12)} }
  @keyframes sb-tw     { 0%,100%{opacity:.5} 50%{opacity:1} }
  @keyframes sb-orbit  { to{transform:rotate(360deg)} }
  @keyframes sb-aurora { from{transform:translateX(-8%) scaleY(.85)} to{transform:translateX(8%) scaleY(1.2)} }
  @keyframes sb-city   { 0%,100%{opacity:.7} 50%{opacity:1} }
  @keyframes sb-ping   { 0%{transform:scale(.6);opacity:.8} 100%{transform:scale(3.2);opacity:0} }
  @keyframes sb-shoot  {
    0%   { opacity:0; transform:translate(0,0) rotate(-30deg); }
    3%   { opacity:1; }
    14%  { opacity:0; transform:translate(-170px,98px) rotate(-30deg); }
    100% { opacity:0; transform:translate(-170px,98px) rotate(-30deg); }
  }
  .sb-neb    { animation: sb-neb 26s ease-in-out infinite alternate; }
  .sb-tw     { animation: sb-tw 4s ease-in-out infinite; }
  .sb-tw-s   { animation: sb-tw 7s ease-in-out infinite; }
  .sb-orbit  { animation: sb-orbit 38s linear infinite; }
  .sb-orbit2 { animation: sb-orbit 64s linear infinite reverse; }
  .sb-aurora { animation: sb-aurora 14s ease-in-out infinite alternate; }
  .sb-city   { animation: sb-city 5s ease-in-out infinite; }
  .sb-ping   { animation: sb-ping 2.4s ease-out infinite; }
  .sb-shoot  { animation: sb-shoot var(--d) linear var(--dl) infinite; }
  @media (prefers-reduced-motion: reduce) {
    .sb-neb,.sb-tw,.sb-tw-s,.sb-orbit,.sb-orbit2,.sb-aurora,.sb-city,.sb-ping,.sb-shoot { animation: none; }
    .sb-shoot { display: none; }
  }
`;

export function SidebarScene({
  progress,
  wide = false,
}: {
  /** 0..1 page scroll progress */
  progress: number;
  wide?: boolean;
}) {
  const p = Math.min(1, Math.max(0, progress));
  const headY = Math.min(98.8, Math.max(1.2, p * 100));
  const root = {
    "--sw": wide ? "100vw" : "240px",
    "--sp": p,
  } as CSSProperties;

  return (
    <div
      aria-hidden
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={root}
    >
      <style>{CSS}</style>

      {/* deep space -> planet-lit horizon */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, #02000a 0%, #080326 30%, #160a45 58%, #32105e 80%, #5b1a78 100%)",
        }}
      />

      {/* nebula wisps */}
      <div
        className="sb-neb absolute -left-1/4 top-[6%] w-[110%] h-[28%] rounded-full blur-3xl opacity-70"
        style={{
          background:
            "radial-gradient(ellipse, rgba(124,58,237,.45), transparent 65%)",
        }}
      />
      <div
        className="sb-neb absolute -right-1/3 top-[34%] w-[120%] h-[26%] rounded-full blur-3xl opacity-50 [animation-delay:-11s]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(217,70,239,.35), transparent 65%)",
        }}
      />
      <div
        className="sb-neb absolute -left-1/3 top-[56%] w-[120%] h-[22%] rounded-full blur-3xl opacity-40 [animation-delay:-5s]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(34,211,238,.28), transparent 65%)",
        }}
      />

      {/* stars: three depths */}
      <div
        className="sb-tw-s absolute top-0 left-0 w-px h-px"
        style={{ boxShadow: S_DIM }}
      />
      <div
        className="sb-tw absolute top-0 left-0 w-px h-px"
        style={{ boxShadow: S_MID }}
      />
      <div
        className="sb-tw absolute top-0 left-0 w-[2px] h-[2px] [animation-duration:3s]"
        style={{ boxShadow: S_BRIGHT }}
      />

      {SHOOT.map((s, i) => (
        <div
          key={i}
          className="sb-shoot absolute w-[70px] h-[2px]"
          style={
            {
              top: s.t,
              left: s.l,
              opacity: 0,
              background: "linear-gradient(90deg, #fff, transparent)",
              boxShadow: "0 0 8px 2px rgba(255,255,255,.8)",
              "--d": `${s.d}s`,
              "--dl": `${s.dl}s`,
            } as CSSProperties
          }
        />
      ))}

      {/* orbit rings + a satellite (the one moving focal detail) */}
      <div className="absolute left-1/2 top-[40%] w-[170%] aspect-square -translate-x-1/2 -translate-y-1/2 [perspective:700px]">
        <div className="absolute inset-0 [transform:rotateX(74deg)_rotateZ(-18deg)]">
          <div className="absolute inset-0 rounded-full border border-dashed border-violet-300/20" />
          <div className="sb-orbit absolute inset-0">
            <div
              className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 flex items-center gap-[1px]"
              style={{ filter: "drop-shadow(0 0 4px #22d3ee)" }}
            >
              <span className="w-[7px] h-[2px] bg-violet-300" />
              <span className="w-[4px] h-[4px] bg-cyan-200" />
              <span className="w-[7px] h-[2px] bg-violet-300" />
            </div>
          </div>
          <div className="absolute inset-[14%] rounded-full border border-dotted border-fuchsia-300/15" />
          <div className="sb-orbit2 absolute inset-[14%]">
            <span
              className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-[3px] h-[3px] bg-fuchsia-200"
              style={{ boxShadow: "0 0 6px 2px rgba(240,171,252,.8)" }}
            />
          </div>
        </div>
      </div>

      {/* atmosphere haze rising from the planet */}
      <div
        className="absolute inset-x-0 bottom-0 h-[34%]"
        style={{
          background:
            "linear-gradient(to top, rgba(34,211,238,.20), rgba(217,70,239,.10) 55%, transparent)",
        }}
      />
      {/* aurora ribbon above the limb */}
      <div
        className="sb-aurora absolute -inset-x-[10%] bottom-[9%] h-[15%] blur-2xl opacity-60"
        style={{
          background:
            "linear-gradient(90deg, transparent 5%, rgba(52,211,153,.35) 30%, rgba(34,211,238,.45) 55%, rgba(217,70,239,.35) 80%, transparent 95%)",
        }}
      />

      {/* planet: rises slightly and glows brighter as you scroll */}
      <div
        className="absolute left-1/2 top-[86%] w-[220%] aspect-square"
        style={{
          transform: "translate(-50%, calc(var(--sp) * -5%))",
          opacity: 0.7 + p * 0.3,
        }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, #2a1566 0%, #120838 25%, #05010f 60%)",
            boxShadow:
              "inset 0 14px 30px -6px rgba(34,211,238,.55), inset 0 40px 80px -20px rgba(217,70,239,.35), 0 -2px 6px 1px rgba(165,243,252,.9), 0 -12px 40px 4px rgba(34,211,238,.45), 0 -40px 100px 12px rgba(217,70,239,.3)",
          }}
        />
        {/* city lights on the night side */}
        <div
          className="sb-city absolute inset-0 rounded-full overflow-hidden"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(253,230,138,.95) 0 1px, transparent 1.6px), radial-gradient(circle, rgba(103,232,249,.8) 0 1px, transparent 1.6px)",
            backgroundSize: "9px 9px, 13px 13px",
            backgroundPosition: "0 0, 4px 5px",
            WebkitMaskImage: CITY_MASK,
            maskImage: CITY_MASK,
          }}
        />
      </div>

      {/* altimeter ticks on the left edge */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[7px] opacity-60"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(196,181,253,.55) 0 1px, transparent 1px 12px)",
        }}
      />
      <div
        className="absolute left-0 top-0 bottom-0 w-[13px] opacity-70"
        style={{
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(244,114,182,.75) 0 1px, transparent 1px 60px)",
        }}
      />

      {/* descent trail (= scroll progress) + capsule */}
      <div
        className="absolute right-[4px] top-0 w-[2px]"
        style={{
          height: `${p * 100}%`,
          background:
            "linear-gradient(to bottom, #d946ef, #8b5cf6 60%, #22d3ee)",
          boxShadow:
            "0 0 10px 1px rgba(217,70,239,.75), 0 0 26px 4px rgba(139,92,246,.4)",
          transition: "height 120ms linear",
        }}
      />
      <div
        className="absolute right-0 w-[10px]"
        style={{ top: `${headY}%`, transition: "top 120ms linear" }}
      >
        <span className="sb-ping absolute right-[1px] -top-[4px] w-[8px] h-[8px] rounded-full border border-fuchsia-300/80" />
        <span
          className="absolute right-[1px] -top-[4px] w-[8px] h-[8px] rotate-45 bg-white"
          style={{
            boxShadow:
              "0 0 12px 4px rgba(217,70,239,.9), 0 0 28px 8px rgba(34,211,238,.5)",
          }}
        />
      </div>
    </div>
  );
}

export default SidebarScene;
