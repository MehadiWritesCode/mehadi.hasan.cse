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

// components/shared/MedievalScene.tsx
// "Night on the ramparts": a big cratered moon with drifting clouds, a
// fortress on a distant crag, and a foreground battlement wall with flickering
// torches and a waving banner. Bats cross the sky, stars fall, and one bat
// chases your cursor (or flutters around on its own).
// Scrolls with its section, pauses off-screen, respects reduced motion.

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { STARS_DIM, STARS_BRIGHT } from "./CyberCity";

const FILL = "absolute inset-0";

const par = (x: number, y: number): CSSProperties => ({
  transform: `translate3d(calc(var(--px, 0) * ${x}px), calc(var(--py, 0) * ${y}px), 0)`,
  transition: "transform 260ms ease-out",
  willChange: "transform",
});
const Par = ({
  x,
  y,
  children,
}: {
  x: number;
  y: number;
  children: ReactNode;
}) => (
  <div className="absolute -inset-8" style={par(x, y)}>
    {children}
  </div>
);

const SHOOT = [
  { t: "5%", l: "70%", d: 8, dl: 1 },
  { t: "12%", l: "42%", d: 10, dl: 4.5 },
  { t: "3%", l: "90%", d: 9, dl: 7 },
  { t: "18%", l: "24%", d: 12, dl: 9.5 },
];

// bats crossing the sky: top %, seconds per crossing, delay, size, direction
const BATS = [
  { t: "16%", d: 22, dl: 0, s: 26, r: false },
  { t: "26%", d: 30, dl: -11, s: 20, r: true },
  { t: "11%", d: 36, dl: -20, s: 16, r: false },
];

const MERLONS = Array.from({ length: 41 }, (_, i) => i * 40 + 6);
const TORCHES = [260, 1340];
const WINDOWS: [number, number, number][] = [
  [1254, 380, 1],
  [1330, 410, 2],
  [1198, 420, 3],
  [1262, 300, 2],
  [1210, 450, 1],
];

function Bat({ size }: { size: number }) {
  return (
    <svg
      viewBox="0 0 24 12"
      width={size}
      height={size / 2}
      className="ms-flap block"
    >
      <path
        d="M12 5 Q9 0 0 2 Q4 4 5 8 Q8 5 12 9 Q16 5 19 8 Q20 4 24 2 Q15 0 12 5Z"
        fill="#05010f"
        stroke="#a78bfa"
        strokeOpacity="0.55"
        strokeWidth="0.6"
      />
    </svg>
  );
}

