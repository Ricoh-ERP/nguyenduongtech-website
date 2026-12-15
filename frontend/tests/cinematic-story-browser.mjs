import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const baseUrl = process.env.HOMEPAGE_FACTORY_URL ?? "http://127.0.0.1:3424";
const evidenceDir = path.resolve(
  process.cwd(),
  "../docs/homepage-2026-refresh/evidence/cinematic-factory",
);
const screenshotDir = path.join(evidenceDir, "screenshots");
await mkdir(screenshotDir, { recursive: true });

const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
const chapters = [
  { id: "overview", vi: "Nhà máy kết nối", en: "Connected factory" },
  { id: "operations", vi: "Điều hành sản xuất", en: "Production operations" },
  { id: "workflow", vi: "Phần mềm theo quy trình", en: "Software around workflows" },
  { id: "traceability", vi: "Truy xuất tại công đoạn", en: "Traceability at the line" },
  { id: "connected", vi: "IT · IoT · thiết bị", en: "IT · IoT · equipment" },
  { id: "intelligence", vi: "AI trong nghiệp vụ", en: "AI in business workflows" },
  { id: "partners", vi: "Đồng hành triển khai", en: "Delivery with partners" },
];
const report = {
  baseUrl,
  browser: "Chromium " + browser.version(),
  checks: [],
  imageResponses: [],
  errors: { page: [], console: [], knownChat: [] },
};

function recordCheck(name, details) {
  report.checks.push({ name, ...details, pass: true });
}

