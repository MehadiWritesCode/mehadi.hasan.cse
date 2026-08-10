import { Star } from "lucide-react";

export function getTagColor(tag: string): string {
  const t = tag.toLowerCase();
  if (
    ["python", "c", "javascript", "js", "typescript", "java"].some((k) =>
      t.includes(k),
    )
  )
    return "bg-yellow-50 dark:bg-yellow-400/10 border-yellow-200 dark:border-yellow-400/30 text-yellow-900 dark:text-yellow-300";
  if (
    ["react", "nextjs", "next.js", "html", "css", "tailwind", "framer"].some(
      (k) => t.includes(k),
    )
  )
    return "bg-blue-50 dark:bg-blue-400/10 border-blue-200 dark:border-blue-400/30 text-blue-800 dark:text-blue-300";
  if (
    ["supabase", "postgresql", "mongodb", "mysql", "redis"].some((k) =>
      t.includes(k),
    )
  )
    return "bg-green-50 dark:bg-green-400/10 border-green-200 dark:border-green-400/30 text-green-800 dark:text-green-300";
  if (
    ["vercel", "netlify", "render", "cloudflare", "docker"].some((k) =>
      t.includes(k),
    )
  )
    return "bg-purple-50 dark:bg-purple-400/10 border-purple-200 dark:border-purple-400/30 text-purple-800 dark:text-purple-300";
  if (
    ["oauth", "jwt", "auth", "bcrypt", "security", "cyber"].some((k) =>
      t.includes(k),
    )
  )
    return "bg-red-50 dark:bg-red-400/10 border-red-200 dark:border-red-400/30 text-red-800 dark:text-red-300";
  if (
    ["api", "rest", "graphql", "expressjs", "node"].some((k) => t.includes(k))
  )
    return "bg-orange-50 dark:bg-orange-400/10 border-orange-200 dark:border-orange-400/30 text-orange-800 dark:text-orange-300";
  if (
    ["cloudinary", "resend", "stripe", "gemini", "openai"].some((k) =>
      t.includes(k),
    )
  )
    return "bg-pink-50 dark:bg-pink-400/10 border-pink-200 dark:border-pink-400/30 text-pink-800 dark:text-pink-300";
  return "bg-slate-50 dark:bg-slate-400/10 border-slate-200 dark:border-slate-400/30 text-slate-600 dark:text-slate-300";
}

export function StarRating({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={11}
          className={
            i < count
              ? "fill-amber-400 text-amber-400"
              : "fill-black/[0.06] text-black/[0.06] dark:fill-white/[0.1] dark:text-white/[0.1]"
          }
        />
      ))}
    </div>
  );
}

export function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}
