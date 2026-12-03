// Copies Pip's animations from the Sloomo app, dressed like the screenshots (starry pyjamas, periwinkle cap).
//   node scripts/sloomo-pip.mjs <Sloomo>/app/Sloomo/Resources/Sloth
// The app dresses Pip at run time (SlothView.applyPyjamas); the files themselves are bare fur. See docs/SLOOMO_ART_SWAP.md.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MOODS = ["sleepy", "liedown", "sleeping", "wakeup", "waving"]; // = PipMood in src/components/sloomo/pip.tsx
const PYJAMAS = { PyjamaFill: [0x3d4a8a, 100], PyjamaStars: [0xf6ca79, 100], PyjamaDots: [0xffffff, 0], PyjamaTrim: [0xfff3e0, 100] };

const src = process.argv[2];
if (!src) throw new Error("usage: node scripts/sloomo-pip.mjs <folder with sloth-*.json>");
const out = join(dirname(fileURLToPath(import.meta.url)), "../public/sloomo/pip");
mkdirSync(out, { recursive: true });

const rgb = (h) => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255, 1].map((v) => +v.toFixed(4));
function dress(node) {
  if (Array.isArray(node)) return node.reduce((n, v) => n + dress(v), 0);
  if (!node || typeof node !== "object") return 0;
  let hits = 0;
  if (node.ty === "fl" && PYJAMAS[node.nm]) {
    const [colour, opacity] = PYJAMAS[node.nm];
    node.c = { a: 0, k: rgb(colour) };
    node.o = { a: 0, k: opacity };
    hits = 1;
  }
  return Object.values(node).reduce((n, v) => n + dress(v), hits);
}
for (const mood of MOODS) {
  const anim = JSON.parse(readFileSync(join(src, `sloth-${mood}.json`), "utf8"));
  const hits = dress(anim);
  const json = JSON.stringify(anim);
  writeFileSync(join(out, `${mood}.json`), json);
  console.log(`${mood}: ${Math.round(json.length / 1024)} KB, ${hits} pyjama parts coloured`);
}
