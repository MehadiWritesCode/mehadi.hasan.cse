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

// components/shared/DesertHighwayScene.tsx
// "Midnight Highway": a neon desert road at night. A sheriff pickup cruises
// ahead of you with flashing lights and glowing taillights, while saguaro
// cacti, bushes, reflector posts and a motel sign rush past in true
// perspective. Everything sits on a pinned (sticky) viewport-sized stage, so
// the road stays in view while the tall Projects section scrolls over it.
//
// How the perspective works: every object is drawn at its "far" position next
// to the vanishing point (VX, VY) and then scaled up around that point with a
// hyperbolic keyframe curve (scale = 1 / depth). Upright things (cacti, signs)
// scale uniformly; flat road dashes also stretch vertically (scale squared) so
// they lengthen as they come closer, exactly like real road paint.
//
// Pauses off-screen, respects reduced motion. Click anywhere (not on a link or
// button) to hit the siren.

import { useEffect, useRef, type CSSProperties } from "react";
import { STARS_DIM, STARS_BRIGHT } from "./CyberCity";

/* ─── Geometry (viewBox 1600 x 900) ──────────────────────────────────────── */

const VX = 800; // vanishing point
const VY = 430; // horizon line
const H = 14; // camera height in "base units" (ground sits H below the horizon)
const DUR = 10; // seconds for one object to rush from horizon to camera

const par = (x: number, y: number): CSSProperties => ({
  transform: `translate3d(calc(var(--px, 0) * ${x}px), calc(var(--py, 0) * ${y}px), 0)`,
  transition: "transform 260ms ease-out",
  willChange: "transform",
});

const SHOOT = [
  { t: "6%", l: "72%", d: 11, dl: 2 },
  { t: "12%", l: "40%", d: 15, dl: 8 },
  { t: "4%", l: "88%", d: 13, dl: 12 },
];

/* ─── Roadside objects (drawn in base units, origin at their feet) ───────── */

type R = [number, number, number, number]; // x, y, w, h

const SAG_A: R[] = [
  [-3, -34, 6, 34],
  [-10, -17, 8, 4],
  [-10, -27, 4, 14],
  [2, -22, 8, 4],
  [6, -30, 4, 12],
];
const SAG_B: R[] = [
  [-3.5, -42, 7, 42],
  [-11, -24, 9, 4.2],
  [-11, -33, 4.2, 13],
  [2.5, -16, 7, 4],
  [6, -24, 4, 12],
];

function Saguaro({ r, alt }: { r: R[]; alt?: boolean }) {
  const fill = alt ? "url(#dh-cac2)" : "url(#dh-cac)";
  return (
    <g>
      {/* neon halo */}
      {r.map(([x, y, w, h], i) => (
        <rect
          key={`g${i}`}
          x={x - 1.3}
          y={y - 1.3}
          width={w + 2.6}
          height={h + 1.3}
          rx={(w + 2.6) / 2}
          fill="#d946ef"
          opacity="0.26"
        />
      ))}
      {/* body */}
      {r.map(([x, y, w, h], i) => (
        <rect
          key={`b${i}`}
          x={x}
          y={y}
          width={w}
          height={h}
          rx={w / 2}
          fill={fill}
        />
      ))}
      {/* rim light on the side facing the horizon glow */}
      {r.map(([x, y, w, h], i) => (
        <rect
          key={`l${i}`}
          x={x + w * 0.66}
          y={y + w * 0.4}
          width={w * 0.14}
          height={Math.max(0, h - w * 0.8)}
          fill="#fff"
          opacity="0.5"
        />
      ))}
    </g>
  );
}

function Bush() {
  return (
    <g>
      <ellipse cx="0" cy="-3" rx="7" ry="4" fill="#d946ef" opacity="0.25" />
      {[
        [-4, -2.6, 3.4],
        [0.5, -3.6, 4],
        [4.4, -2.4, 3.2],
      ].map(([x, y, r], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={r}
          fill="url(#dh-cac2)"
          stroke="#f0abfc"
          strokeOpacity="0.6"
          strokeWidth="0.35"
        />
      ))}
    </g>
  );
}

