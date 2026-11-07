"use client";

import { useEffect, useState } from "react";

/** Thin pixel-style bar at the very top that fills as you scroll the page. */
export default function ReadingProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPct(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-1 z-[70] bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-violet-600"
        style={{
          width: `${pct}%`,
          boxShadow: "0 2px 0 0 #fcd34d",
        }}
      />
    </div>
  );
}
