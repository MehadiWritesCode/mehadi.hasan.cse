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

import { useEffect, useRef } from "react";

/*
 * Pixel sparkle trail that follows the mouse.
 * - Does NOT touch the cursor image itself (your CSS `cursor:` stays as is).
 * - Draws on a fixed, click-through canvas above the page.
 * - Runs only while particles are alive (zero idle cost).
 * - Disabled on touch devices and for prefers-reduced-motion.
 */

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number; // in px, always a multiple of the grid
  color: string;
  plus: boolean; // 4-point star shape instead of a square
};

const GRID = 2; // snap to 2px so everything looks like pixel art
const MAX_PARTICLES = 90;
const SPAWN_EVERY = 14; // px of mouse travel per new sparkle
// Same family as the arrow: pink, violet, amber glow, white glint
const COLORS = [
  "#f46ee8",
  "#b03ce4",
  "#8f5cff",
  "#ff7828",
  "#ffe232",
  "#ffffff",
];

const snap = (n: number) => Math.round(n / GRID) * GRID;

export default function CursorSparkle() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // No trail on touch screens or if the user prefers less motion
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (coarse || reduced) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: Particle[] = [];
    let raf = 0;
    let running = false;
    let lastX = -1;
    let lastY = -1;
    let travelled = 0;

    const spawn = (x: number, y: number, dx: number, dy: number) => {
      if (particles.length >= MAX_PARTICLES) particles.shift();
      const big = Math.random() < 0.25;
      particles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        // drift away from movement direction + small random scatter
        vx: -dx * 0.04 + (Math.random() - 0.5) * 0.9,
        vy: -dy * 0.04 + (Math.random() - 0.5) * 0.9 + 0.15,
        age: 0,
        life: 24 + Math.random() * 22, // frames
        size: big ? GRID * 3 : GRID * (Math.random() < 0.5 ? 1 : 2),
        color: COLORS[(Math.random() * COLORS.length) | 0],
        plus: big,
      });
    };

    const draw = (p: Particle) => {
      const t = p.age / p.life;
      // stepped fade (4 levels) keeps the pixel feel
      const alpha = Math.ceil((1 - t) * 4) / 4;
      if (alpha <= 0) return;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      const x = snap(p.x);
      const y = snap(p.y);
      if (p.plus) {
        const s = GRID; // arm thickness
        ctx.fillRect(x, y - s, s, s * 3); // vertical
        ctx.fillRect(x - s, y, s * 3, s); // horizontal
      } else {
        ctx.fillRect(x, y, p.size, p.size);
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.age += 1;
        if (p.age >= p.life) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03; // tiny gravity
        p.vx *= 0.98;
        draw(p);
      }
      ctx.globalAlpha = 1;

      if (particles.length > 0) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false; // stop the loop when nothing is left
      }
    };

    const start = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const x = e.clientX;
      const y = e.clientY;

      if (lastX < 0) {
        lastX = x;
        lastY = y;
        return;
      }
      const dx = x - lastX;
      const dy = y - lastY;
      travelled += Math.hypot(dx, dy);
      lastX = x;
      lastY = y;

      // one sparkle per SPAWN_EVERY px of travel (fast move = more sparkles)
      while (travelled >= SPAWN_EVERY) {
        travelled -= SPAWN_EVERY;
        spawn(x, y, dx, dy);
      }
      if (particles.length > 0) start();
    };

    const onLeave = () => {
      lastX = -1;
      lastY = -1;
      travelled = 0;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-screen h-screen pointer-events-none z-[9999]"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
