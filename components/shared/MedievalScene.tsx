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

// components/shared/MedievalScene.tsx
// "The Moonlit Citadel": a huge cratered moon with rotating god-rays, layered
// moonlit clouds, a big castle (keep, 8 towers, curtain wall, glowing gate) on
// a rocky crag, pine forests, drifting mist, fireflies, and a foreground
// rampart with torches. Every solid is shaded with a lit side (facing the moon)
// and a dark side so it reads as volume, and 6 depth layers drift at different
// speeds with the cursor for real parallax depth.
// Bats cross the sky, stars fall, and one bat chases your cursor.
// Scrolls with its section, pauses off-screen, respects reduced motion.

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { STARS_DIM, STARS_BRIGHT, rng } from "./CyberCity";

const FILL = "absolute inset-0";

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

const SHOOT = [
  { t: "5%", l: "70%", d: 8, dl: 1 },
  { t: "12%", l: "42%", d: 10, dl: 4.5 },
  { t: "3%", l: "90%", d: 9, dl: 7 },
  { t: "18%", l: "24%", d: 12, dl: 9.5 },
];

const BATS = [
  { t: "16%", d: 22, dl: 0, s: 26, r: false },
  { t: "26%", d: 30, dl: -11, s: 20, r: true },
  { t: "11%", d: 36, dl: -20, s: 16, r: false },
];

/* ─── Castle data (viewBox 1600 x 800, ground ≈ y 650) ─────────────────── */

type Tower = {
  x: number;
  w: number;
  top: number;
  roof: number;
  win: number;
  flag?: boolean;
};

const BASE = 670;

const TOWERS: Tower[] = [
  { x: 610, w: 76, top: 440, roof: 92, win: 2 },
  { x: 730, w: 58, top: 480, roof: 72, win: 1 },
  { x: 830, w: 52, top: 500, roof: 64, win: 1, flag: true },
  { x: 1004, w: 96, top: 250, roof: 140, win: 4, flag: true }, // great tower
  { x: 1170, w: 66, top: 310, roof: 104, win: 3 },
  { x: 1272, w: 86, top: 390, roof: 112, win: 2, flag: true },
  { x: 1392, w: 62, top: 460, roof: 78, win: 2 },
  { x: 1480, w: 48, top: 500, roof: 60, win: 1 },
];

// keep windows (grid on the big central block)
const KEEP_WIN: [number, number][] = [];
for (let r = 0; r < 3; r++)
  for (let c = 0; c < 4; c++) KEEP_WIN.push([976 + c * 38, 420 + r * 56]);

// curtain-wall merlons
const WALL_MERLONS = Array.from({ length: 36 }, (_, i) => 680 + i * 22);
const KEEP_MERLONS = Array.from({ length: 9 }, (_, i) => 960 + i * 20);

// pine forests: deterministic, so server and client markup match
function pines(
  seed: number,
  x0: number,
  x1: number,
  y: number,
  hMin: number,
  hMax: number,
  step: number,
) {
  const r = rng(seed);
  let d = "";
  for (let x = x0; x < x1; x += step * (0.7 + r() * 0.6)) {
    const h = hMin + r() * (hMax - hMin);
    const w = h * 0.2;
    const f = (n: number) => n.toFixed(1);
    d +=
      `M${f(x - w)} ${y}L${f(x - w * 0.6)} ${f(y - h * 0.35)}L${f(x - w * 0.85)} ${f(y - h * 0.35)}` +
      `L${f(x - w * 0.4)} ${f(y - h * 0.66)}L${f(x - w * 0.6)} ${f(y - h * 0.66)}L${f(x)} ${f(y - h)}` +
      `L${f(x + w * 0.6)} ${f(y - h * 0.66)}L${f(x + w * 0.4)} ${f(y - h * 0.66)}L${f(x + w * 0.85)} ${f(y - h * 0.35)}` +
      `L${f(x + w * 0.6)} ${f(y - h * 0.35)}L${f(x + w)} ${y}Z`;
  }
  return d;
}
const PINES_FAR = pines(7, -20, 1640, 690, 50, 110, 22);
const PINES_NEAR_L = pines(21, -20, 620, 740, 90, 190, 30);
const PINES_NEAR_R = pines(33, 1380, 1640, 740, 90, 190, 30);

// foreground rampart
const MERLONS = Array.from({ length: 41 }, (_, i) => i * 40 + 6);
const TORCHES = [260, 1340];

