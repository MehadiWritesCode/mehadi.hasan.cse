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

import {
  useEffect,
  useRef,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { pixel, press } from "../shared/pixel-fonts";
import PixelSprite from "../shared/PixelSprite";
import {
  Skyline,
  STARS_DIM,
  STARS_BRIGHT,
  RAIN_A,
  RAIN_B,
  CITY_CSS,
} from "../shared/CyberCity";

const roles = [
  "Full Stack Developer",
  "CSE Student",
  "UI Enthusiast",
  "Open Source Builder",
];

const stats = [
  { n: "2+", label: "Years exp." },
  { n: "21+", label: "Projects" },
  { n: "8", label: "Simulations" },
];

const stack = ["Next.js", "TypeScript", "Supabase"];

// Flying cars (pass *behind* the towers)
const CARS = [
  { t: "15%", d: 16, dl: 0, c: "#fde68a", r: false, w: 30 },
  { t: "23%", d: 22, dl: -6, c: "#f9a8d4", r: true, w: 22 },
  { t: "32%", d: 12, dl: -3, c: "#67e8f9", r: false, w: 26 },
  { t: "40%", d: 28, dl: -14, c: "#fdba74", r: true, w: 34 },
  { t: "28%", d: 19, dl: -9, c: "#ffffff", r: false, w: 18 },
];

const SHOOTING = [
  { t: "7%", l: "72%", d: 11, dl: 2 },
  { t: "13%", l: "38%", d: 17, dl: 9 },
];

const par = (x: number, y: number): CSSProperties => ({
  transform: `translate3d(calc(var(--px, 0) * ${x}px), calc(var(--py, 0) * ${y}px), 0)`,
  transition: "transform 260ms ease-out",
  willChange: "transform",
});

function CyberBackground() {
  const rootRef = useRef<HTMLDivElement>(null);

  // Mouse parallax: layers drift against the cursor at different depths
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      el.style.setProperty(
        "--px",
        ((e.clientX / window.innerWidth - 0.5) * 2).toFixed(3),
      );
      el.style.setProperty(
        "--py",
        ((e.clientY / window.innerHeight - 0.5) * 2).toFixed(3),
      );
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{
        background: "linear-gradient(to bottom, #010005 0%, #05010f 100%)",
      }}
    >
      <style>{CITY_CSS}</style>

      {/* Nebula tint in the sky */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 18% 14%, rgba(88,28,135,0.32), transparent 45%), radial-gradient(ellipse at 82% 8%, rgba(30,64,175,0.28), transparent 42%), radial-gradient(ellipse at 55% 40%, rgba(190,24,93,0.14), transparent 50%)",
        }}
      />

      {/* Sky layer: stars, shooting stars, flying cars (parallax: far = tiny shift) */}
      <div className="absolute -inset-x-4 inset-y-0" style={par(-4, -2)}>
        <div
          className="absolute top-0 left-0 w-px h-px"
          style={{ boxShadow: STARS_DIM }}
        />
        <div
          className="absolute top-0 left-0 w-[2px] h-[2px] pix-blink"
          style={{ boxShadow: STARS_BRIGHT }}
        />

        {SHOOTING.map((s, i) => (
          <div
            key={i}
            className="cy-shoot absolute w-[90px] h-[2px]"
            style={
              {
                top: s.t,
                left: s.l,
                background: "linear-gradient(90deg, #ffffff, transparent)",
                boxShadow: "0 0 8px 1px rgba(255,255,255,0.8)",
                opacity: 0,
                "--d": `${s.d}s`,
                "--dl": `${s.dl}s`,
              } as CSSProperties
            }
          />
        ))}

        {CARS.map((c, i) => (
          <div
            key={i}
            className="cy-car absolute left-0 h-[2px] rounded-full"
            style={{
              top: c.t,
              width: c.w,
              background: `linear-gradient(${c.r ? 270 : 90}deg, transparent, ${c.c})`,
              boxShadow: `0 0 8px 1px ${c.c}`,
              animation: `${c.r ? "cy-fly-r" : "cy-fly"} ${c.d}s linear ${c.dl}s infinite`,
            }}
          />
        ))}
      </div>

      {/* City layer */}
      <div className="absolute -inset-x-4 inset-y-0" style={par(-10, -4)}>
        {/* Blue -> purple -> pink glow band behind the towers */}
        <div
          className="cy-breathe absolute inset-x-0 bottom-[32%] h-[46%]"
          style={{
            background:
              "linear-gradient(90deg, rgba(37,99,235,0.70) 0%, rgba(126,34,206,0.58) 35%, rgba(236,72,153,0.66) 68%, rgba(59,130,246,0.52) 100%)",
            WebkitMaskImage:
              "linear-gradient(to top, #000 0%, transparent 100%)",
            maskImage: "linear-gradient(to top, #000 0%, transparent 100%)",
          }}
        />

        {/* Searchlights sweeping from the rooftops */}
        {[
          { l: "20%", d: "0s" },
          { l: "74%", d: "-4.5s" },
        ].map((b, i) => (
          <div
            key={i}
            className="absolute bottom-[32%] w-0"
            style={{ left: b.l }}
          >
            <div
              className="cy-beam absolute bottom-0 -left-[70px] w-[140px] h-[62vh] origin-bottom mix-blend-screen"
              style={{
                animationDelay: b.d,
                clipPath: "polygon(47% 100%, 53% 100%, 100% 0, 0 0)",
                background:
                  "linear-gradient(to top, rgba(255,255,255,0.30), rgba(167,139,250,0.14) 55%, transparent)",
              }}
            />
          </div>
        ))}

        {/* Skyline */}
        <div className="cy-pulse absolute inset-x-0 bottom-[32%] h-[40%]">
          <Skyline id="sk-up" />
        </div>

        {/* Drifting fog at the base of the towers */}
        <div
          className="cy-fog absolute -inset-x-[10%] bottom-[29%] h-[16%] blur-2xl"
          style={{
            background:
              "radial-gradient(ellipse at 30% 60%, rgba(236,72,153,0.38), transparent 55%), radial-gradient(ellipse at 72% 55%, rgba(99,102,241,0.38), transparent 55%)",
          }}
        />
      </div>

      {/* Glossy floor */}
      <div
        className="absolute inset-x-0 bottom-0 h-[32%] overflow-hidden"
        style={{
          background:
            "linear-gradient(to bottom, #0b0220 0%, #04010c 60%, #02000a 100%)",
        }}
      >
        <div
          className="absolute -inset-x-4 inset-y-0"
          style={{
            ...par(-10, -4),
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 92%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, transparent 92%)",
          }}
        >
          <div className="cy-ripple absolute inset-0">
            <div
              className="absolute inset-x-0 top-0 h-[125%] opacity-75"
              style={{ transform: "scaleY(-1)" }}
            >
              <Skyline id="sk-rf" reflect />
            </div>
          </div>
        </div>

        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg, transparent 0px, transparent 14px, rgba(0,0,0,0.26) 14px, rgba(0,0,0,0.26) 17px)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 58% 0%, rgba(236,72,153,0.38), transparent 62%), radial-gradient(ellipse at 20% 0%, rgba(37,99,235,0.28), transparent 55%)",
          }}
        />
      </div>

      {/* Horizon glow line */}
      <div
        className="cy-breathe absolute inset-x-0 h-px bg-fuchsia-400/90"
        style={{
          bottom: "32%",
          boxShadow:
            "0 0 12px 2px rgba(232,121,249,0.85), 0 0 42px 8px rgba(139,92,246,0.5)",
        }}
      />

      {/* Cyberpunk rain: two layers at different speeds */}
      <div className="cy-rain absolute inset-0 overflow-hidden opacity-35">
        <div
          className="cy-rain-a absolute inset-x-0 -top-[240px] bottom-0"
          style={{ backgroundImage: RAIN_A, backgroundSize: "240px 240px" }}
        />
        <div
          className="cy-rain-b absolute inset-x-0 -top-[170px] bottom-0 opacity-70"
          style={{ backgroundImage: RAIN_B, backgroundSize: "170px 170px" }}
        />
      </div>

      {/* Keep the text readable */}
      <div className="absolute inset-0 lg:hidden bg-[rgba(2,0,10,0.5)]" />
      <div
        className="absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(2,0,10,0.82) 0%, rgba(2,0,10,0.5) 42%, transparent 72%)",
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

      {/* Vignette */}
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

