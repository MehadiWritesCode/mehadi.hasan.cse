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
import { BookOpen, Check, GraduationCap, School } from "lucide-react";
import { pixel, press, clear } from "../shared/pixel-fonts";
import { MedievalScene } from "../shared/MedievalScene";
import { education } from "@/data/profile.data";

const isCurrent = (status?: string) =>
  /current|ongoing|studying|progress|pursuing/i.test(status ?? "");

function gradeRatio(grade?: string) {
  if (!grade) return null;
  const m = grade.match(/([\d.]+)\s*\/\s*([\d.]+)/);
  if (!m) return null;
  const v = parseFloat(m[1]);
  const max = parseFloat(m[2]);
  if (!max || Number.isNaN(v)) return null;
  return Math.min(1, Math.max(0, v / max));
}

// "…. / 4.00" (placeholder) -> "— / 4.00"
const prettyGrade = (g: string) => g.replace(/^[.…\s]+/, "— ");

function iconFor(degree: string) {
  if (
    /b\.?\s?sc|bachelor|b\.?\s?tech|honou?rs|master|m\.?\s?sc|phd/i.test(degree)
  )
    return GraduationCap;
  if (/hsc|higher|a[- ]level|intermediate|diploma/i.test(degree))
    return BookOpen;
  return School;
}

const BAR_BLOCKS = 10;

// Card surface: glass, so the castle and moon read through at the edges while
// text stays on a calm, dark-purple base. Current level gets a warmer tint.
const CARD_BASE =
  "relative pix-frame pix-bv pix-dr p-5 pt-8 sm:p-6 sm:pt-8 backdrop-blur-[4px] backdrop-saturate-150";
const CARD_DONE = "bg-[#0a0218]/40";
const CARD_NOW = "bg-fuchsia-950/35 shadow-[0_0_40px_rgba(255,61,154,0.28)]";

