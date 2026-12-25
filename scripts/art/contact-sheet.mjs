/**
 * Builds a quick visual contact sheet from draft renders for review.
 *
 *   node scripts/art/contact-sheet.mjs [name ...]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const RENDERS = path.join(path.dirname(fileURLToPath(import.meta.url)), "renders");
const args = process.argv.slice(2);
const final = args.includes("--final");
const names = args.filter((a) => !a.startsWith("--"));
const files = names.length
  ? names.map((n) => (n.endsWith(".png") ? n : `${final ? "" : "draft-"}${n}.png`))
  : fs
      .readdirSync(RENDERS)
      .filter((f) => f.endsWith(".png") && (final ? !f.startsWith("draft-") && !f.startsWith("sheet") : f.startsWith("draft-")))
      .sort();

const cellW = 440;
const cellH = 330;
const labelH = 24;
const gap = 12;
const cols = 4;
const rows = Math.ceil(files.length / cols);
const W = cols * cellW + (cols + 1) * gap;
const H = rows * (cellH + labelH) + (rows + 1) * gap;

const composites = [];
for (let i = 0; i < files.length; i++) {
  const file = path.join(RENDERS, files[i]);
  if (!fs.existsSync(file)) {
    console.log("missing", files[i]);
    continue;
  }
  const x = gap + (i % cols) * (cellW + gap);
  const y = gap + Math.floor(i / cols) * (cellH + labelH + gap);
  const img = await sharp(file)
    .resize(cellW, cellH, { fit: "contain", background: "#000000" })
    .png()
    .toBuffer();
  composites.push({ input: img, left: x, top: y });
  const label = files[i].replace(/^draft-/, "").replace(/\.png$/, "");
  const svg = Buffer.from(
    `<svg width="${cellW}" height="${labelH}" xmlns="http://www.w3.org/2000/svg"><text x="2" y="17" font-family="Menlo, monospace" font-size="14" fill="#c29af2">${label}</text></svg>`
  );
  composites.push({ input: svg, left: x, top: y + cellH + 2 });
}

const out = path.join(RENDERS, final ? "sheet-final.png" : "sheet.png");
await sharp({ create: { width: W, height: H, channels: 3, background: "#0a0712" } })
  .composite(composites)
  .png()
  .toFile(out);
console.log("wrote", out, `${W}x${H}`);
