"use client";

import { useState } from "react";

/* ─── inline SVG icons (no extra dependency) ─────────────── */
function IconTrash() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={28}
      height={28}
    >
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
    </svg>
  );
}
function IconScale() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={28}
      height={28}
    >
      <line x1="12" y1="3" x2="12" y2="21" />
      <path d="M3 9l9-6 9 6" />
      <path d="M5 9l-2 6a4 4 0 008 0L9 9" />
      <path d="M15 9l-2 6a4 4 0 008 0L19 9" />
      <line x1="5" y1="21" x2="19" y2="21" />
    </svg>
  );
}
function IconFist() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      width={28}
      height={28}
    >
      <path d="M18 11V8a2 2 0 00-4 0v3" />
      <path d="M14 11V6a2 2 0 00-4 0v5" />
      <path d="M10 11V8a2 2 0 00-4 0v8a6 6 0 006 6h2a6 6 0 006-6v-3a2 2 0 00-4 0" />
    </svg>
  );
}

/* ─── types ─────────────────────────────────────────────── */
interface PeeveItem {
  id: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  desc: string;
  verdict: string;
  tag: string;
}

/* ─── data ───────────────────────────────────────────────── */
const peeves: PeeveItem[] = [
  {
    id: "litter",
    icon: <IconTrash />,
    title: "Littering",
    subtitle: "Aka. the bin is right there",
    desc: "The bin is a few steps away, yet the wrapper still ends up on the ground. Keeping public spaces clean takes two seconds and zero talent.",
    verdict: "My take: use the bin. It really is that simple.",
    tag: "public spaces",
  },
  {
    id: "bias",
    icon: <IconScale />,
    title: "Unfairness",
    subtitle: "Aka. rules that bend for some people",
    desc: "Same effort, same answer, different result, just because of who wrote it. Fair treatment should never depend on who you are.",
    verdict: "My take: judge the work, not the person.",
    tag: "fair play",
  },
  {
    id: "violence",
    icon: <IconFist />,
    title: "Hitting Children",
    subtitle: "Aka. no explanation makes this okay",
    desc: "Children learn from how adults handle anger. Patience and conversation teach far more than fear ever will.",
    verdict: "My take: talk, don't hit. Every child deserves to feel safe.",
    tag: "non-negotiable",
  },
];

/* ─── decorative mark ────────────────────────────────────── */
function SkullDeco({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <circle cx="32" cy="32" r="24" fill="currentColor" opacity=".08" />
      <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M22 33l7 7 13-15"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ─── card ───────────────────────────────────────────────── */
function PeeveCard({ item, index }: { item: PeeveItem; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const rotations = ["-rotate-1", "rotate-0", "rotate-1"];

  return (
    <div
      className={`group relative cursor-pointer ${rotations[index % 3]}`}
      style={{ perspective: "1000px" }}
      onClick={() => setFlipped((f) => !f)}
      onKeyDown={(e) => e.key === "Enter" && setFlipped((f) => !f)}
      tabIndex={0}
      role="button"
      aria-label={`${item.title} — click to see my take`}
    >
      {/* card flip wrapper */}
      <div
        className="relative w-full transition-all duration-700"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          minHeight: "340px",
        }}
      >
        {/* FRONT */}
        <div
          className="absolute inset-0 flex flex-col border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-900 shadow-[4px_4px_0px_#1c1917] dark:shadow-[4px_4px_0px_#000] p-6 rounded-sm"
          style={{ backfaceVisibility: "hidden" }}
        >
          {/* tag */}
          <span className="self-start mb-4 font-mono text-[10px] uppercase tracking-widest border border-stone-400 dark:border-stone-600 text-stone-500 dark:text-stone-400 px-2 py-0.5">
            #{item.tag}
          </span>

          {/* icon */}
          <div className="mb-4 text-stone-700 dark:text-stone-300 group-hover:scale-110 transition-transform duration-300">
            {item.icon}
          </div>

          {/* title */}
          <h3
            className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-50 leading-tight mb-1"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {item.title}
          </h3>
          <p className="font-mono text-[11px] text-stone-400 dark:text-stone-500 italic mb-4">
            {item.subtitle}
          </p>

          {/* desc */}
          <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed flex-1">
            {item.desc}
          </p>

          {/* flip hint */}
          <div className="mt-5 flex items-center gap-1.5 text-[11px] font-mono text-stone-400 dark:text-stone-500 group-hover:text-stone-600 dark:group-hover:text-stone-300 transition-colors">
            <span className="inline-block animate-bounce">↩</span>
            <span>flip for my take</span>
          </div>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center border border-stone-800 dark:border-stone-600 bg-stone-900 dark:bg-black text-[#faf8f4] shadow-[4px_4px_0px_#78716c] dark:shadow-[4px_4px_0px_#3f3f46] p-6 rounded-sm"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <SkullDeco className="w-16 h-16 text-stone-400 mb-5" />
          <p
            className="font-serif text-xl text-center leading-snug text-amber-100"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {item.verdict}
          </p>
          <div className="mt-6 h-px w-16 bg-stone-600" />
          <span className="mt-3 font-mono text-[10px] text-stone-500 uppercase tracking-widest">
            my take
          </span>
        </div>
      </div>
    </div>
  );
}

/* ─── main section ───────────────────────────────────────── */
export default function VillainOrigin() {
  return (
    <>
      {/* Google Fonts — Playfair Display + Fira Mono */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Fira+Mono:wght@400;500&display=swap');
      `}</style>

      <section
        id="villain"
        className="lg:ml-[240px] py-10 bg-white dark:bg-black border-t border-black/[0.06] dark:border-white/[0.08]"
      >
        {/* inner wrapper */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10">
          {/* ── header ── */}
          <div className="mb-14 relative">
            {/* decorative background text */}
            <span
              className="absolute -top-3 left-0 text-[clamp(60px,12vw,120px)] font-black text-stone-100 dark:text-stone-900 select-none pointer-events-none leading-none tracking-tighter"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              aria-hidden
            >
              PEEVES
            </span>

            <div className="relative z-10 pt-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-stone-400 dark:text-stone-500 border-b border-stone-300 dark:border-stone-700 pb-0.5">
                Pet Peeves
              </span>

              <h2
                className="mt-3 font-serif text-[clamp(2rem,5vw,3.5rem)] font-black text-stone-900 dark:text-stone-50 leading-[1.05] max-w-xl"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                Small things I
                <em className="not-italic text-stone-500 dark:text-stone-400">
                  {" "}
                  can&apos;t stand.
                </em>
              </h2>

              <p className="mt-4 max-w-lg text-stone-500 dark:text-stone-400 text-sm leading-relaxed">
                A few harmless pet peeves, just things I wish people would do
                better. Click each card to see my take.
              </p>

              {/* ornament line */}
              <div className="mt-6 flex items-center gap-3">
                <div className="h-px w-10 bg-stone-900 dark:bg-stone-100" />
                <SkullDeco className="w-6 h-6 text-stone-700 dark:text-stone-300" />
                <div className="h-px w-10 bg-stone-900 dark:bg-stone-100" />
              </div>
            </div>
          </div>

          {/* ── cards grid ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {peeves.map((item, i) => (
              <PeeveCard key={item.id} item={item} index={i} />
            ))}
          </div>

          {/* ── footer note ── */}
          <div className="mt-14 flex items-start gap-3 border-l-2 border-stone-300 dark:border-stone-700 pl-4">
            <p className="font-mono text-[11px] text-stone-400 dark:text-stone-500 italic leading-relaxed">
              &ldquo;Small things matter. A better world is built from small,
              everyday choices.&rdquo;
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
