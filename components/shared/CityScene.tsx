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

// components/shared/CityScene.tsx
// Neon cyber-city backdrop for a tall section (built on CyberCity.tsx).
// The stage is `sticky`, so the city stays pinned to the viewport while the
// section scrolls past it (the parent section must use `overflow-clip`, not
// `overflow-hidden`, and be `relative`).
//
// Stack (back to front):
//   sky + stars + shooting stars -> synthwave sun -> searchlights -> skyline
//   -> flying cars -> wet street with mirrored reflection -> fog -> rain
//   -> readability veil, scanlines, vignette
// Pure CSS/SVG. Pauses off-screen, respects reduced motion.

import { useEffect, useRef, type CSSProperties } from "react";
import {
  Skyline,
  CITY_CSS,
  STARS_DIM,
  STARS_BRIGHT,
  RAIN_A,
  RAIN_B,
  rng,
} from "./CyberCity";

const SKY_H = "clamp(260px, 46vh, 460px)";
const STREET_H = "12vh";

// Mouse parallax: layers drift against the cursor at different depths
const par = (x: number, y: number): CSSProperties => ({
  transform: `translate3d(calc(var(--px, 0) * ${x}px), calc(var(--py, 0) * ${y}px), 0)`,
  transition: "transform 260ms ease-out",
  willChange: "transform",
});

const CARS = (() => {
  const r = rng(51);
  const cols = ["#67e8f9", "#f9a8d4", "#fde68a", "#c4b5fd"];
  return Array.from({ length: 9 }, (_, i) => ({
    top: `${(26 + r() * 34).toFixed(1)}%`,
    d: 12 + r() * 14,
    dl: -r() * 20,
    rev: i % 3 === 1,
    c: cols[(r() * cols.length) | 0],
    w: 14 + ((r() * 12) | 0),
  }));
})();

const SHOOT = [
  { t: "7%", l: "78%", d: 9, dl: 1 },
  { t: "15%", l: "55%", d: 12, dl: 5 },
  { t: "4%", l: "92%", d: 14, dl: 9 },
];

const BEAMS = [
  { l: "20%", c: "rgba(103,232,249,.30)", dl: 0 },
  { l: "74%", c: "rgba(244,114,182,.26)", dl: -4.5 },
];

const LOCAL_CSS = `
  .cs-paused, .cs-paused * { animation-play-state: paused !important; }
`;

