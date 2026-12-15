import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import {
  sites,
  photoStop,
  resolveStoryState,
} from "../src/app/[locale]/components/industrial-orbit/story.ts";

const dest = "../docs/homepage-2026-refresh/evidence/orbit-power";
await mkdir(dest, { recursive: true });
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader", "--no-sandbox"],
});
const results = [];
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(
    (process.env.HOMEPAGE_FACTORY_URL ?? "http://localhost:3461") + "/vi",
    { waitUntil: "domcontentloaded" },
  );
  await page.waitForSelector("#gioi-thieu[data-ready=true]");
  await page.evaluate(() => document.fonts.ready);
  const height = await page
    .locator("#gioi-thieu article")
    .first()
    .evaluate((e) => e.offsetHeight);
  // Project each activation independently into the portrait viewport. Sample
  // the hot spot itself, rather than counting red anywhere on the globe.
  for (const { id, time, lon, lat } of sites) {
    const progress = photoStop(0.268, true) * (0.32 + 0.615 * (time + 0.015));
    const p = await page.evaluate(async (progress) => {
      const root = document.querySelector("#gioi-thieu");
      const range = root.offsetHeight - innerHeight + 80;
      scrollTo({ top: progress * range, behavior: "instant" });
      await new Promise((done) =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => requestAnimationFrame(done)),
        ),
      );
      return scrollY / range;
    }, progress);
    const { power, bearing } = resolveStoryState(p, true);
    const space = 764 - height - 102;
    const radius =
      Math.min(390 * 0.32, space * 0.407) * (1 - 0.13 * power) * 1.012;
    const phi = (lat * Math.PI) / 180;
    const a = ((lon - 106) * Math.PI) / 180 + bearing;
    const x = Math.round(195 + radius * Math.cos(phi) * Math.sin(a));
    const y = Math.round(
      80 +
        space * (0.5 + 0.052 * power) -
        radius *
          (Math.sin(phi) * Math.cos(0.28) -
            Math.cos(phi) * Math.cos(a) * Math.sin(0.28)),
    );
    const pixels = await sharp(
      await page.screenshot({
        clip: { x: x - 5, y: y - 5, width: 10, height: 10 },
      }),
    )
      .removeAlpha()
      .raw()
      .toBuffer();
    let red = 0;
    for (let i = 0; i < pixels.length; i += 3)
      if (pixels[i] > 150 && pixels[i + 1] < 110 && pixels[i + 2] < 135) red++;
    results.push({ id, p, x, y, red });
  }
  await writeFile(dest + "/sites.json", JSON.stringify(results, null, 2));
  console.log(
    "Sites",
    results.length,
    "minimum pixels",
    Math.min(...results.map((r) => r.red)),
  );
  assert.deepEqual(
    results.filter((r) => r.red < 4),
    [],
  );
} finally {
  await browser.close();
}
