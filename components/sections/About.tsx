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
  Code2,
  Palette,
  Coffee,
  Gamepad2,
  Music,
  BookOpen,
} from "lucide-react";
import { pixel, press } from "../shared/pixel-fonts";
import PixelSprite from "../shared/PixelSprite";
import { ACCENT, type AboutTheme } from "../shared/AboutScenes";
import { DesertHighwayScene } from "../shared/DesertHighwayScene";

const hobbies = [
  { icon: Code2, label: "Open Source" },
  { icon: Palette, label: "UI Design" },
  { icon: Coffee, label: "Coffee" },
  { icon: Gamepad2, label: "Gaming" },
  { icon: Music, label: "Music" },
  { icon: BookOpen, label: "Reading" },
];

const HP = [1, 1, 1, 1, 0];

// `theme` now only picks the accent colour (the backdrop is the highway scene).
// To go back to the old backdrops, swap <DesertHighwayScene /> for
// <AboutScene theme={theme} /> (import it from "../shared/AboutScenes").
export default function About({ theme = "blackhole" }: { theme?: AboutTheme }) {
  const a = ACCENT[theme];
  return (
    // `dark` forces every dark: style, so it matches the Hero even in light mode.
    <section
      id="about"
      className="dark lg:ml-[240px] pt-20 pb-0 relative overflow-clip min-h-[100dvh] bg-[#02000a]"
    >
      {/* The scene's stage is sticky and one viewport tall, so this section
          needs `overflow-clip` (not `hidden`, which would break sticky) and
          `min-h-[100dvh]` (so the stage never overflows a short section). */}
      <DesertHighwayScene />

      <div className="absolute top-0 inset-x-0 h-2 pix-dither pointer-events-none z-10" />

      <span
        aria-hidden
        className={`${pixel.className} absolute right-8 top-10 font-bold text-[200px] leading-none text-white/[0.05] select-none pointer-events-none hidden lg:block z-10`}
      >
        02
      </span>

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-16">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-10 lg:mb-16">
          <span
            className={`${press.className} pix-frame pix-fill pix-dr-amber px-3 py-2 text-[10px] leading-none`}
          >
            STAGE 02
          </span>
          <span
            className={`${press.className} text-[10px] leading-none text-white/60`}
          >
            ABOUT
          </span>
          <div className="flex-1 pix-divider" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* ── Left ── */}
          <div>
            <h2
              className={`${pixel.className} font-bold text-[clamp(1.8rem,3.4vw,2.7rem)] text-white leading-[1.15] mb-8`}
            >
              A developer who{" "}
              <span className={`${a.text} ${a.shadow}`}>loves</span> solving
              real problems.
            </h2>

            <div className="space-y-4 text-white/75 text-[1.05rem] leading-relaxed max-w-prose">
              <p>
                I&apos;m a full-stack developer based in Dhaka, Bangladesh —
                passionate about building products that feel as good as they
                look.
              </p>
              <p>
                With a background in both design and development, I approach
                every project holistically — thinking about UX, performance, and
                scalability all at once.
              </p>
              <p>
                When I&apos;m not shipping code, I&apos;m exploring design
                trends, contributing to open-source, or brewing the perfect cup
                of coffee.
              </p>
            </div>

            {/* Player card */}
            <div className="relative mt-11 pix-frame pix-bv pix-dr bg-black/70 backdrop-blur-sm p-5 pt-7">
              <span
                className={`${press.className} absolute -top-[7px] left-4 px-2 bg-black text-[9px] leading-none ${a.text}`}
              >
                PLAYER 1
              </span>
              <div className="absolute -top-[8px] right-4 flex items-center gap-2 px-2 bg-black">
                <span
                  className={`${press.className} text-[9px] leading-none text-white/50`}
                >
                  HP
                </span>
                <div className="flex gap-1">
                  {HP.map((on, i) => (
                    <PixelSprite
                      key={i}
                      name="heart"
                      size={2}
                      className={on ? a.text : "text-white/20"}
                    />
                  ))}
                </div>
              </div>

              <dl className="space-y-3">
                <div className="flex items-start gap-4">
                  <dt
                    className={`${press.className} w-16 flex-shrink-0 pt-1 text-[9px] leading-none text-white/45`}
                  >
                    STATUS
                  </dt>
                  <dd className="flex items-start gap-2.5">
                    <span className="w-2 h-2 mt-[7px] bg-emerald-500 animate-pulse motion-reduce:animate-none flex-shrink-0" />
                    <span className="text-sm font-semibold text-white">
                      Studying Computer Science
                    </span>
                  </dd>
                </div>
                <div className="flex items-start gap-4">
                  <dt
                    className={`${press.className} w-16 flex-shrink-0 pt-1 text-[9px] leading-none text-white/45`}
                  >
                    QUEST
                  </dt>
                  <dd className="flex items-start gap-2.5">
                    <PixelSprite
                      name="star"
                      size={2}
                      className="mt-[3px] flex-shrink-0 text-amber-400"
                    />
                    <span className="text-sm text-white/70">
                      Open to freelance & internship opportunities
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* ── Right ── */}
          <div>
            <p
              className={`${press.className} text-[10px] leading-none ${a.text} mb-6`}
            >
              INVENTORY
            </p>

            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {hobbies.map(({ icon: Icon, label }, i) => (
                <li
                  key={label}
                  className="group relative pix-frame pix-soft pix-bv pix-hot pix-lift bg-black/70 backdrop-blur-sm flex flex-col items-center gap-2.5 pt-7 pb-4 px-2 cursor-default"
                >
                  <span
                    aria-hidden
                    className={`${press.className} absolute top-2 left-2 text-[8px] leading-none text-white/35`}
                  >
                    {i + 1}
                  </span>
                  <Icon
                    size={18}
                    strokeWidth={2}
                    className={`text-white/65 ${a.hover}`}
                  />
                  <span
                    className={`${pixel.className} text-[12px] font-semibold uppercase tracking-wide text-white/75 group-hover:text-white text-center`}
                  >
                    {label}
                  </span>
                </li>
              ))}
            </ul>

            {/* Dialogue box */}
            <figure className="relative mt-12 pix-frame pix-bv bg-black/70 backdrop-blur-sm p-5 pt-6 pb-7">
              <figcaption
                className={`${press.className} absolute -top-[9px] left-4 px-2 py-1 bg-amber-300 text-black text-[9px] leading-none`}
              >
                DIETER RAMS
              </figcaption>
              <blockquote className="text-white/80 italic text-base leading-relaxed">
                Good design is as little design as possible.
              </blockquote>
              <PixelSprite
                name="arrowDown"
                size={3}
                className={`absolute bottom-2.5 right-4 ${a.text} pix-blink`}
              />
            </figure>
          </div>
        </div>
      </div>

      {/* Road window: when you reach the end of About, the content has scrolled
          clear of the bottom of the screen, so the highway and the sheriff truck
          are fully visible. Roughly 40% of the viewport height is needed. */}
      <div aria-hidden className="relative z-10 h-[42dvh] min-h-[320px]" />
    </section>
  );
}
