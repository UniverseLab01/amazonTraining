/**
 * Record the polished Hero demo reel to web/public/demo-upload-analysis.mp4
 * Usage: npx playwright install chromium && node scripts/record-demo.mjs
 */
const { chromium } = require("playwright");
const { spawnSync } = require("child_process");
const path = require("path");
const fs = require("fs");

async function main() {
  const root = path.join(__dirname, "..");
  const outDir = path.join(root, "public");
  const webmPath = path.join(outDir, "demo-upload-analysis.webm");
  const mp4Path = path.join(outDir, "demo-upload-analysis.mp4");
  fs.mkdirSync(outDir, { recursive: true });

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    recordVideo: { dir: outDir, size: { width: 1280, height: 800 } },
  });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:3000/demo-reel/", { waitUntil: "networkidle" });
  // One full loop ≈ idle+picker+type+analyze+result
  await page.waitForTimeout(16000);
  await context.close();
  await browser.close();

  const videos = fs.readdirSync(outDir).filter((f) => f.endsWith(".webm"));
  if (!videos.length) throw new Error("No webm recorded");
  const newest = videos
    .map((f) => ({ f, t: fs.statSync(path.join(outDir, f)).mtimeMs }))
    .sort((a, b) => b.t - a.t)[0].f;
  const recorded = path.join(outDir, newest);
  if (recorded !== webmPath) {
    fs.renameSync(recorded, webmPath);
  }

  // Prefer avconvert to mp4 for Safari/Chrome
  const r = spawnSync(
    "avconvert",
    ["--source", webmPath, "--output", mp4Path, "--preset", "Preset1920x1080", "--replace", "--multiPass"],
    { encoding: "utf8" },
  );
  if (r.status !== 0) {
    console.error(r.stderr || r.stdout);
    // keep webm as fallback
    console.warn("avconvert failed; leaving webm in place");
  } else {
    fs.unlinkSync(webmPath);
    console.log("Wrote", mp4Path);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