export function MedievalScene() {
  const rootRef = useRef<HTMLDivElement>(null);
  const fxRef = useRef<HTMLDivElement>(null);
  const batRef = useRef<HTMLDivElement>(null);
  const flipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    const fx = fxRef.current;
    if (!el || !fx) return;
    const section = el.parentElement;

    let visible = true;
    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([en]) => {
              visible = en.isIntersecting;
              el.classList.toggle("ms-paused", !visible);
            },
            { rootMargin: "120px" },
          )
        : null;
    io?.observe(el);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => io?.disconnect();
    }

    let mouse: { x: number; y: number } | null = null;
    let last: PointerEvent | null = null;
    let raf = 0;
    const apply = () => {
      raf = 0;
      if (!last) return;
      const r = el.getBoundingClientRect();
      const x = last.clientX - r.left;
      const y = last.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) {
        mouse = null;
        return;
      }
      mouse = { x, y };
      el.style.setProperty("--px", ((x / r.width - 0.5) * 2).toFixed(3));
      el.style.setProperty("--py", ((y / r.height - 0.5) * 2).toFixed(3));
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      mouse = null;
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
    };

    // click / tap: a star falls from where you clicked
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("a,button,input,textarea,select"))
        return;
      const r = el.getBoundingClientRect();
      const n = document.createElement("div");
      n.className = "ms-cstar";
      n.style.cssText = `left:${e.clientX - r.left}px;top:${e.clientY - r.top}px`;
      fx.appendChild(n);
      setTimeout(() => n.remove(), 1100);
    };

    // the chasing bat
    const bat = batRef.current;
    const flip = flipRef.current;
    let bx = 0;
    let by = 0;
    let started = false;
    let raf2 = 0;
    const loop = (t: number) => {
      raf2 = requestAnimationFrame(loop);
      if (!bat || !flip || !visible || document.hidden) return;
      const r = el.getBoundingClientRect();
      let tx: number;
      let ty: number;
      if (mouse) {
        tx = mouse.x + 18 * Math.sin(t * 0.004);
        ty = mouse.y - 24 + 10 * Math.sin(t * 0.007);
      } else {
        const top = Math.max(0, -r.top) + 90;
        const bottom = Math.min(r.height, window.innerHeight - r.top) - 140;
        const mid = (top + bottom) / 2;
        const amp = Math.max(0, (bottom - top) / 2) * 0.8;
        tx = r.width * (0.5 + 0.42 * Math.sin(t * 0.00031));
        ty = mid + amp * Math.sin(t * 0.00053 + 0.8) + 14 * Math.sin(t * 0.006);
      }
      if (!started) {
        bx = tx;
        by = ty;
        started = true;
        bat.style.opacity = "1";
      }
      const dx = tx - bx;
      bx += dx * 0.06;
      by += (ty - by) * 0.06;
      if (Math.abs(dx) > 1.5)
        flip.style.transform = `scaleX(${dx > 0 ? 1 : -1})`;
      bat.style.transform = `translate3d(${(bx - 22).toFixed(1)}px, ${(by - 11).toFixed(1)}px, 0)`;
    };
    raf2 = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    section?.addEventListener("pointerleave", onLeave);
    section?.addEventListener("pointerdown", onDown);
    return () => {
      io?.disconnect();
      if (raf) cancelAnimationFrame(raf);
      cancelAnimationFrame(raf2);
      window.removeEventListener("pointermove", onMove);
      section?.removeEventListener("pointerleave", onLeave);
      section?.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="absolute inset-0 overflow-hidden pointer-events-none bg-[#02000a]"
    >
      <style>{CSS}</style>

      {/* sky */}
      <div
        className={FILL}
        style={{
          background:
            "linear-gradient(to bottom, #02000a 0%, #0b0a2c 38%, #2a1245 68%, #5a2250 100%)",
        }}
      />

      {/* stars + moon */}
      <Par x={-4} y={-2}>
        <div
          className="ms-twinkle absolute top-0 left-0 w-px h-px"
          style={{ boxShadow: STARS_DIM }}
        />
        <div
          className="absolute top-0 left-0 w-[2px] h-[2px] pix-blink"
          style={{ boxShadow: STARS_BRIGHT }}
        />
      </Par>
      <Par x={-9} y={-5}>
        <div className="absolute right-[8%] top-[6%] w-[clamp(150px,22vw,300px)] aspect-square">
          <div
            className="ms-moon absolute -inset-[35%] rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(253,230,138,0.38), transparent 62%)",
            }}
          />
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 30% 34%, rgba(120,100,60,0.35) 0 7%, transparent 8%), radial-gradient(circle at 64% 24%, rgba(120,100,60,0.28) 0 5%, transparent 6%), radial-gradient(circle at 56% 62%, rgba(120,100,60,0.32) 0 9%, transparent 10%), radial-gradient(circle at 24% 72%, rgba(120,100,60,0.26) 0 4%, transparent 5%), radial-gradient(circle at 36% 30%, #fffdf0, #f5e9b8 55%, #d6c486 100%)",
              boxShadow: "0 0 60px 14px rgba(253,230,138,0.28)",
            }}
          />
        </div>
        {/* clouds drifting across the moon */}
        <div
          className="ms-cloud absolute top-[11%] left-0 w-[34vw] h-[60px] rounded-full blur-2xl"
          style={{
            background: "rgba(32,20,74,0.85)",
            animationDuration: "70s",
          }}
        />
        <div
          className="ms-cloud absolute top-[22%] left-0 w-[26vw] h-[44px] rounded-full blur-2xl"
          style={{
            background: "rgba(32,20,74,0.75)",
            animationDuration: "95s",
            animationDelay: "-40s",
          }}
        />
      </Par>

      {/* far mountains + fortress on a crag */}
      <Par x={-13} y={-4}>
        <div className="absolute inset-x-0 bottom-0 h-[clamp(380px,64%,680px)]">
          <svg
            viewBox="0 0 1600 700"
            preserveAspectRatio="xMidYMax slice"
            className={FILL + " w-full h-full"}
          >
            <defs>
              <linearGradient id="ms-c" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#26104f" />
                <stop offset="1" stopColor="#0a0220" />
              </linearGradient>
            </defs>
            <path
              d="M0 520 L180 430 L330 500 L520 400 L700 520 L900 460 L1100 540 L1300 430 L1480 520 L1600 480 V700 H0Z"
              fill="#12082e"
            />
            <g
              fill="url(#ms-c)"
              stroke="#a78bfa"
              strokeOpacity="0.4"
              strokeWidth="1.5"
            >
              <rect x="1170" y="440" width="210" height="44" />
              <rect x="1232" y="330" width="70" height="140" />
              <rect x="1310" y="370" width="56" height="100" />
              <rect x="1180" y="390" width="56" height="80" />
              <polygon points="1222,330 1267,250 1312,330" />
              <polygon points="1304,370 1338,310 1372,370" />
              <polygon points="1174,390 1208,335 1242,390" />
            </g>
            <line
              x1="1267"
              y1="250"
              x2="1267"
              y2="226"
              stroke="#fff"
              strokeOpacity="0.55"
            />
            {WINDOWS.map(([x, y, k], i) => (
              <rect
                key={i}
                x={x}
                y={y}
                width="7"
                height="11"
                fill="#fbbf24"
                className="ms-wink"
                style={{
                  animationDelay: `${-k * 1.1}s`,
                  animationDuration: `${1.8 + k * 0.9}s`,
                }}
              />
            ))}
            <path
              d="M0 600 Q400 540 800 590 T1600 570 V700 H0Z"
              fill="#0a0320"
            />
          </svg>
        </div>
      </Par>

      <div
        className="ms-fog absolute -inset-x-[10%] bottom-[14%] h-[18%] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at 30% 60%, rgba(167,139,250,0.30), transparent 55%), radial-gradient(ellipse at 78% 55%, rgba(251,146,60,0.22), transparent 55%)",
        }}
      />

      {/* foreground ramparts: wall, torches, banner */}
      <Par x={-18} y={-4}>
        <div className="absolute inset-x-0 bottom-0 h-[clamp(160px,30vh,300px)]">
          <svg
            viewBox="0 -100 1600 300"
            preserveAspectRatio="xMidYMax slice"
            className={FILL + " w-full h-full"}
          >
            <defs>
              <linearGradient id="ms-wall" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1d1038" />
                <stop offset="1" stopColor="#07010f" />
              </linearGradient>
              <pattern
                id="ms-brick"
                width="40"
                height="20"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M0 0H40M0 10H40M20 0V10M0 10V20"
                  stroke="#000"
                  strokeOpacity="0.35"
                  fill="none"
                />
              </pattern>
              <radialGradient id="ms-glow">
                <stop offset="0" stopColor="#fb923c" stopOpacity="0.6" />
                <stop offset="1" stopColor="#fb923c" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* banner on a pole */}
            <rect x="798" y="-90" width="4" height="124" fill="#3b2a1a" />
            <polygon
              points="802,-86 866,-76 842,-60 866,-44 802,-34"
              fill="#7c3aed"
              stroke="#c4b5fd"
              strokeOpacity="0.5"
              className="ms-wave"
            />
            <rect
              x="826"
              y="-67"
              width="8"
              height="8"
              fill="#fcd34d"
              transform="rotate(45 830 -63)"
            />
            {/* wall */}
            <g
              fill="url(#ms-wall)"
              stroke="#a78bfa"
              strokeOpacity="0.35"
              strokeWidth="1.5"
            >
              {MERLONS.map((x) => (
                <rect key={x} x={x} y="30" width="28" height="34" />
              ))}
              <rect x="0" y="62" width="1600" height="140" />
            </g>
            <rect
              x="0"
              y="62"
              width="1600"
              height="140"
              fill="url(#ms-brick)"
            />
            {/* torches */}
            {TORCHES.map((x) => (
              <g key={x}>
                <circle
                  cx={x}
                  cy="80"
                  r="110"
                  fill="url(#ms-glow)"
                  className="ms-glow"
                />
                <rect x={x - 3} y="92" width="6" height="30" fill="#3b2a1a" />
                <rect x={x - 9} y="86" width="18" height="8" fill="#52381f" />
                <path
                  d={`M${x - 7} 86 Q${x - 10} 66 ${x} 48 Q${x + 10} 66 ${x + 7} 86Z`}
                  fill="#f97316"
                  className="ms-flame"
                />
                <path
                  d={`M${x - 3.5} 86 Q${x - 5} 72 ${x} 62 Q${x + 5} 72 ${x + 3.5} 86Z`}
                  fill="#fde68a"
                  className="ms-flame ms-flame2"
                />
              </g>
            ))}
          </svg>
        </div>
      </Par>

      {/* veil keeps the content readable, scanlines + vignette match the Hero */}
      <div className={FILL} style={{ background: "rgba(2,0,10,0.5)" }} />

      {/* sky life (above the veil so it stays bright) */}
      {SHOOT.map((s, i) => (
        <div
          key={i}
          className="ms-shoot absolute w-[120px] h-[2px]"
          style={
            {
              top: s.t,
              left: s.l,
              opacity: 0,
              background: "linear-gradient(90deg, #ffffff, transparent)",
              boxShadow: "0 0 10px 2px rgba(255,255,255,0.85)",
              "--d": `${s.d}s`,
              "--dl": `${s.dl}s`,
            } as CSSProperties
          }
        />
      ))}
      {BATS.map((b, i) => (
        <div key={i} className="absolute left-0" style={{ top: b.t }}>
          <div
            className={b.r ? "ms-cross-r" : "ms-cross"}
            style={{ animationDuration: `${b.d}s`, animationDelay: `${b.dl}s` }}
          >
            <div className="ms-bob" style={{ animationDelay: `${-i * 0.7}s` }}>
              <div style={{ transform: b.r ? "scaleX(-1)" : undefined }}>
                <Bat size={b.s} />
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* the bat that chases the cursor */}
      <div
        ref={batRef}
        className="absolute left-0 top-0 opacity-0 transition-opacity duration-700 will-change-transform"
      >
        <div ref={flipRef}>
          <Bat size={44} />
        </div>
      </div>

      <div
        className={FILL}
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.14) 0px, rgba(0,0,0,0.14) 1px, transparent 1px, transparent 3px)",
        }}
      />
      <div
        className={FILL}
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.6) 100%)",
        }}
      />

      {/* click effects are appended here */}
      <div ref={fxRef} className={FILL} />
    </div>
  );
}