// moon craters: x, y, radius (in a 300 x 300 moon)
const CRATERS: [number, number, number][] = [
  [96, 104, 22],
  [196, 78, 14],
  [172, 178, 30],
  [78, 214, 13],
  [226, 220, 17],
  [128, 54, 9],
  [250, 140, 10],
  [112, 160, 8],
];

// fireflies: left %, bottom %, size, duration, delay
const FLIES = Array.from({ length: 16 }, (_, i) => {
  const r = rng(90 + i);
  return {
    l: `${(r() * 100).toFixed(1)}%`,
    b: `${(10 + r() * 28).toFixed(1)}%`,
    d: 6 + r() * 7,
    dl: -r() * 10,
    s: 2 + ((r() * 2) | 0),
  };
});

function Bat({ size }: { size: number }) {
  return (
    <svg
      viewBox="0 0 24 12"
      width={size}
      height={size / 2}
      className="ms-flap block"
    >
      <path
        d="M12 5 Q9 0 0 2 Q4 4 5 8 Q8 5 12 9 Q16 5 19 8 Q20 4 24 2 Q15 0 12 5Z"
        fill="#05010f"
        stroke="#a78bfa"
        strokeOpacity="0.55"
        strokeWidth="0.6"
      />
    </svg>
  );
}

/* One tower = shaded body + stone courses + lit edge + corbel + cone roof */
function TowerShape({ t, i }: { t: Tower; i: number }) {
  const { x, w, top, roof, win, flag } = t;
  const h = BASE - top;
  const cx = x + w / 2;
  return (
    <g>
      <rect x={x} y={top} width={w} height={h} fill="url(#ms-tw)" />
      <rect x={x} y={top} width={w} height={h} fill="url(#ms-brick)" />
      {/* moon-lit right edge + dark left edge = cylinder feel */}
      <rect
        x={x + w - 4}
        y={top}
        width="4"
        height={h}
        fill="#d8ccff"
        opacity="0.28"
      />
      <rect x={x} y={top} width="5" height={h} fill="#000" opacity="0.45" />
      {/* corbel ring under the roof */}
      <rect
        x={x - 6}
        y={top - 8}
        width={w + 12}
        height="12"
        fill="url(#ms-tw)"
        stroke="#a78bfa"
        strokeOpacity="0.4"
      />
      <rect
        x={x - 6}
        y={top + 2}
        width={w + 12}
        height="3"
        fill="#000"
        opacity="0.4"
      />
      {/* cone roof, lit on the moon side */}
      <polygon
        points={`${x - 10},${top - 6} ${cx},${top - roof} ${x + w + 10},${top - 6}`}
        fill="url(#ms-roof)"
        stroke="#c4b5fd"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />
      <polygon
        points={`${cx},${top - roof} ${x + w + 10},${top - 6} ${cx + 4},${top - 6}`}
        fill="#e9d5ff"
        opacity="0.16"
      />
      {/* arrow-slit windows */}
      {Array.from({ length: win }, (_, k) => (
        <g key={k}>
          <rect
            x={cx - 5}
            y={top + 26 + k * 54}
            width="10"
            height="17"
            rx="5"
            fill="#fbbf24"
            className="ms-wink"
            style={{
              animationDelay: `${-(i * 1.3 + k * 0.9)}s`,
              animationDuration: `${2.4 + ((i + k) % 4) * 0.8}s`,
            }}
          />
          <rect
            x={cx - 5}
            y={top + 26 + k * 54}
            width="10"
            height="17"
            rx="5"
            fill="url(#ms-winglow)"
            opacity="0.5"
          />
        </g>
      ))}
      {flag && (
        <g>
          <line
            x1={cx}
            y1={top - roof}
            x2={cx}
            y2={top - roof - 34}
            stroke="#e9d5ff"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          <polygon
            points={`${cx},${top - roof - 34} ${cx + 28},${top - roof - 27} ${cx},${top - roof - 18}`}
            fill="#a855f7"
            stroke="#f0abfc"
            strokeOpacity="0.6"
            className="ms-wave"
          />
        </g>
      )}
    </g>
  );
}

