"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="w-8 h-8 flex-shrink-0" />;

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle dark mode"
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="w-8 h-8 flex-shrink-0 flex items-center justify-center pix-frame pix-soft pix-bv pix-hot pix-amber pix-press bg-white dark:bg-black text-black dark:text-white outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
    >
      {isDark ? (
        <Sun size={15} strokeWidth={2.5} />
      ) : (
        <Moon size={15} strokeWidth={2.5} />
      )}
    </button>
  );
}
