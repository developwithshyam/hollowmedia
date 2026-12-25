/**
 * HOLLOW MEDIA — offline artwork renderer.
 *
 * Usage:
 *   node scripts/render-art.mjs                      # render + optimize every asset
 *   node scripts/render-art.mjs --only=hero,loop     # render selected assets
 *   node scripts/render-art.mjs --only=sphere --draft  # fast half-res preview
 *
 * Rendering pipeline: Three.js scene (scripts/art/scenes.js) -> headless Chrome
 * (WebGL via ANGLE/Metal) -> PNG master -> sharp (lanczos3) -> optimized WebP
 * in public/assets.
 */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import puppeteer from "puppeteer-core";
import sharp from "sharp";
import { ASSETS } from "./art/assets.js";

const ROOT = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const RENDERS_DIR = path.join(ROOT, "scripts", "art", "renders");
const CHROME =
  process.env.CHROME_PATH ||
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const args = process.argv.slice(2);
const onlyArg = args.find((a) => a.startsWith("--only="));
const only = onlyArg ? onlyArg.slice("--only=".length).split(",").map((s) => s.trim()).filter(Boolean) : null;
const draft = args.includes("--draft");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".webp": "image/webp",
};

fs.mkdirSync(RENDERS_DIR, { recursive: true });

const server = http.createServer((req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, "http://127.0.0.1").pathname);
    const filePath = path.normalize(path.join(ROOT, pathname));
    if (!filePath.startsWith(ROOT)) {
      res.writeHead(403);
      res.end("forbidden");
      return;
    }
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end("not found");
        return;
      }
      res.writeHead(200, {
        "Content-Type": MIME[path.extname(filePath)] ?? "application/octet-stream",
        "Cache-Control": "no-store",
      });
      res.end(data);
    });
  } catch (error) {
    res.writeHead(400);
    res.end(String(error));
  }
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: [
    "--ignore-gpu-blocklist",
    "--enable-webgl",
    "--use-angle=metal",
    "--hide-scrollbars",
    "--force-color-profile=srgb",
    "--disable-background-timer-throttling",
  ],
});

const page = await browser.newPage();
page.setDefaultTimeout(180000);
page.on("console", (msg) => {
  if (msg.type() === "error" || msg.type() === "warning") {
    console.log(`[browser:${msg.type()}]`, msg.text());
  }
});
page.on("pageerror", (err) => console.error("[pageerror]", err.message));

await page.goto(`http://127.0.0.1:${port}/scripts/art/index.html`, { waitUntil: "networkidle0" });
await page.waitForFunction("window.__ART_READY__ === true", { timeout: 60000 });

const selected = ASSETS.filter((a) => !only || only.includes(a.name));
if (selected.length === 0) {
  console.error("No matching assets. Known:", ASSETS.map((a) => a.name).join(", "));
  process.exit(1);
}

const results = [];
for (const asset of selected) {
  const started = Date.now();
  const renderScale = draft ? 1 : (asset.renderScale ?? 1.2);
  const width = Math.round((draft ? asset.width * 0.45 : asset.width) * renderScale);
  const height = Math.round((draft ? asset.height * 0.45 : asset.height) * renderScale);

  let dataUrl;
  try {
    dataUrl = await page.evaluate(
      (name, w, h) => window.renderAsset(name, { width: w, height: h }),
      asset.name,
      width,
      height
    );
  } catch (error) {
    console.error(`FAILED ${asset.name}:`, error.message);
    process.exitCode = 1;
    continue;
  }

  const buf = Buffer.from(dataUrl.replace(/^data:image\/png;base64,/, ""), "base64");

  if (draft) {
    const draftPath = path.join(RENDERS_DIR, `draft-${asset.name}.png`);
    await sharp(buf).png().toFile(draftPath);
    const meta = await sharp(draftPath).metadata();
    console.log(`draft  ${asset.name}  ${meta.width}x${meta.height}  ${((Date.now() - started) / 1000).toFixed(1)}s  ${draftPath}`);
    results.push({ name: asset.name, file: draftPath, width: meta.width || 0, height: meta.height || 0 });
    continue;
  }

  const masterPath = path.join(RENDERS_DIR, `${asset.name}.png`);
  fs.writeFileSync(masterPath, buf);

  const outPath = path.join(ROOT, asset.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  const info = await sharp(buf)
    .resize(asset.width, asset.height, { kernel: "lanczos3", fit: "fill" })
    .webp({ quality: asset.quality ?? 86, effort: 6, smartSubsample: true })
    .toFile(outPath);

  const kb = Math.round(info.size / 1024);
  console.log(`${asset.name.padEnd(32)} ${String(asset.width).padStart(4)}x${String(asset.height).padEnd(4)}  ${String(kb).padStart(4)} KB  ${((Date.now() - started) / 1000).toFixed(1)}s  -> ${asset.out}`);
  results.push({ name: asset.name, file: outPath, width: asset.width, height: asset.height, kb });
}

await browser.close();
server.close();

console.log(`\nRendered ${results.length}/${selected.length} asset(s).`);
