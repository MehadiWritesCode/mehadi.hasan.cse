const SPRITES = {
  heart: [
    ".XX.XX.",
    "XXXXXXX",
    "XXXXXXX",
    ".XXXXX.",
    "..XXX..",
    "...X...",
  ],
  star: [
    "...X...",
    "..XXX..",
    "XXXXXXX",
    ".XXXXX.",
    "..XXX..",
    ".XX.XX.",
    ".X...X.",
  ],
  arrow: ["X..", "XX.", "XXX", "XX.", "X.."],
  arrowDown: ["XXXXX", ".XXX.", "..X.."],
} as const;

export type SpriteName = keyof typeof SPRITES;

export default function PixelSprite({
  name,
  size = 3,
  className = "",
}: {
  name: SpriteName;
  size?: number;
  className?: string;
}) {
  const rows = SPRITES[name];
  const w = rows[0].length;
  const h = rows.length;

  return (
    <svg
      width={w * size}
      height={h * size}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      {rows.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === "X" ? (
            <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />
          ) : null,
        ),
      )}
    </svg>
  );
}
