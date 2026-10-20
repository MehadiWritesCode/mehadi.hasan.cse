"use client";

// components/Hobbies.tsx

import { useSyncExternalStore, type ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Film, Gamepad2, Compass, BookOpen } from "lucide-react";
import { itemVariants } from "@/ui/animation";

/* ── Data (edit freely) ─────────────────────────────────────────────────── */
type Item = { label: string; sub?: string };

const MOVIES: Item[] = [
  { label: "Fantasy", sub: "Favourite genre" },
  { label: "Gothic Horror", sub: "Dark atmosphere" },
  { label: "Sci-Fi", sub: "Mind-bending" },
  { label: "Animated", sub: "Art direction" },
  { label: "Web Series", sub: "Binge-worthy" },
];

const GAMES: Item[] = [
  { label: "Free Fire", sub: "Battle Royale" },
  { label: "Call of Duty: Mobile", sub: "FPS" },
  { label: "MLBB", sub: "MOBA" },
  { label: "League of Legends", sub: "MOBA" },
  { label: "Clash of Clans", sub: "Strategy" },
  { label: "Clash Royale", sub: "Card Battler" },
  { label: "FC Mobile", sub: "Football" },
  { label: "eFootball", sub: "Football" },
];

// Placeholder tour themes — replace with real places you've been.
const TOURS: Item[] = [
  { label: "Hills & Forests", sub: "Nature" },
  { label: "Rivers & Sea", sub: "Water" },
  { label: "Old Cities", sub: "History" },
  { label: "Local Food", sub: "Culture" },
];

const PSYCHOLOGY: Item[] = [
  { label: "The Laws of Human Nature", sub: "Psychology" },
  { label: "Influence", sub: "Persuasion" },
  { label: "The 48 Laws of Power", sub: "Dark psychology" },
  { label: "The Gift of Fear", sub: "Intuition" },
  { label: "Thinking, Fast and Slow", sub: "Cognitive science" },
];

const UNIVERSAL: Item[] = [
  { label: "A Brief History of Time", sub: "Cosmology" },
  { label: "Manufacturing Consent", sub: "Media & power" },
  { label: "The Dictator's Handbook", sub: "Political science" },
];

/* ── Motion ─────────────────────────────────────────────────────────────── */
const reducedItem: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
};