/* ───────────────────────────────── Hero ───────────────────────────────── */

export default function Hero() {
  const roleRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // Collectible-card tilt + foil shine. Writes CSS vars directly (no re-render),
  // mouse only, and skipped when the user prefers reduced motion.
  const onCardMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    el.style.setProperty("--rx", `${((0.5 - py) * 8).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((px - 0.5) * 10).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  };
  const onCardLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    ["--rx", "--ry", "--mx", "--my"].forEach((v) => el.style.removeProperty(v));
  };

  useEffect(() => {
    let i = 0;
    let charIdx = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const cur = roles[i % roles.length];
      if (roleRef.current) {
        roleRef.current.textContent = cur.substring(0, charIdx);
      }

      let delay = deleting ? 45 : 90;
      if (!deleting) {
        charIdx++;
        if (charIdx > cur.length) {
          deleting = true;
          charIdx = cur.length;
          delay = 1800;
        }
      } else {
        charIdx--;
        if (charIdx < 0) {
          deleting = false;
          charIdx = 0;
          i++;
          delay = 300;
        }
      }
      timer = setTimeout(tick, delay);
    };

    tick();
    return () => clearTimeout(timer);
  }, []);

  return (
    // The `dark` class forces every `dark:` style inside the hero to apply,
    // so the neon city looks right even when the site is in light mode.
    <section
      id="home"
      className="dark lg:ml-[240px] min-h-[100dvh] flex flex-col justify-center relative overflow-hidden pt-16 lg:pt-0 bg-[#02000a]"
    >
      <CyberBackground />

      {/* Large ghosted number */}
      <span
        className={`${pixel.className} absolute right-8 bottom-10 font-bold text-[200px] leading-none text-white/[0.05] select-none pointer-events-none hidden lg:block`}
      >
        01
      </span>

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-16 w-full py-16">
        <div className="grid lg:grid-cols-[1fr_360px] gap-16 items-center">
          {/* ── Text ── */}
          <div>
            {/* Status badge */}
            <div className="inline-flex items-center gap-3 px-4 py-2.5 mx-[2px] mb-10 pix-frame pix-soft bg-black/70 backdrop-blur-sm opacity-0 animate-fadeUp delay-1">
              <span className="w-2 h-2 bg-emerald-500 animate-pulse flex-shrink-0" />
              <span
                className={`${press.className} text-[9px] leading-none text-white/70`}
              >
                AVAILABLE FOR OPPORTUNITIES
              </span>
            </div>

            {/* Main headline */}
            <h1 className={`${pixel.className} font-bold leading-[1.12] mb-8`}>
              <span className="block text-[clamp(1.6rem,3.6vw,2.8rem)] text-white/35 opacity-0 animate-fadeUp delay-1">
                Hello, I&apos;m
              </span>
              <span className="block text-[clamp(2.1rem,4.8vw,3.9rem)] text-white opacity-0 animate-fadeUp delay-2 [text-shadow:4px_4px_0_#b45309,0_0_24px_rgba(217,70,239,0.55)]">
                {/* occasional neon glitch (inner span, so it doesn't fight the fade-in) */}
                <span className="cy-glitch inline-block">Mehadi Hasan</span>
              </span>
              <span className="block text-[clamp(1.1rem,2.2vw,1.7rem)] text-white/45 opacity-0 animate-fadeUp delay-3 mt-3">
                <span ref={roleRef} className="text-violet-300" />
                {/* blocky pixel cursor */}
                <span className="inline-block w-[0.55em] h-[0.9em] bg-violet-400 ml-1.5 align-middle pix-blink" />
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-white/75 text-lg leading-relaxed max-w-lg mb-11 opacity-0 animate-fadeUp delay-4">
              CSE student from Dhaka, Bangladesh — building clean, fast, and
              user-focused web apps with a deep love for great design.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 sm:gap-6 mb-12 sm:mb-14 opacity-0 animate-fadeUp delay-5">
              <Link
                href="#projects"
                className={`${pixel.className} inline-flex items-center gap-2 mx-[2px] px-6 py-3 text-base font-semibold uppercase tracking-wide pix-frame pix-fill pix-dr-amber pix-lift pix-press bg-violet-600 text-white`}
              >
                View Projects
                <ArrowUpRight size={16} strokeWidth={2.5} />
              </Link>
              <Link
                href="/resume.pdf"
                download="Mehadi-Hasan-CV.pdf"
                className={`${pixel.className} inline-flex items-center gap-2 mx-[2px] px-6 py-3 text-base font-semibold uppercase tracking-wide pix-frame pix-soft pix-bv pix-hot pix-amber pix-press bg-black/70 backdrop-blur-sm text-white`}
              >
                <Download size={16} strokeWidth={2.5} />
                Download CV
              </Link>
            </div>

            {/* Stats HUD */}
            <div className="relative flex w-[calc(100%-4px)] sm:w-auto sm:inline-flex mx-[2px] mt-2 pix-frame pix-soft pix-bv bg-black/70 backdrop-blur-sm opacity-0 animate-fadeUp delay-6">
              <span
                className={`${press.className} absolute -top-[7px] left-3 px-2 bg-black text-[8px] leading-none text-violet-300`}
              >
                STATS
              </span>
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex-1 min-w-0 sm:flex-none px-2.5 sm:px-6 py-4 ${
                    i > 0 ? "border-l border-white/10" : ""
                  }`}
                >
                  <p
                    className={`${pixel.className} font-bold text-[1.4rem] sm:text-[1.7rem] leading-none text-white`}
                  >
                    {s.n}
                  </p>
                  <p
                    className={`${press.className} mt-2.5 text-[7px] sm:text-[8px] leading-[1.5] uppercase break-words text-white/50`}
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Collectible player card ── */}
          <div
            className="relative hidden lg:flex justify-center opacity-0 animate-fadeUp delay-3"
            style={{ perspective: "900px" }}
            onPointerMove={onCardMove}
            onPointerLeave={onCardLeave}
          >
            <style>{`
              @keyframes hero-sheen {
                0%   { transform: translateX(0) skewX(-18deg); opacity: 0; }
                8%   { opacity: 1; }
                62%  { opacity: 1; }
                75%  { transform: translateX(300%) skewX(-18deg); opacity: 0; }
                100% { transform: translateX(300%) skewX(-18deg); opacity: 0; }
              }
              .hero-sheen {
                background: linear-gradient(
                  90deg,
                  transparent 0%,
                  rgba(139, 92, 246, 0.10) 30%,
                  rgba(255, 255, 255, 0.45) 48%,
                  rgba(252, 211, 77, 0.28) 56%,
                  rgba(139, 92, 246, 0.10) 70%,
                  transparent 100%
                );
                animation: hero-sheen 4.5s ease-in-out 0.8s infinite;
                will-change: transform, opacity;
              }
              @media (prefers-reduced-motion: reduce) {
                .hero-sheen { animation: none; opacity: 0; }
              }
            `}</style>
            <div className="relative w-[300px]">
              {/* Neon glow behind the card */}
              <div
                aria-hidden
                className="absolute -inset-10 pointer-events-none blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle at 50% 55%, rgba(217,70,239,0.45), rgba(139,92,246,0.25) 45%, transparent 70%)",
                }}
              />

              {/* Ghost cards behind = a "deck" */}
              <div
                aria-hidden
                className="absolute inset-0 -translate-x-2 translate-y-2 -rotate-[3deg] border border-dashed border-amber-400/60 bg-amber-300/10 pointer-events-none"
              />
              <div
                aria-hidden
                className="absolute inset-0 translate-x-3.5 translate-y-3 rotate-[4deg] border border-dashed border-fuchsia-400/50 bg-fuchsia-500/[0.08] pointer-events-none"
              />

              {/* The card */}
              <div
                ref={cardRef}
                className="group relative pix-frame pix-bv pix-dr bg-black p-3"
                style={{
                  transform:
                    "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
                  transition: "transform 140ms ease-out",
                  willChange: "transform",
                }}
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`${press.className} px-2 py-1.5 bg-amber-300 text-black text-[8px] leading-none`}
                  >
                    PLAYER 1
                  </span>
                  <span
                    className={`${press.className} inline-flex items-center gap-1.5 text-[8px] leading-none text-white/60`}
                  >
                    <span className="w-1.5 h-1.5 bg-emerald-500 animate-pulse" />
                    ONLINE
                  </span>
                </div>

                {/* Photo window */}
                <div className="relative h-[280px] overflow-hidden border border-white/20">
                  <Image
                    src="/my_image.jpg"
                    alt="Mehadi Hasan"
                    fill
                    sizes="276px"
                    className="object-cover object-top"
                    priority
                  />

                  {/* CRT scanlines */}
                  <div
                    aria-hidden
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      backgroundImage:
                        "repeating-linear-gradient(0deg, rgba(0,0,0,0.07) 0px, rgba(0,0,0,0.07) 1px, transparent 1px, transparent 3px)",
                    }}
                  />

                  {/* Foil shine follows the cursor */}
                  <div
                    aria-hidden
                    className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,0.28), transparent 50%), linear-gradient(115deg, transparent 35%, rgba(139,92,246,0.16) 48%, rgba(252,211,77,0.2) 56%, transparent 68%)",
                    }}
                  />

                  {/* Viewfinder corners */}
                  <span
                    aria-hidden
                    className="absolute top-1.5 left-1.5 w-3 h-3 border-t-2 border-l-2 border-amber-300"
                  />
                  <span
                    aria-hidden
                    className="absolute top-1.5 right-1.5 w-3 h-3 border-t-2 border-r-2 border-amber-300"
                  />
                  <span
                    aria-hidden
                    className="absolute bottom-1.5 left-1.5 w-3 h-3 border-b-2 border-l-2 border-amber-300"
                  />
                  <span
                    aria-hidden
                    className="absolute bottom-1.5 right-1.5 w-3 h-3 border-b-2 border-r-2 border-amber-300"
                  />
                </div>

                {/* Name plate */}
                <div className="mt-4">
                  <p
                    className={`${pixel.className} text-[22px] font-bold leading-none text-white [text-shadow:3px_3px_0_#b45309]`}
                  >
                    Mehadi Hasan
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <span
                      className={`${press.className} text-[8px] leading-none text-violet-300`}
                    >
                      FULL-STACK DEV
                    </span>
                    <div className="flex-1 pix-divider" />
                    <span
                      className={`${press.className} text-[8px] leading-none text-white/50`}
                    >
                      DHAKA, BD
                    </span>
                  </div>
                </div>

                {/* Stack chips (same style as the project tags) */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {stack.map((t) => (
                    <span
                      key={t}
                      className="pix-frame pix-soft [--pix-b:1px] text-[10px] uppercase tracking-wider px-2 py-1 text-white/65"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Always-on light sweep: slow, left -> right, then rests */}
                <div
                  aria-hidden
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                >
                  <div className="hero-sheen absolute top-0 bottom-0 -left-1/2 w-1/2" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="z-10 hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-12 flex-col items-center gap-2 opacity-60">
        <span
          className={`${press.className} text-[8px] leading-none text-white`}
        >
          SCROLL
        </span>
        <PixelSprite name="arrowDown" size={3} className="text-white pix-bob" />
      </div>
    </section>
  );
}