function Motel() {
  return (
    <g>
      <rect x="-1.2" y="-34" width="2.4" height="34" fill="#1a0a3a" />
      <rect
        x="0.2"
        y="-34"
        width="0.8"
        height="34"
        fill="#a78bfa"
        opacity="0.5"
      />
      <rect
        x="-12"
        y="-51"
        width="24"
        height="18"
        rx="2"
        fill="#d946ef"
        opacity="0.28"
      />
      <rect
        x="-10.5"
        y="-49"
        width="21"
        height="14"
        rx="1.5"
        fill="#12062a"
        stroke="#22d3ee"
        strokeWidth="0.7"
      />
      <text
        x="0"
        y="-41"
        textAnchor="middle"
        fontSize="6.2"
        fontWeight="800"
        letterSpacing="0.6"
        fill="#f9a8d4"
        fontFamily="ui-monospace, Menlo, Consolas, monospace"
      >
        MOTEL
      </text>
      <text
        x="0"
        y="-37"
        textAnchor="middle"
        fontSize="2.6"
        letterSpacing="0.4"
        fill="#67e8f9"
        fontFamily="ui-monospace, Menlo, Consolas, monospace"
      >
        VACANCY
      </text>
    </g>
  );
}

function Post({ c }: { c: string }) {
  return (
    <g>
      <rect
        x="-0.35"
        y="-2.6"
        width="0.7"
        height="2.6"
        fill={c}
        opacity="0.9"
      />
      <rect
        x="-0.6"
        y="-3.2"
        width="1.2"
        height="1"
        fill="#fff"
        opacity="0.95"
      />
    </g>
  );
}

type Kind = "sagA" | "sagB" | "bush" | "motel";
const OBJECTS: { k: Kind; x: number; s: number; dl: number; alt?: boolean }[] =
  [
    { k: "sagA", x: -34, s: 1.0, dl: 0 },
    { k: "sagB", x: 40, s: 1.1, dl: -0.9, alt: true },
    { k: "bush", x: -26, s: 1, dl: -1.8 },
    { k: "sagB", x: -52, s: 1.3, dl: -2.6 },
    { k: "motel", x: -31, s: 1, dl: -3.4 },
    { k: "sagA", x: 30, s: 0.9, dl: -4.2, alt: true },
    { k: "bush", x: 35, s: 1, dl: -5.0 },
    { k: "sagA", x: -44, s: 1.2, dl: -5.8 },
    { k: "sagB", x: 58, s: 1.4, dl: -6.6, alt: true },
    { k: "bush", x: -29, s: 1, dl: -7.4 },
    { k: "sagA", x: 47, s: 1.0, dl: -8.2, alt: true },
    { k: "sagB", x: -38, s: 0.9, dl: -9.0 },
  ];

const DASHES = Array.from({ length: 10 }, (_, i) => -(i * (DUR / 10)));
const POSTS = Array.from({ length: 10 }, (_, i) => -(i * (DUR / 10)) - 0.3);

/* ─── Distant mesas on the horizon ───────────────────────────────────────── */

const MESA_FAR =
  "M0 430 V404 L70 398 L120 372 H200 L236 394 L330 400 L392 380 H470 L500 398 L600 404 L690 392 H760 L790 412 L860 418 L940 402 L1010 376 H1100 L1140 396 L1230 402 L1310 384 H1390 L1424 404 L1500 398 L1560 388 L1600 396 V430Z";
const MESA_NEAR =
  "M0 430 V418 L90 412 L160 404 H230 L262 416 L380 420 L470 410 H540 L572 420 L700 424 L860 422 L1000 418 L1090 408 H1170 L1204 418 L1330 422 L1420 410 H1490 L1520 418 L1600 414 V430Z";

/* ─── Sheriff pickup (rear view), local coords 400 x 250 ─────────────────── */