const CSS = `
  @keyframes ms-twinkle { 0%,100%{opacity:.5} 50%{opacity:1} }
  @keyframes ms-moon  { 0%,100%{opacity:.75} 50%{opacity:1} }
  @keyframes ms-cloud { from{transform:translateX(-40vw)} to{transform:translateX(130vw)} }
  @keyframes ms-fog   { from{transform:translateX(-6%)} to{transform:translateX(6%)} }
  @keyframes ms-wink  { 0%,100%{opacity:.95} 50%{opacity:.15} }
  @keyframes ms-flame { 0%,100%{transform:scale(1,1)} 25%{transform:scale(.88,1.14)} 50%{transform:scale(1.1,.9)} 75%{transform:scale(.94,1.08)} }
  @keyframes ms-glow  { 0%,100%{opacity:.65} 30%{opacity:1} 60%{opacity:.8} }
  @keyframes ms-wave  { 0%,100%{transform:skewY(0deg) scaleX(1)} 50%{transform:skewY(7deg) scaleX(.9)} }
  @keyframes ms-flap  { 0%,100%{transform:scaleY(1)} 50%{transform:scaleY(.25)} }
  @keyframes ms-cross   { from{transform:translateX(-8vw)} to{transform:translateX(108vw)} }
  @keyframes ms-cross-r { from{transform:translateX(108vw)} to{transform:translateX(-8vw)} }
  @keyframes ms-bob   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-22px)} }
  @keyframes ms-shoot {
    0%   { opacity:0; transform:translate(0,0) rotate(-30deg); }
    1.5% { opacity:1; }
    12%  { opacity:0; transform:translate(-460px,266px) rotate(-30deg); }
    100% { opacity:0; transform:translate(-460px,266px) rotate(-30deg); }
  }
  @keyframes ms-cstar { from{opacity:1;transform:translate(0,0) rotate(-30deg)} to{opacity:0;transform:translate(-360px,208px) rotate(-30deg)} }
  .ms-twinkle { animation: ms-twinkle 4s ease-in-out infinite; }
  .ms-moon  { animation: ms-moon 8s ease-in-out infinite; }
  .ms-cloud { animation: ms-cloud 70s linear infinite; }
  .ms-fog   { animation: ms-fog 24s ease-in-out infinite alternate; }
  .ms-wink  { animation: ms-wink 3s ease-in-out infinite; }
  .ms-flame { transform-box: fill-box; transform-origin: 50% 100%; animation: ms-flame .5s ease-in-out infinite; }
  .ms-flame2 { animation-duration: .35s; animation-delay: -.1s; }
  .ms-glow  { animation: ms-glow .9s ease-in-out infinite; }
  .ms-wave  { transform-box: fill-box; transform-origin: 0 50%; animation: ms-wave 2.6s ease-in-out infinite; }
  .ms-flap  { animation: ms-flap .3s ease-in-out infinite; }
  .ms-cross   { animation: ms-cross 26s linear infinite; }
  .ms-cross-r { animation: ms-cross-r 26s linear infinite; }
  .ms-bob   { animation: ms-bob 2.2s ease-in-out infinite; }
  .ms-shoot { animation: ms-shoot var(--d) linear var(--dl) infinite; }
  .ms-cstar { position:absolute; width:120px; height:2px; pointer-events:none;
              background:linear-gradient(90deg,#fff,transparent); box-shadow:0 0 10px 2px rgba(255,255,255,.85);
              animation: ms-cstar 1s ease-out forwards; }
  .ms-paused, .ms-paused * { animation-play-state: paused !important; }
  @media (prefers-reduced-motion: reduce) {
    .ms-twinkle,.ms-moon,.ms-cloud,.ms-fog,.ms-wink,.ms-flame,.ms-glow,.ms-wave,.ms-flap,
    .ms-cross,.ms-cross-r,.ms-bob,.ms-shoot { animation: none; }
    .ms-shoot, .ms-cross, .ms-cross-r { display: none; }
  }
`;
