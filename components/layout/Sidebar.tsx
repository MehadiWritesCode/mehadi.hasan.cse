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

// components/Sidebar.tsx
// Theme-aware: white in light mode, deep night in dark mode, with the same grid
// texture, pixel frames and violet/fuchsia accents the right-hand sections use.

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Home,
  Briefcase,
  User,
  Cpu,
  Mail,
  Palette,
  Telescope,
  GraduationCap,
  Award,
} from "lucide-react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  LayoutGroup,
  type Variants,
} from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import PixelSprite from "../shared/PixelSprite";
import { pixel, press } from "../shared/pixel-fonts";
import { CyberGridRail } from "../shared/CyberGrid";

const links = [
  { label: "Home", href: "#home", icon: Home },
  { label: "About", href: "#about", icon: User },
  { label: "Education", href: "#education", icon: GraduationCap },
  { label: "Skills", href: "#skills", icon: Cpu },
  { label: "Projects", href: "#projects", icon: Briefcase },
  { label: "Achievements", href: "#achievements", icon: Award },
  { label: "Hobbies", href: "#hobbies", icon: Palette },
  { label: "My Rabbit Holes", href: "#rabbit-holes", icon: Telescope },
  { label: "Contact", href: "#contact", icon: Mail },
];

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function XIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const socials = [
  {
    icon: GithubIcon,
    href: "https://github.com/MehadiWritesCode",
    label: "GitHub",
  },
  {
    icon: LinkedinIcon,
    href: "https://www.linkedin.com/in/mehadi-hasan-4476b1392/",
    label: "LinkedIn",
  },
  { icon: XIcon, href: "https://x.com/Mehadi_Hasan68", label: "X / Twitter" },
];

// ─── Variants ─────────────────────────────────────────────────────────
const EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const mobileMenuVariants: Variants = {
  hidden: { opacity: 0, y: -8, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.32, ease: EASE_EXPO },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.98,
    transition: { duration: 0.22, ease: "easeIn" },
  },
};

const mobileLinkVariants: Variants = {
  hidden: { opacity: 0, x: -16 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.06 + i * 0.05, duration: 0.35, ease: EASE_EXPO },
  }),
};

const socialVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.1 + i * 0.07, duration: 0.4, ease: EASE_EXPO },
  }),
};

// ─── Shared pixel classes (theme-aware) ───────────────────────────────
const pixelSocialBtn =
  "pix-frame pix-soft pix-bv pix-hot pix-amber pix-press flex items-center justify-center bg-white dark:bg-black text-black dark:text-white";

// Neon grid world shared with Hero + About (no buildings)
function SidebarBackdrop() {
  return <CyberGridRail />;
}

function Brand({
  onClick,
  compact,
}: {
  onClick?: () => void;
  compact?: boolean;
}) {
  return (
    <Link
      href="#home"
      onClick={onClick}
      className="flex items-center gap-3 min-w-0"
    >
      <div className="flex-shrink-0 [filter:drop-shadow(0_0_6px_rgba(217,70,239,0.45))]">
        <div className="w-9 h-9 overflow-hidden pix-frame">
          <Image
            src="/my_image.jpg"
            alt="Mehadi Hasan"
            width={36}
            height={36}
            className="object-cover object-top w-full h-full"
          />
        </div>
      </div>
      <div className="min-w-0">
        <p
          className={`${pixel.className} ${
            compact ? "text-[15px]" : "text-[14px] leading-none"
          } font-bold text-black dark:text-white truncate dark:[text-shadow:0_0_10px_rgba(217,70,239,0.6)]`}
        >
          Mehadi Hasan
        </p>
        {!compact && (
          <p
            className={`${pixel.className} text-[11px] text-violet-600 dark:text-fuchsia-300 mt-1 tracking-widest uppercase`}
          >
            Portfolio
          </p>
        )}
      </div>
    </Link>
  );
}