/* ── Small pieces ───────────────────────────────────────────────────────── */
function IconBox({
  children,
  featured = false,
}: {
  children: ReactNode;
  featured?: boolean;
}) {
  return (
    <div
      className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${
        featured
          ? "border-white/15 text-white/70 group-hover:text-white group-hover:border-white/30"
          : "border-black/[0.08] dark:border-white/[0.12] text-black/60 dark:text-white/60 group-hover:text-black dark:group-hover:text-white group-hover:border-black/25 dark:group-hover:border-white/30"
      }`}
    >
      {children}
    </div>
  );
}

function CardHeader({
  icon,
  title,
  tag,
  index,
  featured = false,
}: {
  icon: ReactNode;
  title: string;
  tag: string;
  index: string;
  featured?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex items-center gap-3">
        <IconBox featured={featured}>{icon}</IconBox>
        <div>
          <h3
            className={`text-[15px] font-semibold leading-none ${
              featured ? "text-white" : "text-black dark:text-white"
            }`}
          >
            {title}
          </h3>
          <span
            className={`text-[10px] uppercase tracking-[0.18em] font-medium mt-1.5 block ${
              featured ? "text-white/45" : "text-black/45 dark:text-white/45"
            }`}
          >
            {tag}
          </span>
        </div>
      </div>
      <span
        className={`font-mono-custom text-[11px] tracking-widest ${
          featured ? "text-white/25" : "text-black/20 dark:text-white/25"
        }`}
      >
        {index}
      </span>
    </div>
  );
}

function ItemRow({
  item,
  featured = false,
  n,
}: {
  item: Item;
  featured?: boolean;
  n?: number;
}) {
  return (
    <li
      className={`flex items-center justify-between gap-3 py-2.5 border-b last:border-b-0 ${
        featured
          ? "border-white/[0.08]"
          : "border-black/[0.06] dark:border-white/[0.08]"
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        {n !== undefined ? (
          <span
            className={`font-mono-custom text-[10px] w-4 flex-shrink-0 ${
              featured ? "text-white/30" : "text-black/25 dark:text-white/30"
            }`}
          >
            {String(n).padStart(2, "0")}
          </span>
        ) : (
          <span
            className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
              featured ? "bg-white/40" : "bg-black/35 dark:bg-white/40"
            }`}
          />
        )}
        <span
          className={`text-[13.5px] font-medium truncate ${
            featured ? "text-white/90" : "text-black/80 dark:text-white/85"
          }`}
        >
          {item.label}
        </span>
      </div>
      {item.sub && (
        <span
          className={`text-[10px] uppercase tracking-[0.12em] font-medium flex-shrink-0 ${
            featured ? "text-white/40" : "text-black/40 dark:text-white/40"
          }`}
        >
          {item.sub}
        </span>
      )}
    </li>
  );
}

function Card({
  children,
  variants,
  className = "",
  featured = false,
}: {
  children: ReactNode;
  variants: Variants;
  className?: string;
  featured?: boolean;
}) {
  return (
    <motion.div
      variants={variants}
      className={`group rounded-2xl border p-7 flex flex-col gap-5 transition-all duration-300 hover:-translate-y-0.5 ${
        featured
          ? "bg-black dark:bg-white/[0.08] border-black dark:border-white/[0.15] text-white hover:shadow-lg"
          : "bg-white dark:bg-white/[0.04] border-black/[0.08] dark:border-white/[0.1] hover:border-black/25 dark:hover:border-white/25 hover:shadow-sm"
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* ── Section ────────────────────────────────────────────────────────────── */
export default function Hobbies() {
  const prefersReduced = useReducedMotion();
  // false on server and on the first client render, true afterwards —
  // keeps the initial markup identical so hydration doesn't mismatch.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const item = mounted && prefersReduced ? reducedItem : itemVariants;

  return (
    <section
      id="hobbies-content"
      className="lg:ml-[240px] py-10 bg-white dark:bg-black border-t border-black/[0.06] dark:border-white/[0.08]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-16">
        {/* Label */}
        <motion.div variants={item} className="flex items-center gap-4 mb-16">
          <span className="font-mono-custom text-[11px] text-black/30 dark:text-white/30 uppercase tracking-[0.25em]">
            05 — Hobbies
          </span>
          <div className="flex-1 h-px bg-black/[0.07] dark:bg-white/[0.08]" />
        </motion.div>

        {/* Heading */}
        <motion.div variants={item} className="mb-12">
          <h2 className="font-display font-semibold text-[clamp(1.9rem,3.5vw,2.8rem)] text-black dark:text-white leading-[1.15]">
            When I&apos;m not coding
          </h2>
          <p className="text-black/55 dark:text-white/55 mt-3 text-base max-w-lg leading-relaxed">
            A developer is more than their stack. Stories, games, new places and
            big ideas — this is what keeps me curious outside the editor.
          </p>
        </motion.div>

        <div className="flex flex-col gap-4">
          {/* Row 1 — Movies + Games */}
          <div className="grid lg:grid-cols-[1.25fr_1fr] gap-4">
            <Card variants={item}>
              <CardHeader
                icon={<Film size={18} strokeWidth={1.6} />}
                title="Movies & Series"
                tag="Cinephile"
                index="01"
              />
              <p className="text-[13px] text-black/50 dark:text-white/50 leading-relaxed">
                I go for worlds with their own rules — fantasy first, then
                gothic dread, mind-bending sci-fi and animation with real art
                direction.
              </p>
              <ul>
                {MOVIES.map((m) => (
                  <ItemRow key={m.label} item={m} />
                ))}
              </ul>
            </Card>

            <Card variants={item} featured>
              <CardHeader
                icon={<Gamepad2 size={18} strokeWidth={1.6} />}
                title="Video Games"
                tag="Gamer"
                index="02"
                featured
              />
              <p className="text-[13px] text-white/50 leading-relaxed">
                Fast decisions, team calls and clutch moments — competitive
                games are my way to train focus under pressure.
              </p>
              <ul>
                {GAMES.map((g) => (
                  <ItemRow key={g.label} item={g} featured />
                ))}
              </ul>
            </Card>
          </div>

          {/* Row 2 — Tours */}
          <Card variants={item}>
            <CardHeader
              icon={<Compass size={18} strokeWidth={1.6} />}
              title="Tours & Travel"
              tag="Explorer"
              index="03"
            />
            <div className="grid md:grid-cols-[1fr_1fr] gap-x-10 gap-y-4 items-start">
              <p className="text-[13px] text-black/50 dark:text-white/50 leading-relaxed">
                Nothing resets my head like a new place. Roads, rivers, hills
                and street food — travelling gives me stories no screen can.
              </p>
              <div className="flex flex-wrap gap-2">
                {TOURS.map((t) => (
                  <span
                    key={t.label}
                    className="inline-flex items-center gap-2 rounded-full border border-black/[0.1] dark:border-white/[0.15] px-3.5 py-1.5 text-[12px] font-medium text-black/75 dark:text-white/75 hover:border-black/30 dark:hover:border-white/30 hover:text-black dark:hover:text-white transition-colors duration-200"
                  >
                    {t.label}
                    <span className="text-[9px] uppercase tracking-[0.14em] text-black/35 dark:text-white/35">
                      {t.sub}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </Card>

          {/* Row 3 — Books */}
          <Card variants={item}>
            <CardHeader
              icon={<BookOpen size={18} strokeWidth={1.6} />}
              title="Books & Reading"
              tag="Reader"
              index="04"
            />
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
              <div>
                <p className="font-mono-custom text-[10px] uppercase tracking-[0.22em] text-black/35 dark:text-white/35 mb-1">
                  Psychology
                </p>
                <ul>
                  {PSYCHOLOGY.map((b, i) => (
                    <ItemRow key={b.label} item={b} n={i + 1} />
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono-custom text-[10px] uppercase tracking-[0.22em] text-black/35 dark:text-white/35 mb-1">
                  Universal &amp; Big Ideas
                </p>
                <ul>
                  {UNIVERSAL.map((b, i) => (
                    <ItemRow key={b.label} item={b} n={i + 1} />
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </div>

        {/* Bottom note */}
        <motion.div
          variants={item}
          className="mt-10 border border-black/[0.07] dark:border-white/[0.1] rounded-2xl px-7 py-5"
        >
          <p className="text-[13px] text-black/60 dark:text-white/60 leading-relaxed">
            Gaming sharpens my decisions under pressure, cinema feeds my
            creative side, travel widens my view, and books on the mind and the
            universe help me understand people and systems — all of it ends up
            in the software I build.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