function Truck() {
  return (
    <g>
      {/* ground shadow */}
      <ellipse cx="200" cy="248" rx="214" ry="11" fill="#000" opacity="0.6" />

      {/* light-bar glow (red + blue wash on cab and sky) */}
      <circle
        cx="150"
        cy="20"
        r="95"
        fill="url(#dh-redglow)"
        className="dh-red"
        style={{ mixBlendMode: "screen" }}
      />
      <circle
        cx="250"
        cy="20"
        r="95"
        fill="url(#dh-blueglow)"
        className="dh-blue"
        style={{ mixBlendMode: "screen" }}
      />

      {/* wheels */}
      <rect x="22" y="212" width="52" height="36" rx="9" fill="#07010f" />
      <rect x="326" y="212" width="52" height="36" rx="9" fill="#07010f" />
      <rect
        x="24"
        y="214"
        width="3"
        height="30"
        rx="1.5"
        fill="#a78bfa"
        opacity="0.35"
      />
      <rect
        x="373"
        y="214"
        width="3"
        height="30"
        rx="1.5"
        fill="#a78bfa"
        opacity="0.35"
      />

      {/* cab */}
      <path
        d="M58 126 L80 40 Q84 26 100 26 H300 Q316 26 320 40 L342 126Z"
        fill="url(#dh-cab)"
        stroke="#f0abfc"
        strokeOpacity="0.55"
      />
      {/* rear window with a glowing interior and two silhouettes */}
      <path d="M92 50 H308 L318 108 H82Z" fill="url(#dh-win)" />
      <ellipse cx="150" cy="88" rx="17" ry="20" fill="#2a0a40" opacity="0.85" />
      <rect
        x="128"
        y="64"
        width="44"
        height="6"
        rx="1"
        fill="#2a0a40"
        opacity="0.95"
      />
      <rect
        x="140"
        y="58"
        width="20"
        height="8"
        rx="2"
        fill="#2a0a40"
        opacity="0.95"
      />
      <rect
        x="126"
        y="104"
        width="48"
        height="6"
        fill="#2a0a40"
        opacity="0.8"
      />
      <ellipse cx="250" cy="90" rx="16" ry="19" fill="#2a0a40" opacity="0.8" />
      <rect
        x="232"
        y="104"
        width="44"
        height="6"
        fill="#2a0a40"
        opacity="0.7"
      />
      {/* high-mounted brake light */}
      <rect
        x="150"
        y="43"
        width="100"
        height="3"
        rx="1.5"
        fill="#ef4444"
        className="dh-tail"
      />

      {/* light bar */}
      <rect
        x="116"
        y="10"
        width="168"
        height="18"
        rx="4"
        fill="#170a30"
        stroke="#a78bfa"
        strokeOpacity="0.8"
      />
      <rect
        x="121"
        y="14"
        width="74"
        height="10"
        rx="2"
        fill="#ef4444"
        className="dh-red"
      />
      <rect
        x="205"
        y="14"
        width="74"
        height="10"
        rx="2"
        fill="#3b82f6"
        className="dh-blue"
      />
      <rect x="196" y="14" width="8" height="10" fill="#e9d5ff" opacity="0.7" />

      {/* bed + tailgate */}
      <path
        d="M10 130 Q10 118 22 118 H378 Q390 118 390 130 V208 H10Z"
        fill="url(#dh-body)"
        stroke="#f0abfc"
        strokeOpacity="0.45"
      />
      <rect
        x="14"
        y="118"
        width="372"
        height="5"
        fill="#c4b5fd"
        opacity="0.5"
      />
      <rect
        x="42"
        y="134"
        width="316"
        height="62"
        rx="6"
        fill="none"
        stroke="#000"
        strokeOpacity="0.4"
        strokeWidth="2"
      />
      <rect
        x="42"
        y="136"
        width="316"
        height="62"
        rx="6"
        fill="none"
        stroke="#e9d5ff"
        strokeOpacity="0.18"
      />
      <rect x="188" y="140" width="24" height="6" rx="3" fill="#1a0a30" />
      <text
        x="200"
        y="176"
        textAnchor="middle"
        fontSize="26"
        fontWeight="800"
        letterSpacing="6"
        fill="#f5d0fe"
        fontFamily="ui-monospace, Menlo, Consolas, monospace"
      >
        SHERIFF
      </text>

      {/* taillights */}
      <ellipse
        cx="26"
        cy="152"
        rx="48"
        ry="46"
        fill="url(#dh-tailspot)"
        className="dh-pulse"
      />
      <ellipse
        cx="374"
        cy="152"
        rx="48"
        ry="46"
        fill="url(#dh-tailspot)"
        className="dh-pulse"
      />
      <rect
        x="14"
        y="124"
        width="24"
        height="58"
        rx="5"
        fill="#ef4444"
        className="dh-tail"
      />
      <rect
        x="18"
        y="130"
        width="8"
        height="46"
        rx="3"
        fill="#fecaca"
        opacity="0.85"
      />
      <rect
        x="362"
        y="124"
        width="24"
        height="58"
        rx="5"
        fill="#ef4444"
        className="dh-tail"
      />
      <rect
        x="374"
        y="130"
        width="8"
        height="46"
        rx="3"
        fill="#fecaca"
        opacity="0.85"
      />

      {/* bumper + plate */}
      <rect
        x="4"
        y="202"
        width="392"
        height="24"
        rx="6"
        fill="url(#dh-bump)"
        stroke="#f0abfc"
        strokeOpacity="0.4"
      />
      <rect x="162" y="188" width="76" height="26" rx="3" fill="#e9d5ff" />
      <text
        x="200"
        y="207"
        textAnchor="middle"
        fontSize="14"
        fontWeight="800"
        fill="#3b0764"
        fontFamily="ui-monospace, Menlo, Consolas, monospace"
      >
        SH-001
      </text>
    </g>
  );
}