// ─── Component ────────────────────────────────────────────────────────
export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [progress, setProgress] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35;
      let current = links[0].label;

      for (const l of links) {
        const el = document.getElementById(l.href.slice(1));
        if (el && el.getBoundingClientRect().top <= line) current = l.label;
      }

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const atBottom = window.scrollY >= max - 4;
      if (atBottom) current = links[links.length - 1].label;

      setActive(current);
      setProgress(max > 0 ? Math.round((window.scrollY / max) * 200) / 200 : 0);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const springTransition = shouldReduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 380, damping: 30 };

  return (
    <>
      {/* ─── DESKTOP SIDEBAR ──────────────────────────────────────────── */}
      {/* `dark` keeps the rail neon in light mode too, like the Hero and About */}
      <aside className="dark hidden lg:flex fixed left-0 top-0 h-[100dvh] w-[240px] flex-col z-50 overflow-hidden bg-white dark:bg-[#05010f] text-black dark:text-white">
        <SidebarBackdrop />

        {/* right edge: dim rail + a neon fill that shows scroll progress */}
        <div
          aria-hidden
          className="absolute right-0 top-0 bottom-0 w-px bg-black/10 dark:bg-violet-500/25 pointer-events-none"
        />
        <div
          aria-hidden
          className="absolute right-0 top-0 w-[2px] pointer-events-none"
          style={{
            height: `${progress * 100}%`,
            background:
              "linear-gradient(to bottom, #d946ef, #8b5cf6 60%, #22d3ee)",
            boxShadow:
              "0 0 10px 1px rgba(217,70,239,0.75), 0 0 26px 4px rgba(139,92,246,0.4)",
            transition: "height 120ms linear",
          }}
        />

        {/* Logo */}
        <div className="relative z-10 shrink-0 px-5 pt-7 pb-5 border-b border-black/10 dark:border-fuchsia-500/25 bg-white/70 dark:bg-black/30 backdrop-blur-sm flex items-center justify-between gap-2">
          <Brand />
          <ThemeToggle />
        </div>

        {/* Nav */}
        <nav className="relative z-10 flex-1 min-h-0 px-3 py-3 space-y-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <LayoutGroup id="desktop-nav">
            {links.map(({ label, href, icon: Icon }, i) => (
              <Link
                key={label}
                href={href}
                onClick={() => setActive(label)}
                className={`${pixel.className} relative isolate flex items-center gap-3 px-3.5 py-2 text-[13px] font-semibold uppercase tracking-wide border border-transparent transition-colors duration-75 ${
                  active === label
                    ? "text-white"
                    : "text-black/60 dark:text-white/65 hover:text-black dark:hover:text-white hover:bg-violet-500/10 hover:border-violet-500/40 dark:hover:border-fuchsia-400/40"
                }`}
              >
                {active === label && (
                  <>
                    <motion.span
                      layoutId="desktop-active-glow"
                      className="absolute -inset-1 bg-fuchsia-500/30 dark:bg-fuchsia-500/40 blur-md"
                      style={{ zIndex: -2 }}
                      transition={springTransition}
                    />
                    <motion.span
                      layoutId="desktop-active-pill"
                      className="absolute -inset-px pix-frame pix-fill bg-gradient-to-r from-violet-600 to-fuchsia-600"
                      style={{ zIndex: -1 }}
                      transition={springTransition}
                    />
                  </>
                )}
                <Icon
                  size={16}
                  strokeWidth={2}
                  className="flex-shrink-0 relative z-10"
                />
                <span className="relative z-10 truncate">{label}</span>
                {active === label ? (
                  <PixelSprite
                    name="arrow"
                    size={2}
                    className="relative z-10 ml-auto flex-shrink-0 pix-blink"
                  />
                ) : (
                  // stage number, same numbering as the section labels
                  <span
                    className={`${press.className} relative z-10 ml-auto flex-shrink-0 text-[8px] leading-none text-black/30 dark:text-white/25`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                )}
              </Link>
            ))}
          </LayoutGroup>
        </nav>

        {/* Bottom */}
        <div className="relative z-10 shrink-0 px-5 py-4 border-t border-black/10 dark:border-fuchsia-500/25 bg-white/70 dark:bg-black/30 backdrop-blur-sm space-y-3.5">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 bg-emerald-500 dark:bg-emerald-400 animate-pulse shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]" />
            <span
              className={`${pixel.className} text-[12px] text-black/60 dark:text-white/75 tracking-widest uppercase font-semibold`}
            >
              Available
            </span>
          </div>
          <div className="flex items-center gap-3">
            {socials.map(({ icon: Icon, href, label }, i) => (
              <motion.div
                key={label}
                custom={i}
                variants={socialVariants}
                initial="hidden"
                animate="visible"
              >
                <Link
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`w-9 h-9 ${pixelSocialBtn}`}
                >
                  <Icon size={15} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </aside>

      {/* ─── MOBILE TOP BAR ───────────────────────────────────────────── */}
      <div className="dark lg:hidden fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-[#05010f]/90 backdrop-blur-md text-black dark:text-white">
        <div className="flex items-center justify-between px-5 py-3">
          <Brand compact />
          <div className="flex items-center gap-3 flex-shrink-0 ml-3">
            <ThemeToggle />
            <motion.button
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              whileTap={shouldReduceMotion ? {} : { scale: 0.92 }}
              className={`w-9 h-9 flex-shrink-0 ${pixelSocialBtn}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "x" : "menu"}
                  initial={{ opacity: 0, rotate: -45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.15 }}
                >
                  {open ? (
                    <X size={17} strokeWidth={2} />
                  ) : (
                    <Menu size={17} strokeWidth={2} />
                  )}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
        {/* neon bottom line = scroll progress */}
        <div
          aria-hidden
          className="absolute bottom-0 inset-x-0 h-px bg-black/10 dark:bg-violet-500/25 pointer-events-none"
        />
        <div
          aria-hidden
          className="absolute bottom-0 left-0 h-[2px] pointer-events-none"
          style={{
            width: `${progress * 100}%`,
            background: "linear-gradient(90deg, #22d3ee, #d946ef 55%, #8b5cf6)",
            boxShadow:
              "0 0 10px 1px rgba(217,70,239,0.75), 0 0 24px 3px rgba(139,92,246,0.4)",
            transition: "width 120ms linear",
          }}
        />
      </div>

      {/* ─── MOBILE FULLSCREEN MENU ───────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="dark lg:hidden fixed inset-0 z-[60] flex flex-col overflow-hidden bg-white dark:bg-[#05010f] text-black dark:text-white"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <SidebarBackdrop />

            {/* Header */}
            <div className="relative z-10 shrink-0 flex items-center justify-between px-5 py-3 border-b border-black/10 dark:border-fuchsia-500/25 bg-white/70 dark:bg-black/30 backdrop-blur-sm">
              <Brand compact onClick={() => setOpen(false)} />
              <div className="flex items-center gap-3">
                <ThemeToggle />
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className={`w-9 h-9 ${pixelSocialBtn}`}
                >
                  <X size={17} strokeWidth={2} />
                </button>
              </div>
            </div>

            {/* Links */}
            <nav className="relative z-10 flex-1 min-h-0 px-5 pt-5 pb-4 space-y-2.5 overflow-y-auto">
              <LayoutGroup id="mobile-nav">
                {links.map(({ label, href, icon: Icon }, i) => (
                  <motion.div
                    key={label}
                    custom={i}
                    variants={mobileLinkVariants}
                    initial="hidden"
                    animate="visible"
                    className="relative"
                  >
                    <Link
                      href={href}
                      onClick={() => {
                        setActive(label);
                        setOpen(false);
                      }}
                      className={`${pixel.className} relative isolate flex items-center gap-4 px-5 py-3 text-lg font-semibold uppercase tracking-wide pix-frame pix-soft pix-bv pix-press bg-white dark:bg-black/50 ${
                        active === label
                          ? "text-white"
                          : "text-black/75 dark:text-white/80"
                      }`}
                    >
                      {active === label && (
                        <>
                          <motion.span
                            layoutId="mobile-active-glow"
                            className="absolute -inset-1 bg-fuchsia-500/30 dark:bg-fuchsia-500/40 blur-md"
                            style={{ zIndex: -2 }}
                            transition={springTransition}
                          />
                          <motion.span
                            layoutId="mobile-active-pill"
                            className="absolute inset-0 pix-fill bg-gradient-to-r from-violet-600 to-fuchsia-600"
                            style={{ zIndex: -1 }}
                            transition={springTransition}
                          />
                        </>
                      )}
                      <Icon
                        size={18}
                        strokeWidth={2}
                        className="relative z-10 flex-shrink-0"
                      />
                      <span className="relative z-10">{label}</span>
                      <span
                        className={`${press.className} relative z-10 ml-auto text-[9px] leading-none text-black/30 dark:text-white/30`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </LayoutGroup>
            </nav>

            {/* Socials */}
            <div className="relative z-10 shrink-0 px-5 py-5 border-t border-black/10 dark:border-fuchsia-500/25 bg-white/70 dark:bg-black/30 backdrop-blur-sm">
              <p
                className={`${pixel.className} text-[12px] text-violet-600 dark:text-fuchsia-300 uppercase tracking-widest mb-3`}
              >
                Find me on
              </p>
              <div className="flex items-center gap-4">
                {socials.map(({ icon: Icon, href, label }, i) => (
                  <motion.div
                    key={label}
                    custom={i}
                    variants={socialVariants}
                    initial="hidden"
                    animate="visible"
                  >
                    <Link
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className={`w-11 h-11 ${pixelSocialBtn}`}
                    >
                      <Icon size={17} />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
