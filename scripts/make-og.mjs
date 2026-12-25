/**
 * Composes the Open Graph / social share image (1200x630) from the rendered
 * hero artwork plus typographic title in the brand palette.
 *
 *   node scripts/make-og.mjs
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const heroPath = path.join(ROOT, "public", "assets", "hero-master-object.webp");
const outPath = path.join(ROOT, "public", "assets", "og-image.png");

const W = 1200;
const H = 630;

const base = await sharp(heroPath)
  .resize(W, H, { fit: "cover", position: "right" })
  .modulate({ brightness: 0.82, saturation: 1.05 })
  .toBuffer();

const overlay = Buffer.from(`
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="left" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#08060D" stop-opacity="0.96" />
      <stop offset="0.42" stop-color="#08060D" stop-opacity="0.78" />
      <stop offset="0.72" stop-color="#08060D" stop-opacity="0.12" />
      <stop offset="1" stop-color="#08060D" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="bottom" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#08060D" stop-opacity="0" />
      <stop offset="0.55" stop-color="#08060D" stop-opacity="0.35" />
      <stop offset="1" stop-color="#08060D" stop-opacity="0.92" />
    </linearGradient>
    <radialGradient id="glow" cx="0.73" cy="0.47" r="0.42">
      <stop offset="0" stop-color="#7134B8" stop-opacity="0.25" />
      <stop offset="1" stop-color="#7134B8" stop-opacity="0" />
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#left)" />
  <rect width="${W}" height="${H}" fill="url(#bottom)" />
  <rect width="${W}" height="${H}" fill="url(#glow)" />

  <g font-family="Helvetica Neue, Helvetica, Arial, sans-serif" fill="#D9D3E2">
    <text x="72" y="92" font-size="19" font-weight="600" letter-spacing="7">HOLLOW <tspan fill="#C29AF2" font-weight="400">MEDIA</tspan></text>
    <text x="72" y="120" font-size="11" letter-spacing="4.5" fill="#777180">INDEPENDENT CREATIVE &amp; DIGITAL STUDIO</text>

    <text x="72" y="392" font-size="72" font-weight="600" letter-spacing="-1.5">IDEAS BEYOND</text>
    <text x="72" y="468" font-size="72" font-weight="600" letter-spacing="-1.5">THE ORDINARY.</text>

    <rect x="72" y="520" width="46" height="2" fill="#7134B8" />
    <text x="134" y="526" font-size="14" letter-spacing="3.6" fill="#C29AF2">DESIGN · MEDIA · TECHNOLOGY</text>
  </g>
</svg>
`);

await sharp(base)
  .composite([{ input: overlay, left: 0, top: 0 }])
  .png({ compressionLevel: 9 })
  .toFile(outPath);

const meta = await sharp(outPath).metadata();
console.log(`wrote ${outPath} (${meta.width}x${meta.height})`);
