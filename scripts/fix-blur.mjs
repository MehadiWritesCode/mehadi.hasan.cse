// Run from project root:  node fix-blur.mjs
// Removes backdrop-blur/backdrop-saturate and makes the translucent
// backgrounds a bit more solid so the look stays the same.
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join } from "node:path";

const roots = ["app", "components", "ui"];
const bump = [
  [/bg-black\/70/g, "bg-black/85"],
  [/bg-black\/55/g, "bg-black/80"],
  [/bg-\[#12041f\]\/(50|55)/g, "bg-[#12041f]/80"],
  [/bg-\[#0b1252\]\/(35|40|45)/g, "bg-[#0b1252]/75"],
  [/bg-\[#05010f\]\/(45|55)/g, "bg-[#05010f]/85"],
];
const strip =
  /\s*backdrop-(blur(-\[[^\]]*\]|-(sm|md|lg|xl|2xl|3xl))?|saturate-\d+)/g;

function walk(dir) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".tsx")) fix(p);
  }
}
function fix(file) {
  const src = readFileSync(file, "utf8");
  const out = src
    .split("\n")
    .map((line) => {
      if (!/backdrop-(blur|saturate)/.test(line)) return line;
      let l = line.replace(strip, "");
      for (const [re, to] of bump) l = l.replace(re, to);
      return l;
    })
    .join("\n");
  if (out !== src) {
    writeFileSync(file, out);
    console.log("fixed", file);
  }
}
roots.forEach(walk);