/* ─── Component ──────────────────────────────────────────────────────────── */

export function DesertHighwayScene() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const section = el.parentElement;

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([en]) => el.classList.toggle("dh-paused", !en.isIntersecting),
            { rootMargin: "120px" },
          )
        : null;
    io?.observe(el);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => io?.disconnect();
    }

    // gentle camera sway with the mouse
    let raf = 0;
    let last: PointerEvent | null = null;
    const apply = () => {
      raf = 0;
      if (!last) return;
      el.style.setProperty(
        "--px",
        ((last.clientX / window.innerWidth - 0.5) * 2).toFixed(3),
      );
      el.style.setProperty(
        "--py",
        ((last.clientY / window.innerHeight - 0.5) * 2).toFixed(3),
      );
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };

    // click: hit the siren for a moment
    let t: ReturnType<typeof setTimeout> | undefined;
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a,button,input,textarea,select"))
        return;
      el.classList.add("dh-siren");
      if (t) clearTimeout(t);
      t = setTimeout(() => el.classList.remove("dh-siren"), 1800);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    section?.addEventListener("pointerdown", onDown);
    return () => {
      io?.disconnect();
      if (raf) cancelAnimationFrame(raf);
      if (t) clearTimeout(t);
      window.removeEventListener("pointermove", onMove);
      section?.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="absolute inset-0 pointer-events-none"
    >
      {/* the stage stays pinned to the viewport while the section scrolls */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#02000a]">
        <style>{CSS}</style>

        {/* sky */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMax slice"
        >
          <defs>
            <linearGradient id="dh-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#01000a" />
              <stop offset="0.45" stopColor="#0b0326" />
              <stop offset="0.72" stopColor="#3a0f6b" />
              <stop offset="0.89" stopColor="#8a2090" />
              <stop offset="1" stopColor="#d6479c" />
            </linearGradient>
          </defs>
          <rect
            x="-200"
            y="-400"
            width="2000"
            height={VY + 400 + 60}
            fill="url(#dh-sky)"
          />
        </svg>

        {/* nebula tint */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 18% 14%, rgba(88,28,135,0.34), transparent 46%), radial-gradient(ellipse at 84% 10%, rgba(30,64,175,0.26), transparent 44%)",
          }}
        />

        {/* stars (stay above the horizon: the ground is drawn over the rest) */}
        <div className="absolute inset-x-0 top-0 h-[62%] overflow-hidden">
          <div className="absolute -inset-x-4 inset-y-0" style={par(-4, -2)}>
            <div
              className="dh-twinkle absolute top-0 left-0 w-px h-px"
              style={{ boxShadow: STARS_DIM }}
            />
            <div
              className="absolute top-0 left-0 w-[2px] h-[2px] pix-blink"
              style={{ boxShadow: STARS_BRIGHT }}
            />
          </div>
        </div>

        {SHOOT.map((s, i) => (
          <div
            key={i}
            className="dh-shoot absolute w-[110px] h-[2px]"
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

        {/* the road scene */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMax slice"
          style={{
            transform:
              "translate3d(calc(var(--px, 0) * -8px), 0, 0) scale(1.02)",
            transition: "transform 260ms ease-out",
            willChange: "transform",
          }}
        >
          <defs>
            <radialGradient id="dh-glowC" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#67e8f9" stopOpacity="0.75" />
              <stop offset="0.5" stopColor="#38bdf8" stopOpacity="0.28" />
              <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="dh-glowM" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0" stopColor="#f472b6" stopOpacity="0.7" />
              <stop offset="1" stopColor="#d946ef" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="dh-mesaF" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5b2a96" />
              <stop offset="1" stopColor="#2a1060" />
            </linearGradient>
            <linearGradient id="dh-mesaN" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2c1260" />
              <stop offset="1" stopColor="#12062e" />
            </linearGradient>
            <linearGradient id="dh-ground" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#2a0f55" />
              <stop offset="0.25" stopColor="#12062e" />
              <stop offset="1" stopColor="#040010" />
            </linearGradient>
            <linearGradient id="dh-asphalt" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#4a1f86" />
              <stop offset="0.25" stopColor="#24104c" />
              <stop offset="1" stopColor="#08011a" />
            </linearGradient>
            <linearGradient id="dh-sheen" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f472b6" stopOpacity="0.5" />
              <stop offset="0.5" stopColor="#8b5cf6" stopOpacity="0.12" />
              <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="dh-cac" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#22d3ee" />
              <stop offset="0.55" stopColor="#8b5cf6" />
              <stop offset="1" stopColor="#f472b6" />
            </linearGradient>
            <linearGradient id="dh-cac2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#a78bfa" />
              <stop offset="0.5" stopColor="#f472b6" />
              <stop offset="1" stopColor="#fb923c" />
            </linearGradient>

            {/* truck paint */}
            <linearGradient id="dh-cab" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7c3aed" />
              <stop offset="1" stopColor="#2a1060" />
            </linearGradient>
            <linearGradient id="dh-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6d28d9" />
              <stop offset="0.6" stopColor="#3b1590" />
              <stop offset="1" stopColor="#1e0b4a" />
            </linearGradient>
            <linearGradient id="dh-bump" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#a78bfa" />
              <stop offset="1" stopColor="#3b1a78" />
            </linearGradient>
            <radialGradient id="dh-win" cx="0.5" cy="0.65" r="0.75">
              <stop offset="0" stopColor="#fdba74" />
              <stop offset="0.45" stopColor="#f472b6" stopOpacity="0.9" />
              <stop offset="1" stopColor="#4c1d95" />
            </radialGradient>
            <radialGradient id="dh-redglow">
              <stop offset="0" stopColor="#ef4444" stopOpacity="0.7" />
              <stop offset="1" stopColor="#ef4444" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="dh-blueglow">
              <stop offset="0" stopColor="#3b82f6" stopOpacity="0.75" />
              <stop offset="1" stopColor="#3b82f6" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="dh-tailspot">
              <stop offset="0" stopColor="#ff3b3b" stopOpacity="0.8" />
              <stop offset="1" stopColor="#ff3b3b" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="dh-tailglow">
              <stop offset="0" stopColor="#ff2d4d" stopOpacity="0.6" />
              <stop offset="1" stopColor="#ff2d4d" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* horizon glow: cyan core, magenta heart */}
          <ellipse
            cx={VX}
            cy={VY}
            rx="950"
            ry="150"
            fill="url(#dh-glowC)"
            className="dh-breathe"
          />
          <ellipse
            cx={VX}
            cy={VY}
            rx="560"
            ry="85"
            fill="url(#dh-glowM)"
            className="dh-breathe"
          />

          {/* mesas */}
          <path d={MESA_FAR} fill="url(#dh-mesaF)" opacity="0.9" />
          <path
            d={MESA_FAR}
            fill="none"
            stroke="#67e8f9"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <path d={MESA_NEAR} fill="url(#dh-mesaN)" />
          <path
            d={MESA_NEAR}
            fill="none"
            stroke="#f0abfc"
            strokeOpacity="0.3"
            strokeWidth="1.2"
          />

          {/* desert floor */}
          <rect
            x="-200"
            y={VY}
            width="2000"
            height="600"
            fill="url(#dh-ground)"
          />

          {/* road: asphalt, neon edges, sheen */}
          <polygon
            points={`${VX - 1},${VY} ${VX + 1},${VY} 1500,900 100,900`}
            fill="url(#dh-asphalt)"
          />
          <polygon
            points={`${VX - 1},${VY} ${VX + 1},${VY} 1500,900 100,900`}
            fill="url(#dh-sheen)"
          />
          {/* left edge (cyan) */}
          <polygon
            points={`${VX},${VY} 78,900 122,900`}
            fill="#22d3ee"
            opacity="0.12"
          />
          <polygon
            points={`${VX},${VY} 88,900 112,900`}
            fill="#22d3ee"
            opacity="0.24"
          />
          <polygon points={`${VX},${VY} 94,900 106,900`} fill="#a5f3fc" />
          {/* right edge (magenta) */}
          <polygon
            points={`${VX},${VY} 1478,900 1522,900`}
            fill="#e879f9"
            opacity="0.12"
          />
          <polygon
            points={`${VX},${VY} 1488,900 1512,900`}
            fill="#e879f9"
            opacity="0.24"
          />
          <polygon points={`${VX},${VY} 1494,900 1506,900`} fill="#f5d0fe" />

          {/* horizon line */}
          <rect
            x="-200"
            y={VY - 5}
            width="2000"
            height="10"
            fill="#67e8f9"
            opacity="0.14"
          />
          <rect
            x="-200"
            y={VY - 2}
            width="2000"
            height="4"
            fill="#67e8f9"
            opacity="0.32"
          />
          <rect
            x="-200"
            y={VY - 0.75}
            width="2000"
            height="1.5"
            fill="#cffafe"
            opacity="0.95"
          />

          {/* static centre line, shown only when motion is reduced */}
          <line
            className="dh-static"
            x1={VX}
            y1={VY}
            x2={VX}
            y2="900"
            stroke="#e9d5ff"
            strokeOpacity="0.6"
            strokeWidth="3"
            strokeDasharray="14 30"
          />

          {/* centre dashes: scale about the vanishing point, stretch in depth */}
          {DASHES.map((dl, i) => (
            <g
              key={`d${i}`}
              className="dh-pass"
              style={{ animationDelay: `${dl}s` }}
            >
              <rect
                className="dh-stretch"
                x={VX - 0.5}
                y={VY + H}
                width="1"
                height="0.12"
                fill="#e9d5ff"
                style={{ animationDelay: `${dl}s` }}
              />
            </g>
          ))}

          {/* reflector posts along both edges */}
          {POSTS.map((dl, i) => (
            <g
              key={`pl${i}`}
              className="dh-pass"
              style={{ animationDelay: `${dl}s` }}
            >
              <g transform={`translate(${VX - 23} ${VY + H})`}>
                <Post c="#67e8f9" />
              </g>
            </g>
          ))}
          {POSTS.map((dl, i) => (
            <g
              key={`pr${i}`}
              className="dh-pass"
              style={{ animationDelay: `${dl - DUR / 20}s` }}
            >
              <g transform={`translate(${VX + 23} ${VY + H})`}>
                <Post c="#f0abfc" />
              </g>
            </g>
          ))}

          {/* cacti, bushes and the motel sign rushing past */}
          {OBJECTS.map((o, i) => (
            <g
              key={`o${i}`}
              className="dh-pass dh-obj"
              style={{ animationDelay: `${o.dl}s` }}
            >
              <g transform={`translate(${VX + o.x} ${VY + H}) scale(${o.s})`}>
                {o.k === "sagA" && <Saguaro r={SAG_A} alt={o.alt} />}
                {o.k === "sagB" && <Saguaro r={SAG_B} alt={o.alt} />}
                {o.k === "bush" && <Bush />}
                {o.k === "motel" && <Motel />}
              </g>
            </g>
          ))}

          {/* taillight spill on the asphalt */}
          <ellipse
            cx="1080"
            cy="814"
            rx="330"
            ry="46"
            fill="url(#dh-tailglow)"
            className="dh-pulse"
          />

          {/* the sheriff truck, with a faint wet-road reflection */}
          <g transform="translate(880 558)" id="dh-truck">
            <g className="dh-bob">
              <Truck />
            </g>
          </g>
          <use
            href="#dh-truck"
            transform="translate(0 1612) scale(1 -1)"
            opacity="0.18"
          />
        </svg>

        {/* readability veil (left-weighted, the cards sit on top) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(2,0,10,0.46) 0%, rgba(2,0,10,0.26) 55%, rgba(2,0,10,0.16) 100%)",
          }}
        />

        {/* scanlines + vignette, same as the Hero */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(0,0,0,0.14) 0px, rgba(0,0,0,0.14) 1px, transparent 1px, transparent 3px)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.6) 100%)",
          }}
        />
      </div>
    </div>
  );
}