export default function Education() {
  const levels = education.length;
  const currentCount = education.filter((e) => isCurrent(e.status)).length;
  const cleared = levels - currentCount;

  const trackRef = useRef<HTMLDivElement>(null);

  // Quest rail: the bright line fills as the reader scrolls down the timeline.
  // Writes one CSS var, no re-render.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const line = window.innerHeight * 0.6;
      const p = Math.min(1, Math.max(0, (line - r.top) / r.height));
      el.style.setProperty("--p", p.toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    // `dark` forces every dark: style, so the night castle looks right even in
    // light mode (same trick as the Hero, About and Skills).
    <section
      id="education"
      aria-labelledby="education-title"
      className="dark lg:ml-[240px] pt-20 pb-28 relative overflow-hidden bg-[#02000a]"
    >
      <MedievalScene />

      <div className="absolute top-0 inset-x-0 h-2 pix-dither pointer-events-none z-10" />

      <span
        aria-hidden
        className={`${pixel.className} absolute left-8 top-10 font-bold text-[200px] leading-none text-white/[0.05] select-none pointer-events-none hidden xl:block z-10`}
      >
        03
      </span>

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 lg:px-16">
        <div className="flex items-center gap-4 mb-10 lg:mb-16">
          <span
            className={`${press.className} pix-frame pix-fill pix-dr-amber px-3 py-2 text-[10px] leading-none`}
          >
            STAGE 03
          </span>
          <span
            className={`${press.className} text-[10px] leading-none text-white/60`}
          >
            EDUCATION
          </span>
          <div className="flex-1 pix-divider" />
        </div>

        <h2
          id="education-title"
          className={`${pixel.className} font-bold text-[clamp(1.8rem,3.4vw,2.7rem)] text-white leading-[1.15] mb-3 [text-shadow:0_0_24px_rgba(255,61,154,0.5)]`}
        >
          Where I&apos;m{" "}
          <span className="text-pink-300 [text-shadow:3px_3px_0_#b45309,0_0_20px_rgba(255,61,154,0.8)]">
            levelling up
          </span>
        </h2>
        <p className="text-white/75 mb-8 text-base max-w-md [text-shadow:0_1px_10px_rgba(0,0,0,0.9)]">
          My academic background and what I&apos;m studying.
        </p>

        {/* Quest log HUD */}
        <div
          className="relative inline-flex items-center gap-4 mx-[2px] mb-12 pix-frame pix-soft pix-bv bg-black/70 backdrop-blur-sm px-4 pt-5 pb-3.5"
          role="img"
          aria-label={`${cleared} of ${levels} levels cleared`}
        >
          <span
            className={`${press.className} absolute -top-[7px] left-3 px-2 bg-black text-[8px] leading-none text-pink-300`}
          >
            QUEST LOG
          </span>
          <div className="flex gap-1.5">
            {Array.from({ length: levels }).map((_, k) => (
              <span
                key={k}
                className={`h-3 w-8 sm:w-10 ${
                  k < cleared
                    ? "bg-fuchsia-400 shadow-[0_0_8px_rgba(232,121,249,0.7)]"
                    : k < cleared + currentCount
                      ? "bg-amber-300 animate-pulse motion-reduce:animate-none"
                      : "bg-white/10"
                }`}
              />
            ))}
          </div>
          <span
            className={`${press.className} text-[8px] leading-none text-white/60`}
          >
            {cleared}/{levels} CLEARED
          </span>
        </div>

        {/* Timeline */}
        <div
          ref={trackRef}
          className="relative"
          style={{ ["--p" as string]: 0 }}
        >
          {/* rail: dim dashed base + bright fill that follows the scroll */}
          <div
            aria-hidden
            className="absolute left-[15px] sm:left-[19px] top-6 bottom-6 w-[2px] pointer-events-none"
          >
            <div
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to bottom, rgba(255,61,154,0.9) 0px, rgba(255,61,154,0.9) 6px, transparent 6px, transparent 12px)",
              }}
            />
            <div
              className="absolute inset-0 origin-top"
              style={{
                transform: "scaleY(var(--p, 0))",
                backgroundImage:
                  "repeating-linear-gradient(to bottom, #ffd0ea 0px, #ffd0ea 6px, transparent 6px, transparent 12px)",
                filter: "drop-shadow(0 0 5px rgba(255,61,154,0.95))",
              }}
            />
          </div>

          <ol className="relative space-y-8">
            {education.map((e, i) => {
              const current = isCurrent(e.status);
              const Icon = iconFor(e.degree);
              const ratio = gradeRatio(e.grade);
              const filled =
                ratio === null ? 0 : Math.round(ratio * BAR_BLOCKS);

              return (
                <li
                  key={`${e.institution}-${e.degree}`}
                  className="relative pl-12 sm:pl-16"
                >
                  <span
                    aria-hidden
                    className={`absolute left-0 top-6 w-8 h-8 sm:w-10 sm:h-10 mx-[1px] flex items-center justify-center ${
                      current
                        ? "pix-frame pix-fill pix-dr-amber text-white"
                        : "pix-frame pix-soft pix-bv bg-black text-emerald-400"
                    }`}
                  >
                    {current ? (
                      <span className="w-2.5 h-2.5 bg-amber-300 animate-pulse motion-reduce:animate-none" />
                    ) : (
                      <Check size={16} strokeWidth={3} />
                    )}
                  </span>

                  <article
                    className={`${CARD_BASE} ${current ? CARD_NOW : CARD_DONE}`}
                  >
                    <span
                      aria-hidden
                      className={`${press.className} absolute -top-[7px] left-4 px-2 bg-black text-[9px] leading-none text-pink-300`}
                    >
                      {`LV ${String(levels - i).padStart(2, "0")}`}
                    </span>

                    {current ? (
                      <span
                        className={`${press.className} absolute -top-[9px] right-4 inline-flex items-center gap-1.5 px-2 py-1.5 bg-amber-300 text-black text-[8px] leading-none`}
                      >
                        <span className="w-1.5 h-1.5 bg-black animate-pulse motion-reduce:animate-none" />
                        IN PROGRESS
                      </span>
                    ) : (
                      <span
                        className={`${press.className} absolute -top-[7px] right-4 px-2 bg-black text-[8px] leading-none text-emerald-400`}
                      >
                        CLEARED
                      </span>
                    )}

                    <div className="flex items-start gap-4">
                      <div
                        aria-hidden
                        className="w-12 h-12 mx-[2px] flex items-center justify-center flex-shrink-0 pix-frame pix-soft pix-bv bg-black text-pink-300"
                      >
                        <Icon size={22} strokeWidth={2} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                          <h3
                            className={`${clear.className} font-bold text-lg sm:text-xl tracking-tight text-white leading-tight`}
                          >
                            {e.degree}
                          </h3>
                          {e.period && (
                            <span
                              className={`${press.className} text-[9px] leading-none text-white/60 pt-1.5`}
                            >
                              {e.period}
                            </span>
                          )}
                        </div>

                        <p className="mt-2 text-[14px] text-white/75">
                          {e.institution}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                          <span className="flex items-center gap-2.5">
                            <span
                              aria-hidden
                              className={`w-2 h-2 flex-shrink-0 ${
                                current
                                  ? "bg-amber-300 animate-pulse motion-reduce:animate-none"
                                  : "bg-emerald-500"
                              }`}
                            />
                            <span className="text-sm text-white/75">
                              {e.status}
                            </span>
                          </span>

                          {e.grade && (
                            <span className="flex items-center gap-2.5">
                              <span
                                className={`${press.className} text-[8px] leading-none text-white/55`}
                              >
                                {e.gradeLabel ?? "GPA"}
                              </span>
                              <span className="text-sm font-medium text-white/90">
                                {prettyGrade(e.grade)}
                              </span>
                              {ratio !== null && (
                                <span
                                  className="flex gap-[3px]"
                                  role="img"
                                  aria-label={`${e.grade}`}
                                >
                                  {Array.from({ length: BAR_BLOCKS }).map(
                                    (_, b) => (
                                      <span
                                        key={b}
                                        className={`h-2.5 w-2 sm:w-2.5 ${
                                          b < filled
                                            ? "bg-pink-400 shadow-[0_0_6px_rgba(244,114,182,0.7)]"
                                            : "bg-white/10"
                                        }`}
                                      />
                                    ),
                                  )}
                                </span>
                              )}
                            </span>
                          )}
                        </div>

                        {e.coursework && e.coursework.length > 0 && (
                          <ul
                            className="mt-5 flex flex-wrap gap-2"
                            aria-label="Coursework"
                          >
                            {e.coursework.map((c) => (
                              <li
                                key={c}
                                className="pix-frame pix-soft [--pix-b:1px] px-2.5 py-1 text-[12px] font-medium text-white/85 bg-black/60"
                              >
                                {c}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
