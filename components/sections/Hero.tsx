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
import { ArrowUpRight, Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { pixel, press } from "../shared/pixel-fonts";
import PixelSprite from "../shared/PixelSprite";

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

// retro "stepped" bob for the floating chips
const bob = (delay: string) => ({
  animationDelay: delay,
  animationTimingFunction: "steps(4, end)",
});

export default function Hero() {
  const roleRef = useRef<HTMLSpanElement>(null);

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
    <section
      id="home"
      className="lg:ml-[240px] min-h-[100dvh] flex flex-col justify-center relative overflow-hidden pt-16 lg:pt-0 bg-white dark:bg-black"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Large ghosted number */}
      <span
        className={`${pixel.className} absolute right-8 bottom-10 font-bold text-[200px] leading-none text-black/[0.025] dark:text-white/[0.04] select-none pointer-events-none hidden lg:block`}
      >
        01
      </span>

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 lg:px-16 w-full py-16">
        <div className="grid lg:grid-cols-[1fr_360px] gap-16 items-center">
          {/* ── Text ── */}
          <div>
            {/* Status badge */}
            <div className="inline-flex items-center gap-3 px-4 py-2.5 mx-[2px] mb-10 pix-frame pix-soft bg-white dark:bg-black opacity-0 animate-fadeUp delay-1">
              <span className="w-2 h-2 bg-emerald-500 animate-pulse flex-shrink-0" />
              <span
                className={`${press.className} text-[9px] leading-none text-black/70 dark:text-white/70`}
              >
                AVAILABLE FOR OPPORTUNITIES
              </span>
            </div>

            {/* Main headline */}
            <h1 className={`${pixel.className} font-bold leading-[1.12] mb-8`}>
              <span className="block text-[clamp(1.6rem,3.6vw,2.8rem)] text-black/25 dark:text-white/25 opacity-0 animate-fadeUp delay-1">
                Hello, I&apos;m
              </span>
              <span className="block text-[clamp(2.1rem,4.8vw,3.9rem)] text-black dark:text-white opacity-0 animate-fadeUp delay-2 [text-shadow:4px_4px_0_#fcd34d] dark:[text-shadow:4px_4px_0_#b45309]">
                Mehadi Hasan
              </span>
              <span className="block text-[clamp(1.1rem,2.2vw,1.7rem)] text-black/35 dark:text-white/35 opacity-0 animate-fadeUp delay-3 mt-3">
                <span
                  ref={roleRef}
                  className="text-violet-700 dark:text-violet-300"
                />
                {/* blocky pixel cursor */}
                <span className="inline-block w-[0.55em] h-[0.9em] bg-violet-600 dark:bg-violet-400 ml-1.5 align-middle pix-blink" />
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-black/50 dark:text-white/50 text-lg leading-relaxed max-w-lg mb-11 opacity-0 animate-fadeUp delay-4">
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
                className={`${pixel.className} inline-flex items-center gap-2 mx-[2px] px-6 py-3 text-base font-semibold uppercase tracking-wide pix-frame pix-soft pix-bv pix-hot pix-amber pix-press bg-white dark:bg-black text-black dark:text-white`}
              >
                <Download size={16} strokeWidth={2.5} />
                Download CV
              </Link>
            </div>

            {/* Stats HUD */}
            <div className="relative flex w-[calc(100%-4px)] sm:w-auto sm:inline-flex mx-[2px] mt-2 pix-frame pix-soft pix-bv bg-white dark:bg-black opacity-0 animate-fadeUp delay-6">
              <span
                className={`${press.className} absolute -top-[7px] left-3 px-2 bg-white dark:bg-black text-[8px] leading-none text-violet-600 dark:text-violet-300`}
              >
                STATS
              </span>
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`flex-1 min-w-0 sm:flex-none px-2.5 sm:px-6 py-4 ${
                    i > 0 ? "border-l border-black/10 dark:border-white/10" : ""
                  }`}
                >
                  <p
                    className={`${pixel.className} font-bold text-[1.4rem] sm:text-[1.7rem] leading-none text-black dark:text-white`}
                  >
                    {s.n}
                  </p>
                  <p
                    className={`${press.className} mt-2.5 text-[7px] sm:text-[8px] leading-[1.5] uppercase break-words text-black/45 dark:text-white/45`}
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Character card ── */}
          <div className="relative hidden lg:flex justify-center items-center opacity-0 animate-fadeUp delay-3">
            {/* Rotating dashed diamond (ticks in steps, like a retro sprite) */}
            <div
              className="absolute w-[300px] h-[300px] rotate-45 border border-dashed border-black/15 dark:border-white/15 pointer-events-none"
              aria-hidden
            >
              <div
                className="w-full h-full border border-dashed border-violet-500/30 animate-spin-slow"
                style={{ animationTimingFunction: "steps(48, end)" }}
              />
            </div>

            {/* Photo frame */}
            <div className="relative w-[280px] h-[340px] pix-frame pix-bv pix-dr bg-white dark:bg-black overflow-hidden">
              <Image
                src="/my_image.jpg"
                alt="Mehadi Hasan"
                fill
                sizes="280px"
                className="object-cover object-top"
                priority
              />

              {/* Player tag */}
              <span
                className={`${press.className} absolute top-0 left-0 px-2.5 py-1.5 bg-amber-300 text-black text-[8px] leading-none`}
              >
                PLAYER 1
              </span>

              {/* Bottom name strip */}
              <div className="absolute bottom-0 left-0 right-0 bg-white/90 dark:bg-black/85 backdrop-blur-sm border-t border-black/20 dark:border-white/20 px-5 py-3">
                <p
                  className={`${pixel.className} text-[15px] font-bold text-black dark:text-white leading-tight`}
                >
                  Mehadi Hasan
                </p>
                <p className="text-[11px] text-black/50 dark:text-white/50 mt-0.5">
                  Full-stack Developer · Dhaka 🇧🇩
                </p>
              </div>
            </div>

            {/* Floating tech chips */}
            <div
              className={`${pixel.className} absolute -top-2 right-2 px-3.5 py-2 pix-frame pix-soft bg-white dark:bg-black text-[12px] font-semibold text-black dark:text-white animate-float`}
              style={bob("0s")}
            >
              Next.js 16
            </div>
            <div
              className={`${pixel.className} absolute bottom-14 -left-8 px-3.5 py-2 pix-frame pix-soft bg-white dark:bg-black text-[12px] font-semibold text-black dark:text-white animate-float`}
              style={bob("1.5s")}
            >
              Supabase
            </div>
            <div
              className={`${pixel.className} absolute top-1/2 -right-6 -translate-y-1/2 px-3.5 py-2 pix-frame pix-fill bg-violet-600 text-white text-[12px] font-semibold animate-float`}
              style={bob("0.8s")}
            >
              TypeScript
            </div>
            <div
              className={`${pixel.className} absolute -bottom-3 right-8 px-3.5 py-2 pix-frame bg-amber-300 text-black text-[12px] font-semibold animate-float`}
              style={bob("2.2s")}
            >
              📍 Dhaka, BD
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-12 flex-col items-center gap-2 opacity-50">
        <span
          className={`${press.className} text-[8px] leading-none text-black dark:text-white`}
        >
          SCROLL
        </span>
        <PixelSprite
          name="arrowDown"
          size={3}
          className="text-black dark:text-white pix-bob"
        />
      </div>
    </section>
  );
}