export function CityScene({ veil = 0.4 }: { veil?: number }) {
  const wrap = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = wrap.current;
    const s = stage.current;
    if (!w || !s) return;

    // pause everything while the section is off-screen
    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([en]) => s.classList.toggle("cs-paused", !en.isIntersecting),
            { rootMargin: "120px" },
          )
        : null;
    io?.observe(w);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => io?.disconnect();
    }

    // light parallax (mouse only)
    let raf = 0;
    let last: PointerEvent | null = null;
    const apply = () => {
      raf = 0;
      if (!last) return;
      s.style.setProperty(
        "--px",
        ((last.clientX / window.innerWidth - 0.5) * 2).toFixed(3),
      );
      s.style.setProperty(
        "--py",
        ((last.clientY / window.innerHeight - 0.5) * 2).toFixed(3),
      );
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io?.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div
      ref={wrap}
      aria-hidden
      className="absolute inset-0 pointer-events-none"
    >
      <style>{CITY_CSS + LOCAL_CSS}</style>

      <div
        ref={stage}
        className="sticky top-0 h-[100svh] overflow-hidden bg-[#02000a]"
      >
        {/* sky */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, #02000a 0%, #12063a 40%, #3a0f58 68%, #8b1a6b 100%)",
          }}
        />

        {/* stars */}
        <div className="absolute inset-0" style={par(-4, -2)}>
          <div
            className="absolute top-0 left-0 w-px h-px"
            style={{ boxShadow: STARS_DIM }}
          />
          <div
            className="absolute top-0 left-0 w-[2px] h-[2px] pix-blink"
            style={{ boxShadow: STARS_BRIGHT }}
          />
        </div>

        {SHOOT.map((s, i) => (
          <div
            key={i}
            className="cy-shoot absolute w-[110px] h-[2px]"
            style={
              {
                top: s.t,
                left: s.l,
                opacity: 0,
                background: "linear-gradient(90deg, #fff, transparent)",
                boxShadow: "0 0 10px 2px rgba(255,255,255,.85)",
                "--d": `${s.d}s`,
                "--dl": `${s.dl}s`,
              } as CSSProperties
            }
          />
        ))}

        {/* horizon glow */}
        <div
          className="absolute inset-x-0 bottom-0 h-[70%]"
          style={{
            background:
              "radial-gradient(ellipse at 50% 85%, rgba(244,114,182,.38), transparent 60%)",
          }}
        />

        {/* synthwave sun (sits behind the towers) */}
        <div className="absolute inset-0" style={par(-8, -4)}>
          <div
            className="cy-breathe absolute left-1/2 -translate-x-1/2 w-[min(46vh,420px)] aspect-square rounded-full"
            style={{
              bottom: "30vh",
              background:
                "linear-gradient(to bottom, #fde68a 0%, #fb923c 35%, #ec4899 70%, #8b5cf6 100%)",
              boxShadow: "0 0 90px 24px rgba(244,114,182,.35)",
              WebkitMaskImage:
                "linear-gradient(to bottom, #000 0 52%, transparent 52% 56%, #000 56% 67%, transparent 67% 72%, #000 72% 82%, transparent 82% 88%, #000 88% 100%)",
              maskImage:
                "linear-gradient(to bottom, #000 0 52%, transparent 52% 56%, #000 56% 67%, transparent 67% 72%, #000 72% 82%, transparent 82% 88%, #000 88% 100%)",
            }}
          />
        </div>

        {/* searchlights */}
        {BEAMS.map((b, i) => (
          <div
            key={i}
            className="cy-beam absolute w-24 h-[62vh]"
            style={{
              left: b.l,
              bottom: STREET_H,
              transformOrigin: "50% 100%",
              animationDelay: `${b.dl}s`,
              background: `linear-gradient(to top, ${b.c}, transparent)`,
              clipPath: "polygon(46% 100%, 54% 100%, 100% 0, 0 0)",
            }}
          />
        ))}

        {/* skyline */}
        <div
          className="absolute -inset-x-6"
          style={{
            bottom: `calc(${STREET_H} - 8px)`,
            height: SKY_H,
            ...par(-14, -4),
          }}
        >
          <Skyline id="pj-city" />
        </div>

        {/* flying cars */}
        {CARS.map((c, i) => (
          <div
            key={i}
            className="cy-car absolute left-0"
            style={{
              top: c.top,
              animation: `${c.rev ? "cy-fly-r" : "cy-fly"} ${c.d}s linear ${c.dl}s infinite`,
            }}
          >
            <div
              style={{
                width: c.w,
                height: 2,
                background: `linear-gradient(${c.rev ? "270deg" : "90deg"}, transparent, ${c.c})`,
                boxShadow: `0 0 8px 1px ${c.c}`,
              }}
            />
          </div>
        ))}

        {/* wet street + mirrored reflection */}
        <div
          className="absolute inset-x-0 bottom-0 overflow-hidden"
          style={{
            height: STREET_H,
            background: "linear-gradient(to bottom, #1a0630, #05010f 70%)",
          }}
        >
          <div
            className="absolute -inset-x-6 top-0 opacity-40"
            style={{
              height: SKY_H,
              WebkitMaskImage:
                "linear-gradient(to bottom, #000, transparent 80%)",
              maskImage: "linear-gradient(to bottom, #000, transparent 80%)",
              ...par(-14, 4),
            }}
          >
            <div className="cy-ripple absolute inset-0">
              <div
                className="absolute inset-0"
                style={{ transform: "scaleY(-1)" }}
              >
                <Skyline id="pj-city-r" reflect />
              </div>
            </div>
          </div>
          <div
            className="absolute inset-x-0 top-0 h-px"
            style={{
              background:
                "linear-gradient(90deg, transparent, #f0abfc, #67e8f9, #f0abfc, transparent)",
              boxShadow: "0 0 14px 2px rgba(240,171,252,.6)",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-[28%] h-[2px] opacity-40"
            style={{
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(253,230,138,.8) 0 28px, transparent 28px 64px)",
            }}
          />
        </div>

        {/* low fog */}
        <div
          className="cy-fog absolute -inset-x-[10%] blur-3xl"
          style={{
            bottom: "8vh",
            height: "20%",
            background:
              "radial-gradient(ellipse at 30% 60%, rgba(167,139,250,.32), transparent 55%), radial-gradient(ellipse at 76% 55%, rgba(244,114,182,.26), transparent 55%)",
          }}
        />

        {/* rain (two depths) */}
        <div
          className="cy-rain cy-rain-a absolute inset-x-0 -top-[240px] bottom-0 opacity-[0.22]"
          style={{ backgroundImage: RAIN_A }}
        />
        <div
          className="cy-rain cy-rain-b absolute inset-x-0 -top-[170px] bottom-0 opacity-[0.16]"
          style={{ backgroundImage: RAIN_B }}
        />

        {/* readability veil, scanlines, vignette */}
        <div
          className="absolute inset-0"
          style={{ background: `rgba(2,0,10,${veil})` }}
        />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(0,0,0,.14) 0px, rgba(0,0,0,.14) 1px, transparent 1px, transparent 3px)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,.6) 100%)",
          }}
        />
      </div>
    </div>
  );
}

export default CityScene;