/* ─── Keyframes ──────────────────────────────────────────────────────────── */

const CSS = `
  /* scale = 1 / depth, so depth falls linearly with time (hyperbolic curve) */
  @keyframes dh-approach {
    0%   { transform: scale(1);    opacity: 0; }
    4%   { opacity: 1; }
    20%  { transform: scale(1.24); }
    40%  { transform: scale(1.6); }
    60%  { transform: scale(2.4); }
    80%  { transform: scale(4.5); }
    90%  { transform: scale(7.9); }
    95%  { transform: scale(14); }
    100% { transform: scale(36);   opacity: 1; }
  }
  /* road paint lengthens toward the camera: total height ~ scale squared */
  @keyframes dh-stretch {
    0%   { transform: scaleY(1); }
    20%  { transform: scaleY(1.24); }
    40%  { transform: scaleY(1.6); }
    60%  { transform: scaleY(2.4); }
    80%  { transform: scaleY(4.5); }
    90%  { transform: scaleY(7.9); }
    95%  { transform: scaleY(14); }
    100% { transform: scaleY(36); }
  }
  /* same curve, but objects fade out before they balloon over the page */
  @keyframes dh-approach-fade {
    0%   { transform: scale(1);    opacity: 0; }
    4%   { opacity: 1; }
    20%  { transform: scale(1.24); }
    40%  { transform: scale(1.6); }
    60%  { transform: scale(2.4); }
    80%  { transform: scale(4.5); }
    88%  { transform: scale(6.5);  opacity: 1; }
    95%  { transform: scale(14);   opacity: 0.25; }
    100% { transform: scale(36);   opacity: 0; }
  }
  @keyframes dh-flashA { 0%,49.9%{opacity:1} 50%,100%{opacity:.14} }
  @keyframes dh-flashB { 0%,49.9%{opacity:.14} 50%,100%{opacity:1} }
  @keyframes dh-pulse  { 0%,100%{opacity:.75} 50%{opacity:1} }
  @keyframes dh-bob    { from{transform:translateY(0)} to{transform:translateY(1.8px)} }
  @keyframes dh-breathe{ 0%,100%{opacity:.8} 50%{opacity:1} }
  @keyframes dh-twinkle{ 0%,100%{opacity:.5} 50%{opacity:1} }
  @keyframes dh-shoot {
    0%   { opacity:0; transform:translate(0,0) rotate(-28deg); }
    1.5% { opacity:1; }
    12%  { opacity:0; transform:translate(-460px,244px) rotate(-28deg); }
    100% { opacity:0; transform:translate(-460px,244px) rotate(-28deg); }
  }

  .dh-pass {
    transform-box: view-box;
    transform-origin: ${VX}px ${VY}px;
    animation: dh-approach ${DUR}s linear infinite;
    will-change: transform;
  }
  .dh-obj { animation-name: dh-approach-fade; }
  .dh-stretch {
    transform-box: fill-box;
    transform-origin: 50% 50%;
    animation: dh-stretch ${DUR}s linear infinite;
  }
  .dh-red   { animation: dh-flashA .5s steps(1) infinite; }
  .dh-blue  { animation: dh-flashB .5s steps(1) infinite; }
  .dh-siren .dh-red  { animation-duration: .16s; }
  .dh-siren .dh-blue { animation-duration: .16s; }
  .dh-tail  { animation: dh-pulse 1.6s ease-in-out infinite; }
  .dh-pulse { animation: dh-pulse 2.2s ease-in-out infinite; }
  .dh-bob   { animation: dh-bob .45s ease-in-out infinite alternate; }
  .dh-breathe { animation: dh-breathe 8s ease-in-out infinite; }
  .dh-twinkle { animation: dh-twinkle 4s ease-in-out infinite; }
  .dh-shoot { animation: dh-shoot var(--d) linear var(--dl) infinite; }
  .dh-static { display: none; }
  .dh-paused, .dh-paused * { animation-play-state: paused !important; }

  @media (prefers-reduced-motion: reduce) {
    .dh-pass, .dh-stretch, .dh-red, .dh-blue, .dh-tail, .dh-pulse,
    .dh-bob, .dh-breathe, .dh-twinkle, .dh-shoot { animation: none; }
    .dh-pass, .dh-shoot { display: none; }
    .dh-red, .dh-blue { opacity: 1; }
    .dh-static { display: inline; }
  }
`;