export function MedievalScene() {
  const rootRef = useRef<HTMLDivElement>(null);
  const fxRef = useRef<HTMLDivElement>(null);
  const batRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    const fx = fxRef.current;
    if (!el || !fx) return;
    const section = el.parentElement;

    let visible = true;
    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([en]) => {
              visible = en.isIntersecting;
              el.classList.toggle("ms-paused", !visible);
            },
            { rootMargin: "120px" },
          )
        : null;
    io?.observe(el);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => io?.disconnect();
    }

    let mouse: { x: number; y: number } | null = null;
    let last: PointerEvent | null = null;
    let raf = 0;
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
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      mouse = null;
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };

    // click / tap: a star falls from where you clicked
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a,button,input,textarea,select"))
        return;
      const r = el.getBoundingClientRect();
      const n = document.createElement("div");
      n.className = "ms-cstar";
      n.style.cssText = `left:${e.clientX - r.left}px;top:${e.clientY - r.top}px`;
      fx.appendChild(n);
      setTimeout(() => n.remove(), 1100);
    };

    // the chasing bat
    const bat = batRef.current;
    const flip = flipRef.current;
    let bx = 0;
    let by = 0;
    let started = false;
    let raf2 = 0;
    const loop = (t: number) => {
      raf2 = requestAnimationFrame(loop);
      if (!bat || !flip || !visible || document.hidden) return;
      const r = el.getBoundingClientRect();
      let tx: number;
      let ty: number;
      if (mouse) {
        tx = mouse.x + 18 * Math.sin(t * 0.004);
        ty = mouse.y - 24 + 10 * Math.sin(t * 0.007);
      } else {
        const top = Math.max(0, -r.top) + 90;
        const bottom = Math.min(r.height, window.innerHeight - r.top) - 140;
        const mid = (top + bottom) / 2;
        const amp = Math.max(0, (bottom - top) / 2) * 0.8;
        tx = r.width * (0.5 + 0.42 * Math.sin(t * 0.00031));
        ty = mid + amp * Math.sin(t * 0.00053 + 0.8) + 14 * Math.sin(t * 0.006);
      }
      if (!started) {
        bx = tx;
        by = ty;
        started = true;
        bat.style.opacity = "1";
      }
      const dx = tx - bx;
      bx += dx * 0.06;
      by += (ty - by) * 0.06;
      if (Math.abs(dx) > 1.5)
        flip.style.transform = `scaleX(${dx > 0 ? 1 : -1})`;
      bat.style.transform = `translate3d(${(bx - 22).toFixed(1)}px, ${(by - 11).toFixed(1)}px, 0)`;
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
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="absolute inset-0 overflow-hidden pointer-events-none bg-[#02000a]"
    >
      <style>{CSS}</style>

      {/* sky */}
      <div
        className={FILL}
        style={{
          background:
            "linear-gradient(to bottom, #01000a 0%, #070727 30%, #1b0f45 58%, #3d1860 80%, #6b2a58 100%)",
        }}
      />
      {/* nebula + milky way band */}
      <div
        className={FILL}
        style={{
          background:
            "radial-gradient(ellipse at 20% 12%, rgba(88,28,135,0.35), transparent 46%), radial-gradient(ellipse at 40% 38%, rgba(30,64,175,0.22), transparent 50%), radial-gradient(ellipse at 70% 60%, rgba(190,24,93,0.16), transparent 52%)",
        }}
      />
      <div
        className="absolute -inset-x-[10%] top-[8%] h-[26%] -rotate-[14deg] blur-2xl opacity-70"
        style={{
          background:
            "linear-gradient(to bottom, transparent, rgba(196,181,253,0.16) 40%, rgba(244,114,182,0.12) 60%, transparent)",
        }}
      />

      {/* stars */}
      <Par x={-4} y={-2}>
        <div
          className="ms-twinkle absolute top-0 left-0 w-px h-px"
          style={{ boxShadow: STARS_DIM }}
        />
        <div
          className="absolute top-0 left-0 w-[2px] h-[2px] pix-blink"
          style={{ boxShadow: STARS_BRIGHT }}
        />
      </Par>

      {/* the moon: halo, god-rays, sphere with craters + terminator shading */}
      <Par x={-9} y={-5}>
        <div className="absolute right-[3%] -top-[60px] w-[clamp(170px,22vw,300px)] aspect-square">
          <div
            className="ms-moon absolute -inset-[70%] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(253,230,138,0.34), rgba(167,139,250,0.12) 45%, transparent 66%)",
            }}
          />
          <div
            className="ms-rays absolute -inset-[160%] rounded-full opacity-[0.16] mix-blend-screen"
            style={{
              background:
                "repeating-conic-gradient(from 0deg, rgba(255,244,200,0.9) 0deg 3deg, transparent 3deg 14deg)",
              WebkitMaskImage:
                "radial-gradient(circle, #000 4%, transparent 38%)",
              maskImage: "radial-gradient(circle, #000 4%, transparent 38%)",
            }}
          />
          <svg viewBox="0 0 300 300" className="absolute inset-0 w-full h-full">
            <defs>
              <radialGradient id="ms-moonbase" cx="0.36" cy="0.32" r="0.8">
                <stop offset="0" stopColor="#fffef2" />
                <stop offset="0.5" stopColor="#f4e8b6" />
                <stop offset="1" stopColor="#bfa966" />
              </radialGradient>
              <radialGradient id="ms-moonshade" cx="0.34" cy="0.3" r="0.85">
                <stop offset="0.55" stopColor="#1a0a3a" stopOpacity="0" />
                <stop offset="1" stopColor="#1a0a3a" stopOpacity="0.62" />
              </radialGradient>
              <clipPath id="ms-moonclip">
                <circle cx="150" cy="150" r="148" />
              </clipPath>
              <filter id="ms-soft">
                <feGaussianBlur stdDeviation="7" />
              </filter>
            </defs>
            <circle cx="150" cy="150" r="148" fill="url(#ms-moonbase)" />
            <g clipPath="url(#ms-moonclip)">
              {/* maria (dark seas) */}
              <g fill="#8d7a45" opacity="0.38" filter="url(#ms-soft)">
                <ellipse cx="108" cy="118" rx="52" ry="38" />
                <ellipse cx="190" cy="200" rx="46" ry="30" />
                <ellipse cx="206" cy="100" rx="28" ry="20" />
              </g>
              {/* craters: dark bowl + lit far rim */}
              {CRATERS.map(([x, y, r], i) => (
                <g key={i}>
                  <circle cx={x} cy={y} r={r} fill="#6f5d30" opacity="0.28" />
                  <circle
                    cx={x + r * 0.12}
                    cy={y + r * 0.12}
                    r={r * 0.88}
                    fill="#e9d9a0"
                    opacity="0.35"
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r={r}
                    fill="none"
                    stroke="#fff8d8"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                    strokeDasharray={`${r * 2.4} ${r * 4}`}
                    transform={`rotate(135 ${x} ${y})`}
                  />
                </g>
              ))}
              <circle cx="150" cy="150" r="148" fill="url(#ms-moonshade)" />
            </g>
            <circle
              cx="150"
              cy="150"
              r="148"
              fill="none"
              stroke="#fff7cf"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* moonlit cloud banks drifting across */}
        <div
          className="ms-cloud absolute top-[10%] left-0 w-[38vw] h-[64px] rounded-full blur-2xl"
          style={{
            background:
              "linear-gradient(to bottom, rgba(120,100,190,0.55), rgba(26,16,64,0.9))",
            animationDuration: "75s",
          }}
        />
        <div
          className="ms-cloud absolute top-[21%] left-0 w-[30vw] h-[48px] rounded-full blur-2xl"
          style={{
            background:
              "linear-gradient(to bottom, rgba(110,90,180,0.45), rgba(26,16,64,0.85))",
            animationDuration: "100s",
            animationDelay: "-42s",
          }}
        />
        <div
          className="ms-cloud absolute top-[30%] left-0 w-[44vw] h-[56px] rounded-full blur-3xl"
          style={{
            background: "rgba(40,24,90,0.7)",
            animationDuration: "130s",
            animationDelay: "-88s",
          }}
        />
      </Par>

      {/* far mountains: three ridges with moon-side rim light (atmospheric depth) */}
      <Par x={-12} y={-4}>
        <div className="absolute inset-x-0 bottom-0 h-[clamp(420px,72%,760px)]">
          <svg
            viewBox="0 0 1600 800"
            preserveAspectRatio="xMidYMax slice"
            className={FILL + " w-full h-full"}
          >
            <defs>
              <linearGradient id="ms-m1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#4a2a7a" />
                <stop offset="1" stopColor="#1a0c3a" />
              </linearGradient>
              <linearGradient id="ms-m2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#2c1658" />
                <stop offset="1" stopColor="#0f0626" />
              </linearGradient>
            </defs>
            <path
              d="M0 560 L120 470 L240 530 L380 430 L520 520 L640 470 L760 540 L900 440 L1040 530 L1180 450 L1320 520 L1460 440 L1600 520 V800H0Z"
              fill="url(#ms-m1)"
              opacity="0.8"
            />
            <path
              d="M0 560 L120 470 L240 530 L380 430 L520 520 L640 470 L760 540 L900 440 L1040 530 L1180 450 L1320 520 L1460 440 L1600 520"
              fill="none"
              stroke="#c4b5fd"
              strokeOpacity="0.28"
              strokeWidth="1.5"
            />
            <path
              d="M0 620 L160 540 L300 600 L460 510 L620 600 L760 560 L900 620 L1100 540 L1260 610 L1420 540 L1600 600 V800H0Z"
              fill="url(#ms-m2)"
            />
            <path
              d="M0 620 L160 540 L300 600 L460 510 L620 600 L760 560 L900 620 L1100 540 L1260 610 L1420 540 L1600 600"
              fill="none"
              stroke="#a78bfa"
              strokeOpacity="0.32"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </Par>

      {/* the citadel */}
      <Par x={-16} y={-5}>
        <div className="absolute inset-x-0 bottom-0 h-[clamp(480px,82%,860px)]">
          <svg
            viewBox="0 0 1600 800"
            preserveAspectRatio="xMidYMax slice"
            className={FILL + " w-full h-full"}
          >
            <defs>
              {/* left = in shadow, right = facing the moon */}
              <linearGradient id="ms-tw" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#0c0620" />
                <stop offset="0.55" stopColor="#24164a" />
                <stop offset="1" stopColor="#5a47a0" />
              </linearGradient>
              <linearGradient id="ms-roof" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#120a30" />
                <stop offset="0.6" stopColor="#3a2480" />
                <stop offset="1" stopColor="#7a58d6" />
              </linearGradient>
              <linearGradient id="ms-wall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#3a2a72" />
                <stop offset="1" stopColor="#0c0620" />
              </linearGradient>
              <linearGradient id="ms-crag" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#2a1a50" />
                <stop offset="1" stopColor="#07010f" />
              </linearGradient>
              <pattern
                id="ms-brick"
                width="26"
                height="14"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M0 0H26M0 7H26M13 0V7M0 7V14"
                  stroke="#000"
                  strokeOpacity="0.32"
                  fill="none"
                />
              </pattern>
              <radialGradient id="ms-winglow">
                <stop offset="0" stopColor="#fde68a" stopOpacity="0.9" />
                <stop offset="1" stopColor="#f59e0b" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="ms-gate">
                <stop offset="0" stopColor="#fbbf24" stopOpacity="0.85" />
                <stop offset="1" stopColor="#f97316" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* back towers sit behind the wall and keep */}
            {TOWERS.filter((t) => t.top >= 440 || t.x > 1250).map((t, i) => (
              <TowerShape key={t.x} t={t} i={i} />
            ))}

            {/* curtain wall */}
            <g>
              {WALL_MERLONS.map((x) => (
                <g key={x}>
                  <rect
                    x={x}
                    y="540"
                    width="14"
                    height="24"
                    fill="url(#ms-tw)"
                  />
                  <rect
                    x={x}
                    y="540"
                    width="14"
                    height="3"
                    fill="#d8ccff"
                    opacity="0.35"
                  />
                </g>
              ))}
              <rect
                x="680"
                y="562"
                width="790"
                height="130"
                fill="url(#ms-wall)"
              />
              <rect
                x="680"
                y="562"
                width="790"
                height="130"
                fill="url(#ms-brick)"
              />
              <rect
                x="680"
                y="562"
                width="790"
                height="4"
                fill="#d8ccff"
                opacity="0.3"
              />
            </g>

            {/* the keep: wide block + great tower */}
            <g>
              {KEEP_MERLONS.map((x) => (
                <g key={x}>
                  <rect
                    x={x}
                    y="352"
                    width="12"
                    height="22"
                    fill="url(#ms-tw)"
                  />
                  <rect
                    x={x}
                    y="352"
                    width="12"
                    height="3"
                    fill="#d8ccff"
                    opacity="0.35"
                  />
                </g>
              ))}
              <rect
                x="960"
                y="374"
                width="190"
                height="300"
                fill="url(#ms-tw)"
              />
              <rect
                x="960"
                y="374"
                width="190"
                height="300"
                fill="url(#ms-brick)"
              />
              <rect
                x="960"
                y="374"
                width="6"
                height="300"
                fill="#000"
                opacity="0.45"
              />
              <rect
                x="1144"
                y="374"
                width="6"
                height="300"
                fill="#d8ccff"
                opacity="0.25"
              />
              <rect
                x="954"
                y="366"
                width="202"
                height="10"
                fill="url(#ms-tw)"
                stroke="#a78bfa"
                strokeOpacity="0.4"
              />
              {KEEP_WIN.map(([x, y], i) => (
                <g key={i}>
                  <rect
                    x={x}
                    y={y}
                    width="12"
                    height="22"
                    rx="6"
                    fill="#fbbf24"
                    className="ms-wink"
                    style={{
                      animationDelay: `${-(i * 0.73)}s`,
                      animationDuration: `${2.2 + (i % 5) * 0.9}s`,
                    }}
                  />
                  <rect
                    x={x - 6}
                    y={y - 4}
                    width="24"
                    height="30"
                    fill="url(#ms-winglow)"
                    opacity="0.4"
                  />
                </g>
              ))}
            </g>

            {/* front towers (great tower + mid towers) */}
            {TOWERS.filter((t) => !(t.top >= 440 || t.x > 1250)).map((t, i) => (
              <TowerShape key={t.x} t={t} i={i + 3} />
            ))}

            {/* gate, glowing from inside */}
            <g>
              <circle
                cx="935"
                cy="628"
                r="70"
                fill="url(#ms-gate)"
                className="ms-glow"
              />
              <path
                d="M912 690 V630 Q935 586 958 630 V690Z"
                fill="#fbbf24"
                opacity="0.9"
                className="ms-wink"
                style={{ animationDuration: "5s" }}
              />
              <path
                d="M912 690 V630 Q935 586 958 630 V690Z"
                fill="none"
                stroke="#1a0f3a"
                strokeWidth="5"
              />
              <path
                d="M935 600 V690 M918 640 H952 M918 662 H952"
                stroke="#1a0f3a"
                strokeWidth="2.5"
              />
            </g>

            {/* rocky crag the castle stands on, lit from the moon side */}
            <path
              d="M520 800 L540 740 L590 690 L650 676 L720 690 L800 678 L900 692 L1000 676 L1120 688 L1240 674 L1350 690 L1440 676 L1500 700 L1540 760 L1560 800Z"
              fill="url(#ms-crag)"
            />
            <path
              d="M590 690 L650 676 L720 690 L800 678 L900 692 L1000 676 L1120 688 L1240 674 L1350 690 L1440 676 L1500 700"
              fill="none"
              stroke="#c4b5fd"
              strokeOpacity="0.4"
              strokeWidth="2"
            />
            {/* cracks in the rock */}
            <path
              d="M700 700 L690 740 L720 780 M1000 690 L1012 740 L990 790 M1300 690 L1290 735 L1320 785"
              stroke="#000"
              strokeOpacity="0.4"
              strokeWidth="2"
              fill="none"
            />
          </svg>
        </div>
      </Par>

      {/* mist hugging the castle base */}
      <div
        className="ms-fog absolute -inset-x-[10%] bottom-[16%] h-[20%] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 28% 60%, rgba(167,139,250,0.34), transparent 55%), radial-gradient(ellipse at 74% 55%, rgba(244,114,182,0.2), transparent 55%)",
        }}
      />

      {/* pine forests in two depths */}
      <Par x={-22} y={-4}>
        <div className="absolute inset-x-0 bottom-0 h-[clamp(300px,52%,560px)]">
          <svg
            viewBox="0 0 1600 800"
            preserveAspectRatio="xMidYMax slice"
            className={FILL + " w-full h-full"}
          >
            <path d={PINES_FAR} fill="#0b0422" />
            <path d={PINES_NEAR_L} fill="#05010f" />
            <path d={PINES_NEAR_R} fill="#05010f" />
            <rect x="-20" y="738" width="1680" height="80" fill="#05010f" />
          </svg>
        </div>
      </Par>
      <div
        className="ms-fog absolute -inset-x-[10%] bottom-[8%] h-[14%] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 40% 60%, rgba(139,92,246,0.3), transparent 55%), radial-gradient(ellipse at 85% 50%, rgba(251,146,60,0.16), transparent 55%)",
          animationDirection: "alternate-reverse",
        }}
      />

      {/* foreground ramparts: lit top faces, torches, banner */}
      <Par x={-30} y={-3}>
        <div className="absolute inset-x-0 bottom-0 h-[clamp(160px,30vh,300px)]">
          <svg
            viewBox="0 -100 1600 300"
            preserveAspectRatio="xMidYMax slice"
            className={FILL + " w-full h-full"}
          >
            <defs>
              <linearGradient id="ms-fwall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#2a1858" />
                <stop offset="1" stopColor="#06010e" />
              </linearGradient>
              <pattern
                id="ms-fbrick"
                width="40"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M0 0H40M0 10H40M20 0V10M0 10V20"
                  stroke="#000"
                  strokeOpacity="0.4"
                  fill="none"
                />
              </pattern>
              <radialGradient id="ms-glow">
                <stop offset="0" stopColor="#fb923c" stopOpacity="0.65" />
                <stop offset="1" stopColor="#fb923c" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* banner on a pole */}
            <rect x="798" y="-90" width="4" height="124" fill="#3b2a1a" />
            <polygon
              points="802,-86 866,-76 842,-60 866,-44 802,-34"
              fill="#7c3aed"
              stroke="#c4b5fd"
              strokeOpacity="0.5"
              className="ms-wave"
            />
            <rect
              x="826"
              y="-67"
              width="8"
              height="8"
              fill="#fcd34d"
              transform="rotate(45 830 -63)"
            />

            {/* merlons with a lit top face and a dark side face */}
            {MERLONS.map((x) => (
              <g key={x}>
                <rect
                  x={x}
                  y="30"
                  width="28"
                  height="34"
                  fill="url(#ms-fwall)"
                  stroke="#a78bfa"
                  strokeOpacity="0.3"
                />
                <rect
                  x={x}
                  y="26"
                  width="28"
                  height="6"
                  fill="#8b7be0"
                  opacity="0.65"
                />
                <rect
                  x={x}
                  y="32"
                  width="5"
                  height="32"
                  fill="#000"
                  opacity="0.35"
                />
              </g>
            ))}
            {/* walkway top face (lit) + wall face (dark) */}
            <rect
              x="0"
              y="62"
              width="1600"
              height="8"
              fill="#7a68c8"
              opacity="0.55"
            />
            <rect
              x="0"
              y="70"
              width="1600"
              height="132"
              fill="url(#ms-fwall)"
            />
            <rect
              x="0"
              y="70"
              width="1600"
              height="132"
              fill="url(#ms-fbrick)"
            />
            <rect
              x="0"
              y="70"
              width="1600"
              height="4"
              fill="#000"
              opacity="0.5"
            />

            {/* torches */}
            {TORCHES.map((x) => (
              <g key={x}>
                <circle
                  cx={x}
                  cy="80"
                  r="120"
                  fill="url(#ms-glow)"
                  className="ms-glow"
                />
                <rect x={x - 3} y="92" width="6" height="30" fill="#3b2a1a" />
                <rect x={x - 9} y="86" width="18" height="8" fill="#52381f" />
                <path
                  d={`M${x - 7} 86 Q${x - 10} 66 ${x} 48 Q${x + 10} 66 ${x + 7} 86Z`}
                  fill="#f97316"
                  className="ms-flame"
                />
                <path
                  d={`M${x - 3.5} 86 Q${x - 5} 72 ${x} 62 Q${x + 5} 72 ${x + 3.5} 86Z`}
                  fill="#fde68a"
                  className="ms-flame ms-flame2"
                />
              </g>
            ))}
          </svg>
        </div>
      </Par>

      {/* veil keeps the content readable */}
      <div
        className={FILL}
        style={{
          background:
            "linear-gradient(90deg, rgba(2,0,10,0.5) 0%, rgba(2,0,10,0.34) 50%, rgba(2,0,10,0.22) 100%)",
        }}
      />

      {/* fireflies / embers (above the veil so they glow) */}
      {FLIES.map((f, i) => (
        <span
          key={i}
          className="ms-fly absolute rounded-full bg-amber-200"
          style={{
            left: f.l,
            bottom: f.b,
            width: f.s,
            height: f.s,
            boxShadow: "0 0 8px 2px rgba(253,230,138,0.8)",
            animationDuration: `${f.d}s`,
            animationDelay: `${f.dl}s`,
          }}
        />
      ))}

      {/* sky life */}
      {SHOOT.map((s, i) => (
        <div
          key={i}
          className="ms-shoot absolute w-[120px] h-[2px]"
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
      {BATS.map((b, i) => (
        <div key={i} className="absolute left-0" style={{ top: b.t }}>
          <div
            className={b.r ? "ms-cross-r" : "ms-cross"}
            style={{ animationDuration: `${b.d}s`, animationDelay: `${b.dl}s` }}
          >
            <div className="ms-bob" style={{ animationDelay: `${-i * 0.7}s` }}>
              <div style={{ transform: b.r ? "scaleX(-1)" : undefined }}>
                <Bat size={b.s} />
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* the bat that chases the cursor */}
      <div
        ref={batRef}
        className="absolute left-0 top-0 opacity-0 transition-opacity duration-700 will-change-transform"
      >
        <div ref={flipRef}>
          <Bat size={44} />
        </div>
      </div>

      {/* scanlines + vignette match the Hero */}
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
            "radial-gradient(ellipse at center, transparent 48%, rgba(0,0,0,0.65) 100%)",
        }}
      />

      {/* click effects are appended here */}
      <div ref={fxRef} className={FILL} />
    </div>
  );
}

const CSS = `
  @keyframes ms-twinkle { 0%,100%{opacity:.5} 50%{opacity:1} }
  @keyframes ms-moon  { 0%,100%{opacity:.75} 50%{opacity:1} }
  @keyframes ms-rays  { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes ms-cloud { from{transform:translateX(-45vw)} to{transform:translateX(130vw)} }
  @keyframes ms-fog   { from{transform:translateX(-6%)} to{transform:translateX(6%)} }
  @keyframes ms-wink  { 0%,100%{opacity:.95} 45%{opacity:.35} 60%{opacity:.9} }
  @keyframes ms-flame { 0%,100%{transform:scale(1,1)} 25%{transform:scale(.88,1.14)} 50%{transform:scale(1.1,.9)} 75%{transform:scale(.94,1.08)} }
  @keyframes ms-glow  { 0%,100%{opacity:.65} 30%{opacity:1} 60%{opacity:.8} }
  @keyframes ms-wave  { 0%,100%{transform:skewY(0deg) scaleX(1)} 50%{transform:skewY(7deg) scaleX(.9)} }
  @keyframes ms-flap  { 0%,100%{transform:scaleY(1)} 50%{transform:scaleY(.25)} }
  @keyframes ms-cross   { from{transform:translateX(-8vw)} to{transform:translateX(108vw)} }
  @keyframes ms-cross-r { from{transform:translateX(108vw)} to{transform:translateX(-8vw)} }
  @keyframes ms-bob   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-22px)} }
  @keyframes ms-fly   { 0%{opacity:0;transform:translate(0,0)} 15%{opacity:1} 50%{transform:translate(26px,-40px)} 85%{opacity:.9} 100%{opacity:0;transform:translate(-18px,-84px)} }
  @keyframes ms-shoot {
    0%   { opacity:0; transform:translate(0,0) rotate(-30deg); }
    1.5% { opacity:1; }
    12%  { opacity:0; transform:translate(-460px,266px) rotate(-30deg); }
    100% { opacity:0; transform:translate(-460px,266px) rotate(-30deg); }
  }
  @keyframes ms-cstar { from{opacity:1;transform:translate(0,0) rotate(-30deg)} to{opacity:0;transform:translate(-360px,208px) rotate(-30deg)} }
  .ms-twinkle { animation: ms-twinkle 4s ease-in-out infinite; }
  .ms-moon  { animation: ms-moon 8s ease-in-out infinite; }
  .ms-rays  { animation: ms-rays 240s linear infinite; }
  .ms-cloud { animation: ms-cloud 70s linear infinite; }
  .ms-fog   { animation: ms-fog 24s ease-in-out infinite alternate; }
  .ms-wink  { animation: ms-wink 3s ease-in-out infinite; }
  .ms-flame { transform-box: fill-box; transform-origin: 50% 100%; animation: ms-flame .5s ease-in-out infinite; }
  .ms-flame2 { animation-duration: .35s; animation-delay: -.1s; }
  .ms-glow  { animation: ms-glow .9s ease-in-out infinite; }
  .ms-wave  { transform-box: fill-box; transform-origin: 0 50%; animation: ms-wave 2.6s ease-in-out infinite; }
  .ms-flap  { animation: ms-flap .3s ease-in-out infinite; }
  .ms-cross   { animation: ms-cross 26s linear infinite; }
  .ms-cross-r { animation: ms-cross-r 26s linear infinite; }
  .ms-bob   { animation: ms-bob 2.2s ease-in-out infinite; }
  .ms-fly   { animation: ms-fly 9s ease-in-out infinite; }
  .ms-shoot { animation: ms-shoot var(--d) linear var(--dl) infinite; }
  .ms-cstar { position:absolute; width:120px; height:2px; pointer-events:none;
              background:linear-gradient(90deg,#fff,transparent); box-shadow:0 0 10px 2px rgba(255,255,255,.85);
              animation: ms-cstar 1s ease-out forwards; }
  .ms-paused, .ms-paused * { animation-play-state: paused !important; }
  @media (prefers-reduced-motion: reduce) {
    .ms-twinkle,.ms-moon,.ms-rays,.ms-cloud,.ms-fog,.ms-wink,.ms-flame,.ms-glow,.ms-wave,.ms-flap,
    .ms-cross,.ms-cross-r,.ms-bob,.ms-fly,.ms-shoot { animation: none; }
    .ms-shoot, .ms-cross, .ms-cross-r, .ms-fly { display: none; }
  }
`;
