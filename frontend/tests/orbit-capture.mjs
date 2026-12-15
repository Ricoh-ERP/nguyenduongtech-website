import { chromium } from "playwright";
import fs from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
const folder = fs.mkdtempSync(join(tmpdir(), "orbit-frames-"));
const base =
    (process.env.HOMEPAGE_FACTORY_URL || "http://localhost:3461") + "/vi",
  out = "../docs/homepage-2026-refresh/evidence/orbit-power/";

const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader", "--no-sandbox"],
});
fs.mkdirSync(out, { recursive: true });
const checks = {};
try {
  for (let mode of ["noJS", "noWebGL", "reduced", "full"]) {
    const page = await browser.newPage({
      javaScriptEnabled: mode !== "noJS",
      viewport: { width: 1100, height: 735 },
      deviceScaleFactor: 0.8,
      reducedMotion: mode === "reduced" ? "reduce" : "no-preference",
    });
    if (mode === "noWebGL")
      await page.addInitScript(() => {
        const ctx = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, ...args) {
          return type === "webgl2" ? null : ctx.call(this, type, ...args);
        };
      });
    await page.goto(base, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(700);
    if (mode !== "full") {
      checks[mode] = await page.locator("#gioi-thieu article:visible").count();
      await page.close();
      continue;
    }
    await page.waitForSelector("#gioi-thieu[data-ready=true]");
    const cdp = await page.context().newCDPSession(page);
    await cdp.send("Performance.enable");
    checks.renderer = await page.evaluate(() => {
      let gl = document
        .querySelector("#gioi-thieu canvas")
        .getContext("webgl2");
      return gl.getParameter(
        gl.getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL,
      );
    });
    checks.initial = await page.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .filter((e) => /earth|cinematic/.test(e.name))
        .map((e) => [e.name, e.transferSize]),
    );
    const go = (t) =>
      page.evaluate(async (p) => {
        scrollTo({
          top:
            p *
            (document.querySelector("#gioi-thieu").offsetHeight -
              innerHeight +
              80),
          behavior: "instant",
        });
        await new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(r)),
        );
      }, t);
    for (let i = 0; i <= 192; i++) {
      await go(i / 192);
      if (i % 8 === 0) await page.waitForTimeout(175);
      await page.screenshot({
        path: folder + "/f" + String(i).padStart(3, "0") + ".jpg",
        quality: 88,
      });
    }
    await go(0.645);
    checks.timing = await page.evaluate(async () => {
      const intervals = [];
      let last = performance.now();
      for (let i = 0; i < 40; i++) {
        scrollBy({ top: 2, behavior: "instant" });
        await new Promise((r) => requestAnimationFrame(r));
        let t = performance.now();
        intervals.push(t - last);
        last = t;
      }
      return { fps: 40000 / intervals.reduce((a, b) => a + b, 0) };
    });
    execFileSync("ffmpeg", [
      "-loglevel",
      "error",
      "-framerate",
      "18",
      "-i",
      folder + "/f%03d.jpg",
      "-pix_fmt",
      "yuv420p",
      "-crf",
      "17",
      "-y",
      out + "preview.mp4",
    ]);
    checks.devtools = (await cdp.send("Performance.getMetrics")).metrics.filter(
      (m) => /JSHeapUsedSize|LayoutCount|TaskDuration/.test(m.name),
    );
    await page.evaluate(() =>
      document
        .querySelector("#gioi-thieu canvas")
        .getContext("webgl2")
        .getExtension("WEBGL_lose_context")
        .loseContext(),
    );
    await page.waitForSelector("#gioi-thieu[data-cinematic-static=true]");
    checks.contextLost = await page
      .locator("#gioi-thieu article:visible")
      .count();
  }
} finally {
  fs.rmSync(folder, { recursive: true, force: true });
  fs.writeFileSync(out + "fallback.json", JSON.stringify(checks, null, 2));
  await browser.close();
}

for (const mode of ["noJS", "noWebGL", "reduced", "contextLost"])
  assert.equal(checks[mode], 7);
assert.ok(!checks.initial.some(([url]) => url.includes("cinematic")));
