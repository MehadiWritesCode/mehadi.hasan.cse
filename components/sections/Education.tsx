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

import { GraduationCap } from "lucide-react";
import { pixel, press, clear } from "../shared/pixel-fonts";
import { education } from "@/data/profile.data";

export default function Education() {
  return (
    <section className="lg:ml-[240px] pt-20 pb-16 relative overflow-hidden bg-white dark:bg-black">
      {/* Chapter break */}
      <div className="absolute top-0 inset-x-0 h-2 pix-dither pointer-events-none" />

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
        className={`${pixel.className} absolute right-8 top-10 font-bold text-[200px] leading-none text-black/[0.025] dark:text-white/[0.04] select-none pointer-events-none hidden lg:block`}
      >
        03
      </span>

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 lg:px-16">
        {/* Section label */}
        <div className="flex items-center gap-4 mb-10 lg:mb-16">
          <span
            className={`${press.className} pix-frame pix-fill pix-dr-amber px-3 py-2 text-[10px] leading-none`}
          >
            STAGE 03
          </span>
          <span
            className={`${press.className} text-[10px] leading-none text-black/45 dark:text-white/45`}
          >
            EDUCATION
          </span>
          <div className="flex-1 pix-divider" />
        </div>

        <h2
          className={`${pixel.className} font-bold text-[clamp(1.8rem,3.4vw,2.7rem)] text-black dark:text-white leading-[1.15] mb-3`}
        >
          Where I&apos;m{" "}
          <span className="text-violet-600 dark:text-violet-300 [text-shadow:3px_3px_0_#fcd34d] dark:[text-shadow:3px_3px_0_#b45309]">
            levelling up
          </span>
        </h2>
        <p className="text-black/50 dark:text-white/50 mb-10 text-base">
          My academic background and what I&apos;m studying.
        </p>

        <ul className="space-y-6">
          {education.map((e, i) => (
            <li
              key={`${e.institution}-${e.degree}`}
              className="relative pix-frame pix-bv pix-dr bg-white dark:bg-black p-5 pt-8 sm:p-6 sm:pt-8"
            >
              <span
                className={`${press.className} absolute -top-[7px] left-4 px-2 bg-white dark:bg-black text-[9px] leading-none text-violet-600 dark:text-violet-300`}
              >
                {`LV ${String(education.length - i).padStart(2, "0")}`}
              </span>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 mx-[2px] flex items-center justify-center flex-shrink-0 pix-frame pix-soft pix-bv bg-white dark:bg-black text-violet-600 dark:text-violet-300">
                  <GraduationCap size={22} strokeWidth={2} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                    <h3
                      className={`${clear.className} font-bold text-lg sm:text-xl tracking-tight text-black dark:text-white leading-tight`}
                    >
                      {e.degree}
                    </h3>
                    {e.period && (
                      <span
                        className={`${press.className} text-[9px] leading-none text-black/40 dark:text-white/40 pt-1.5`}
                      >
                        {e.period}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-[14px] text-black/55 dark:text-white/55">
                    {e.institution}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <span className="flex items-center gap-2.5">
                      <span className="w-2 h-2 bg-emerald-500 animate-pulse flex-shrink-0" />
                      <span className="text-sm text-black/55 dark:text-white/55">
                        {e.status}
                      </span>
                    </span>
                    {e.grade && (
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`${press.className} text-[8px] leading-none text-black/40 dark:text-white/40`}
                        >
                          {e.gradeLabel ?? "GPA"}
                        </span>
                        <span className="text-sm font-medium text-black/75 dark:text-white/75">
                          {e.grade}
                        </span>
                      </span>
                    )}
                  </div>

                  {e.coursework && e.coursework.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {e.coursework.map((c) => (
                        <span
                          key={c}
                          className="pix-frame pix-soft [--pix-b:1px] px-2.5 py-1 text-[12px] font-medium text-black/75 dark:text-white/75 bg-white dark:bg-black"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