try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => report.errors.page.push(error.message));
  page.on("console", (message) => {
    if (message.type() !== "error") return;
    const error = message.text();
    if (error.includes("wss://neurosus.com/socket.io") || error.includes("[useChatSocket]")) {
      report.errors.knownChat.push(error);
    } else {
      report.errors.console.push(error);
    }
  });
  page.on("response", (response) => {
    if (!response.url().includes("/_next/image")) return;
    void response.allHeaders().then((headers) => {
      report.imageResponses.push({
        url: response.url(),
        status: response.status(),
        contentType: headers["content-type"] ?? "",
      });
    });
  });

  await page.goto(baseUrl + "/vi", { waitUntil: "domcontentloaded" });
  await page.waitForSelector('[data-cinematic-story="true"]', { timeout: 20000 });
  await page.waitForSelector('[data-cinematic-chapter="0"]', { timeout: 10000 });
  await page.waitForFunction(
    () => {
      const image = document.querySelector('[data-cinematic-image-source="overview"]');
      return image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0;
    },
    null,
    { timeout: 20000 },
  );
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(350);

  const initial = await page.evaluate(() => {
    const story = document.querySelector("[data-cinematic-story]");
    const stage = document.querySelector("[data-cinematic-stage]");
    const image = document.querySelector('[data-cinematic-image-source="overview"]');
    const rect = stage?.getBoundingClientRect();
    return {
      locale: location.pathname,
      chapterCount: document.querySelectorAll("[data-cinematic-scene]").length,
      canvasCount: document.querySelectorAll("canvas").length,
      chapter: story?.getAttribute("data-cinematic-chapter-index"),
      heading: document.querySelector("#homepage-hero-title")?.textContent?.trim(),
      stage: rect
        ? { x: Math.round(rect.x), y: Math.round(rect.y), width: Math.round(rect.width), height: Math.round(rect.height) }
        : null,
      image: image instanceof HTMLImageElement
        ? { currentSrc: image.currentSrc, width: image.naturalWidth, height: image.naturalHeight }
        : null,
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: innerWidth,
      anchors: ["sfactory", "custom-software", "traceprint", "nd-ai-solutions", "thiet-bi-co-loi", "doi-tac"]
        .every((id) => Boolean(document.getElementById(id))),
      ctaHrefs: Array.from(document.querySelectorAll("#homepage-hero-title ~ p ~ div a"))
        .map((link) => link.getAttribute("href")),
    };
  });
  assert.equal(initial.chapterCount, 7, "the pinned story must have seven photo scenes");
  assert.equal(initial.canvasCount, 0, "the cinematic story must not mount WebGL or canvas");
  assert.equal(initial.chapter, "0");
  assert.match(initial.heading ?? "", /Nền Tảng Phần Mềm/);
  assert.equal(initial.documentWidth, initial.viewportWidth, "desktop must not overflow horizontally");
  assert.ok(initial.anchors, "existing downstream business anchors must remain");
  assert.deepEqual(initial.ctaHrefs, ["#software", "#nd-ai-solutions"]);
  assert.ok(
    initial.image?.width >= 1200,
    "the desktop hero image must be served at display resolution: " + JSON.stringify(initial.image),
  );
  assert.ok(initial.image?.height >= 700, "the desktop hero image must retain a 16:9 crop");
  assert.ok(
    initial.image && Math.abs(initial.image.width / initial.image.height - 16 / 9) < 0.03,
    "the optimized image must preserve its cinematic aspect ratio: " + JSON.stringify(initial.image),
  );
  recordCheck("VI desktop opening at 1440×900", initial);
  await page.screenshot({
    path: path.join(screenshotDir, "01-overview-vi-desktop.png"),
    fullPage: false,
  });

  const initialCinematicRequests = await page.evaluate(() =>
    performance
      .getEntriesByType("resource")
      .filter((entry) => entry.name.includes("/_next/image") && entry.name.includes("cinematic"))
      .map((entry) => entry.name),
  );
  assert.ok(initialCinematicRequests.length >= 1, "the opening photo must use Next image optimization");
  assert.ok(initialCinematicRequests.length <= 3, "the page must not request all seven photos at once");
  recordCheck("progressive image loading at opening", { requestedImages: initialCinematicRequests.length });

  const visitedY = [];
  for (let index = 0; index < chapters.length; index += 1) {
    await page.locator('[data-cinematic-chapter="' + index + '"]').click();
    await page.waitForFunction(
      (expected) =>
        document.querySelector("[data-cinematic-story]")?.getAttribute("data-cinematic-chapter-index") === String(expected),
      index,
      { timeout: 12000, polling: 100 },
    );
    await page.waitForFunction(
      (expected) => {
        const copy = document.querySelector('[data-cinematic-copy="' + expected + '"]');
        return (
          copy instanceof HTMLElement &&
          getComputedStyle(copy).visibility === "visible" &&
          Number(getComputedStyle(copy).opacity) > 0.98
        );
      },
      index,
      { timeout: 7000, polling: 100 },
    );
    await page.waitForTimeout(250);
    const state = await page.evaluate((expectedIndex) => {
      const story = document.querySelector("[data-cinematic-story]");
      const scene = document.querySelector('[data-cinematic-scene="' + expectedIndex + '"]');
      const copy = document.querySelector('[data-cinematic-copy="' + expectedIndex + '"]');
      const rect = document.querySelector("[data-cinematic-stage]")?.getBoundingClientRect();
      const photo = scene?.querySelector("img");
      return {
        chapter: story?.getAttribute("data-cinematic-chapter-index"),
        scene: scene?.getAttribute("data-cinematic-scene-id"),
        sceneOpacity: Number(scene ? getComputedStyle(scene).opacity : 0),
        sceneVisibility: scene ? getComputedStyle(scene).visibility : "missing",
        imageLoaded:
          photo instanceof HTMLImageElement &&
          photo.dataset.cinematicImageLoaded === "true" &&
          photo.complete &&
          photo.naturalWidth > 0,
        copyVisible: copy?.getAttribute("aria-hidden") === "false",
        copyText: copy?.textContent?.trim().replace(/\s+/g, " ").slice(0, 180),
        scrollY: Math.round(scrollY),
        stageY: Math.round(rect?.y ?? -999),
        width: innerWidth,
        documentWidth: document.documentElement.scrollWidth,
      };
    }, index);
    assert.equal(state.chapter, String(index), "chapter navigation must select chapter " + (index + 1));
    assert.equal(state.scene, chapters[index].id);
    assert.ok(state.sceneOpacity > 0.9, "selected photo must be fully visible for chapter " + (index + 1));
    assert.equal(state.sceneVisibility, "visible");
    assert.ok(state.imageLoaded, "selected image must be loaded for chapter " + (index + 1));
    assert.ok(state.copyVisible, "selected chapter copy must be exposed to assistive technology");
    assert.equal(state.documentWidth, state.width, "chapter " + (index + 1) + " must not overflow");
    if (index > 0) assert.ok(state.copyText?.includes(chapters[index].vi));
    visitedY.push(state.scrollY);
    recordCheck("VI cinematic chapter " + String(index + 1).padStart(2, "0"), state);
    await page.screenshot({
      path: path.join(
        screenshotDir,
        String(index + 1).padStart(2, "0") + "-" + chapters[index].id + "-vi.png",
      ),
      fullPage: false,
    });
  }
  assert.ok(visitedY.every((position, index) => index === 0 || position > visitedY[index - 1]));

  await page.locator('[data-cinematic-chapter="6"]').click();
  await page.waitForFunction(
    () => document.querySelector("[data-cinematic-story]")?.getAttribute("data-cinematic-chapter-index") === "6",
    null,
    { timeout: 10000 },
  );
  await page.locator('[data-cinematic-chapter="2"]').click();
  await page.waitForFunction(
    () => document.querySelector("[data-cinematic-story]")?.getAttribute("data-cinematic-chapter-index") === "2",
    null,
    { timeout: 10000 },
  );
  recordCheck("reverse scroll returns to the selected chapter", {
    chapter: await page.locator("[data-cinematic-story]").getAttribute("data-cinematic-chapter-index"),
    scrollY: await page.evaluate(() => Math.round(scrollY)),
  });

  const beforeResize = await page.locator("[data-cinematic-story]").getAttribute("data-cinematic-chapter-index");
  await page.setViewportSize({ width: 820, height: 900 });
  await page.waitForTimeout(900);
  const tablet = await page.evaluate(() => ({
    chapter: document.querySelector("[data-cinematic-story]")?.getAttribute("data-cinematic-chapter-index"),
    width: innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    stageHeight: Math.round(document.querySelector("[data-cinematic-stage]")?.getBoundingClientRect().height ?? 0),
    canvas: document.querySelectorAll("canvas").length,
  }));
  assert.equal(tablet.chapter, beforeResize, "desktop to tablet resize must preserve scroll chapter");
  assert.equal(tablet.documentWidth, tablet.width);
  assert.equal(tablet.canvas, 0);
  recordCheck("desktop to tablet resize preserves story position", tablet);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.waitForTimeout(900);
  const mobile = await page.evaluate(() => ({
    chapter: document.querySelector("[data-cinematic-story]")?.getAttribute("data-cinematic-chapter-index"),
    width: innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    bodyWidth: document.body.scrollWidth,
    stage: (() => {
      const rect = document.querySelector("[data-cinematic-stage]")?.getBoundingClientRect();
      return rect ? { width: Math.round(rect.width), height: Math.round(rect.height) } : null;
    })(),
  }));
  assert.equal(mobile.chapter, beforeResize, "tablet to mobile resize must preserve story identity");
  assert.equal(mobile.documentWidth, mobile.width, "mobile page must not overflow horizontally");
  assert.equal(mobile.bodyWidth, mobile.width, "mobile body must not overflow horizontally");
  recordCheck("mobile crop and pinned layout at 390×844", mobile);
  await page.screenshot({ path: path.join(screenshotDir, "mobile-390.png") });
  await page.setViewportSize({ width: 320, height: 740 });
  await page.waitForTimeout(650);
  const smallMobile = await page.evaluate(() => ({
    width: innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    chapter: document.querySelector("[data-cinematic-story]")?.getAttribute("data-cinematic-chapter-index"),
  }));
  assert.equal(smallMobile.documentWidth, smallMobile.width, "320px viewport must not overflow");
  assert.equal(smallMobile.chapter, beforeResize);
  recordCheck("small mobile overflow check at 320px", smallMobile);

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(700);
  await page.goto(baseUrl + "/en", { waitUntil: "domcontentloaded" });
  await page.waitForSelector('[data-cinematic-story="true"]', { timeout: 20000 });
  await page.waitForFunction(
    () => document.querySelector("#homepage-hero-title")?.textContent?.includes("Software Platforms"),
    null,
    { timeout: 10000 },
  );
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForFunction(
    () => document.querySelector("[data-cinematic-story]")?.getAttribute("data-cinematic-chapter-index") === "0",
    null,
    { timeout: 8000 },
  );
  await page.locator('[data-cinematic-chapter="5"]').click();
  await page.waitForFunction(
    () => document.querySelector("[data-cinematic-story]")?.getAttribute("data-cinematic-chapter-index") === "5",
    null,
    { timeout: 12000 },
  );
  const english = await page.evaluate(() => ({
    heading: document.querySelector('[data-cinematic-copy="5"] h2')?.textContent?.trim(),
    chapter: document.querySelector("[data-cinematic-story]")?.getAttribute("data-cinematic-chapter-index"),
    canvas: document.querySelectorAll("canvas").length,
  }));
  assert.equal(english.chapter, "5");
  assert.equal(english.heading, "AI in business workflows");
  assert.equal(english.canvas, 0);
  recordCheck("EN chapter and localization at desktop", english);
  await page.screenshot({ path: path.join(screenshotDir, "en-intelligence-desktop.png") });

  const reducedContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  const reducedPage = await reducedContext.newPage();
  reducedPage.on("pageerror", (error) => report.errors.page.push("reduced: " + error.message));
  await reducedPage.goto(baseUrl + "/vi", { waitUntil: "domcontentloaded" });
  await reducedPage.waitForSelector('[data-cinematic-static="true"]', { timeout: 15000 });
  const reduced = await reducedPage.evaluate(() => ({
    chapterCount: document.querySelectorAll("[data-cinematic-static-chapter]").length,
    canvas: document.querySelectorAll("canvas").length,
    documentWidth: document.documentElement.scrollWidth,
    viewportWidth: innerWidth,
    headings: Array.from(document.querySelectorAll("[data-cinematic-static] h1, [data-cinematic-static] h2"))
      .map((heading) => heading.textContent?.trim()),
  }));
  assert.equal(reduced.chapterCount, 7);
  assert.equal(reduced.canvas, 0);
  assert.equal(reduced.documentWidth, reduced.viewportWidth);
  assert.equal(reduced.headings[0], "Nền Tảng Phần Mềm & Giải Pháp AI Cho Doanh Nghiệp Sản Xuất & Logistics");
  recordCheck("reduced motion renders seven static chapters", reduced);
  await reducedPage.screenshot({
    path: path.join(screenshotDir, "reduced-motion-static-390.png"),
    fullPage: false,
  });
  await reducedContext.close();

  await page.waitForTimeout(250);
  if (report.errors.page.length || report.errors.console.length) {
    throw new Error(
      "Browser runtime errors: " +
        JSON.stringify({ page: report.errors.page, console: report.errors.console }),
    );
  }
  const optimizedResponses = report.imageResponses.filter((entry) =>
    entry.url.includes("cinematic"),
  );
  assert.ok(optimizedResponses.length > 0, "browser must request optimized cinematic assets");
  assert.ok(
    optimizedResponses.every(
      (entry) =>
        entry.status === 200 &&
        (entry.contentType.includes("image/webp") || entry.contentType.includes("image/avif")),
    ),
    "Next image optimizer must serve the cinematic photos as WebP or AVIF",
  );
  recordCheck("optimized cinematic image responses", {
    count: optimizedResponses.length,
    formats: [...new Set(optimizedResponses.map((entry) => entry.contentType))],
  });

  report.result = "PASS";
} catch (error) {
  report.result = "FAIL";
  report.failure = error instanceof Error ? error.stack ?? error.message : String(error);
  throw error;
} finally {
  report.finishedAt = new Date().toISOString();
  await writeFile(path.join(evidenceDir, "browser-report.json"), JSON.stringify(report, null, 2));
  await browser.close();
}
