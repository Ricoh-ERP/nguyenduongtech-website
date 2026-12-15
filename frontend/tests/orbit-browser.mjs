import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";
import assert from "node:assert/strict";
import {
  stops,
  photoStop,
  resolveStoryState,
} from "../src/app/[locale]/components/industrial-orbit/story.ts";
const dest = "../docs/homepage-2026-refresh/evidence/orbit-power";
await mkdir(dest, { recursive: true });
const browser = await chromium.launch({
  args: ["--no-sandbox", "--enable-unsafe-swiftshader"],
});
const base = process.env.HOMEPAGE_FACTORY_URL || "http://localhost:3461";
const report = { browser: browser.version(), errors: [], checks: [] };
try {
  for (const locale of ["vi", "en"]) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
    });
    page.on("pageerror", (e) => report.errors.push(e.message.slice(0, 130)));
    page.on("console", (m) => {
      if (m.type() === "error") report.errors.push(m.text().slice(0, 150));
    });
    await page.goto(base + "/" + locale, { waitUntil: "domcontentloaded" });
    const root = page.locator("#gioi-thieu");
    await page.waitForSelector('#gioi-thieu[data-ready="true"]');
    await page.evaluate(() => document.fonts.ready);
    for (const width of [1440, 390, 320, 430, 768, 1024, 1280, 1920]) {
      const height = width === 390 ? 844 : width === 320 ? 720 : 900;
      await page.setViewportSize({ width, height });
      await page.waitForTimeout(380);
      const full = [1440, 390].includes(width);
      const narrow = width < 900;
      const intro = photoStop(0.268, narrow);
      const steps = full
        ? [0, 0.18, 0.28, 0.33, 0.45, 0.57, 0.735, 0.845, 0.96]
            .map((t) => intro * t)
            .concat(
              [0.303, ...stops, 0.43, 1, 0.555].map((t) =>
                photoStop(t, narrow),
              ),
              [0],
            )
        : [0, 0.33 * intro, photoStop(stops[1], narrow)];
      for (const t of steps) {
        await root.evaluate(
          (e, t) =>
            scrollTo({
              top:
                e.getBoundingClientRect().top +
                scrollY -
                80 +
                t * (e.offsetHeight - innerHeight + 80),
              behavior: "instant",
            }),
          t,
        );
        await page.waitForTimeout(full ? 420 : 240);
        const s = await root.evaluate((e) => {
          const a = e.querySelector("article:not([inert])");
          const rect = a.getBoundingClientRect();
          return {
            top: rect.top,
            bottom: rect.bottom,
            active: Number(e.dataset.cinematicChapterIndex),
            overflow: document.documentElement.scrollWidth - innerWidth,
            ready: e.dataset.ready,
          };
        });
        console.log(locale, width, t, s.active, s.top);
        assert.equal(s.ready, "true");
        assert.equal(s.overflow, 0);
        assert.ok(s.top >= 70 && s.bottom <= height);
        assert.equal(s.active, resolveStoryState(t, narrow).chapter);
        const check = { locale, width, t, ...s };
        report.checks.push(check);
        if (full) {
          const jpg = await page.screenshot({
            path:
              dest + "/" + locale + "-" + width + "-" + t.toFixed(4) + ".jpg",
            quality: 87,
          });
          if (t <= intro) {
            const left = narrow ? 0 : Math.round(width * 0.5);
            const pixels = await sharp(jpg)
              .extract({
                left,
                top: 80,
                width: width - left,
                height: Math.round(height * (narrow ? 0.33 : 0.64)),
              })
              .removeAlpha()
              .raw()
              .toBuffer();
            let red = 0;
            for (let i = 0; i < pixels.length; i += 3)
              if (pixels[i] > 145 && pixels[i + 1] < 85 && pixels[i + 2] < 105)
                red++;
            check.redPixels = red;
            if (t / intro > 0.32 && t / intro < 0.91)
              assert.ok(red > 25, "missing red AI chip at " + t);
            else assert.ok(red < 20, "unexpected red AI chip at " + t);
          }
        }
      }
    }
    await root.locator("nav a").nth(4).click();
    await page.waitForFunction(
      () =>
        document.querySelector("#gioi-thieu").dataset.cinematicChapterIndex ===
        "4",
    );
    for (const id of ["nd-ai-solutions", "software"]) {
      await page.evaluate(() =>
        window.scrollTo({ top: 0, behavior: "instant" }),
      );
      await page.waitForFunction(
        () =>
          document.querySelector("#gioi-thieu").dataset
            .cinematicChapterIndex === "0",
      );
      await root.locator('article:first-of-type a[href="#' + id + '"]').click();
      await page.waitForFunction(
        (anchor) => {
          const top = document
            .getElementById(anchor)
            .getBoundingClientRect().top;
          return location.hash === "#" + anchor && top > 0 && top < 250;
        },
        id,
        { timeout: 8000 },
      );
    }
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForSelector('#gioi-thieu[data-cinematic-static="true"]');
    assert.equal(await root.locator("article:not([inert])").count(), 7);
    await page.close();
  }
} finally {
  await writeFile(dest + "/report.json", JSON.stringify(report, null, 2));
  await browser.close();
}
