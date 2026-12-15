import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const baseUrl = process.env.HOMEPAGE_FACTORY_URL ?? "http://127.0.0.1:3424";
const evidenceDir = path.resolve(process.cwd(), "../docs/homepage-2026-refresh/evidence");
const screenshotDir = path.join(evidenceDir, "factory-story-hero-scroll-final");
const videoDir = path.join(evidenceDir, "video");
await mkdir(screenshotDir, { recursive: true });
await mkdir(videoDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  args: [
    "--no-sandbox",
    "--enable-webgl",
    "--ignore-gpu-blocklist",
    "--use-gl=angle",
    "--use-angle=swiftshader",
  ],
});
const chapters = [
  { vi: "Nhà máy kết nối", en: "Connected factory", anchor: "gioi-thieu" },
  { vi: "Điều hành sản xuất", en: "Production operations", anchor: "sfactory" },
  { vi: "Phần mềm theo quy trình", en: "Software around workflows", anchor: "custom-software" },
  { vi: "Truy xuất tại công đoạn", en: "Traceability at the line", anchor: "traceprint" },
  { vi: "IT · IoT · thiết bị", en: "IT · IoT · equipment", anchor: "thiet-bi-co-loi" },
  { vi: "AI trong nghiệp vụ", en: "AI in business workflows", anchor: "nd-ai-solutions" },
  { vi: "Đồng hành triển khai", en: "Delivery with partners", anchor: "doi-tac" },
];
const report = {
  build: "Next.js production build",
  baseUrl,
  browser: `Chromium ${browser.version()} / SwiftShader WebGL2`,
  checks: [],
  errors: { page: [], console: [], existingChatNetwork: [] },
};

try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => report.errors.page.push(error.message));
  page.on("console", (message) => {
    if (message.type() !== "error") return;
    const error = message.text();
    report.errors.console.push(error);
    if (error.includes("wss://neurosus.com/socket.io") || error.includes("[useChatSocket] Initial connect failed")) {
      report.errors.existingChatNetwork.push(error);
    }
  });
  await page.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector('a[data-factory-chapter="0"]', { timeout: 15000 });
  await page.waitForSelector("canvas", { timeout: 20000 });
  await page.waitForFunction(
    () => document.querySelector("[data-factory-scene-state]")?.getAttribute("data-factory-scene-state") === "ready",
    null,
    { timeout: 30000 },
  );
  await page.evaluate(async () => {
    await document.fonts.ready;
    const images = Array.from(document.images);
    images.forEach((image) => { image.loading = "eager"; });
    await Promise.all(images.map((image) => image.decode().catch(() => undefined)));
  });
  await page.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => undefined);
  await page.waitForTimeout(1200);

  const desktop = await page.evaluate(() => {
    const story = document.querySelector("[data-factory-chapter-index]");
    const stage = story?.querySelector("[class*='stage']");
    const canvas = document.querySelector("canvas");
    const storyRect = story?.getBoundingClientRect();
    const stageRect = stage?.getBoundingClientRect();
    const canvasRect = canvas?.getBoundingClientRect();
    return {
      width: innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
      storyWidth: Math.round(storyRect?.width ?? 0),
      stage: {
        x: Math.round(stageRect?.x ?? -1),
        width: Math.round(stageRect?.width ?? 0),
        height: Math.round(stageRect?.height ?? 0),
      },
      canvas: document.querySelectorAll("canvas").length,
      canvasCoversStage: Boolean(stageRect && canvasRect && Math.abs(stageRect.width - canvasRect.width) < 2),
      webgl2: Boolean(canvas?.getContext("webgl2")),
      poster: Boolean(document.querySelector('img[src*="nd-system-factory-poster"]')),
      posterRect: (() => {
        const poster = document.querySelector('img[src*="nd-system-factory-poster"]');
        const rect = poster?.getBoundingClientRect();
        return rect ? { x: Math.round(rect.x), y: Math.round(rect.y), width: Math.round(rect.width), height: Math.round(rect.height) } : null;
      })(),
      sceneState: story?.getAttribute("data-factory-scene-state"),
      active: document.querySelector("[aria-current='step']")?.getAttribute("aria-label"),
      storyHeight: Math.round(storyRect?.height ?? 0),
      nextSectionOutsideHero: Boolean(
        document.getElementById("sfactory") && !story?.contains(document.getElementById("sfactory")),
      ),
    };
  });
  assert.equal(desktop.canvas, 1, "1440px desktop must mount one shared WebGL canvas");
  assert.ok(desktop.webgl2, "factory scene must use WebGL2 in the production preview");
  assert.equal(desktop.documentWidth, desktop.width, "desktop page must not overflow horizontally");
  assert.equal(desktop.storyWidth, desktop.width, "hero story must use the full viewport width");
  assert.equal(desktop.stage.x, 0, "3D stage must not be isolated in a right-side rail");
  assert.equal(desktop.stage.width, desktop.width, "3D stage must span the viewport");
  assert.ok(desktop.canvasCoversStage, "Canvas must align with the full hero stage");
  assert.ok(desktop.nextSectionOutsideHero, "detailed homepage sections must follow the hero story");
  report.checks.push({ name: "VI full-width 3D hero 1440x1000", ...desktop, pass: true });
  await page.screenshot({ path: path.join(screenshotDir, "overview-vi-1440.png") });

  const overviewSceneFrame = await page.locator("canvas").screenshot({
    path: path.join(screenshotDir, "scene-frame-overview.png"),
  });
  await page.waitForTimeout(2200);
  const animatedSceneFrame = await page.locator("canvas").screenshot({
    path: path.join(screenshotDir, "scene-frame-after-2s.png"),
  });
  assert.notDeepEqual(animatedSceneFrame, overviewSceneFrame, "industrial actors must animate in the live canvas");
  report.checks.push({ name: "live 3D scene animation over time", elapsedMs: 2200, pass: true });

  const chapterScrolls = [];
  for (let index = 0; index < chapters.length; index += 1) {
    const chapterNumber = index + 1;
    const copy = chapters[index].vi;
    await page.locator(`a[data-factory-chapter="${index}"]`).click();
    await page.waitForFunction(
      ({ index, chapterNumber, copy }) => {
        const story = document.querySelector("[data-factory-chapter-index]");
        const active = document.querySelector("[aria-current='step']")?.getAttribute("aria-label");
        const visibleCopy = document.querySelector(`[data-factory-copy="${index}"][aria-hidden="false"]`);
        const copyReady = index === 0
          ? Boolean(visibleCopy?.querySelector("#homepage-hero-title"))
          : Boolean(visibleCopy?.textContent?.includes(copy));
        return story?.getAttribute("data-factory-chapter-index") === String(index)
          && active?.startsWith(`${chapterNumber}:`)
          && copyReady;
      },
      { index, chapterNumber, copy },
      { timeout: 12000, polling: 100 },
    );

    const state = await page.evaluate((index) => {
      const story = document.querySelector("[data-factory-chapter-index]");
      const activeCopy = document.querySelector(`[data-factory-copy="${index}"][aria-hidden="false"]`);
      const storyRect = story.getBoundingClientRect();
      return {
        active: document.querySelector("[aria-current='step']")?.getAttribute("aria-label"),
        copy: activeCopy?.textContent?.trim().replace(/\s+/g, " ").slice(0, 140),
        chapterIndex: Number(story.getAttribute("data-factory-chapter-index")),
        scrollY: Math.round(scrollY),
        storyTop: Math.round(storyRect.top),
        documentWidth: document.documentElement.scrollWidth,
        width: innerWidth,
      };
    }, index);
    assert.equal(state.chapterIndex, index, `chapter ${chapterNumber} must match scroll progress`);
    assert.equal(state.documentWidth, state.width, `chapter ${chapterNumber} must not overflow horizontally`);
    chapterScrolls.push(state.scrollY);
    report.checks.push({ name: `VI scroll chapter ${String(chapterNumber).padStart(2, "0")}`, ...state, pass: true });
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(screenshotDir, `chapter-${String(chapterNumber).padStart(2, "0")}-vi.png`) });

    if (index === 1) {
      const focusedScene = await page.locator("canvas").screenshot({
        path: path.join(screenshotDir, "scene-frame-chapter-02.png"),
      });
      assert.notDeepEqual(focusedScene, overviewSceneFrame, "chapter scroll must change camera framing");
      report.checks.push({ name: "scrolling changes camera focus on the same canvas", pass: true });
    }
  }
  assert.ok(chapterScrolls.every((position, index) => index === 0 || position > chapterScrolls[index - 1]),
    "chapter links must follow increasing hero scroll positions");

  await page.evaluate(() => { document.documentElement.scrollTop = 0; });
  await page.waitForFunction(
    () => document.querySelector("[data-factory-chapter-index]")?.getAttribute("data-factory-chapter-index") === "0",
    null,
    { timeout: 8000 },
  );
  const keyboardStep = page.locator('a[data-factory-chapter="4"]');
  await keyboardStep.focus();
  await page.keyboard.press("Enter");
  await page.waitForFunction(
    () => document.querySelector("[data-factory-chapter-index]")?.getAttribute("data-factory-chapter-index") === "4",
    null,
    { timeout: 8000 },
  );
  report.checks.push({ name: "reverse scroll and keyboard chapter navigation", pass: true });

  const heroTransition = await page.evaluate(() => {
    const story = document.querySelector("[data-factory-chapter-index]");
    const storyBottom = story.getBoundingClientRect().bottom + scrollY;
    const detail = document.getElementById("sfactory");
    return {
      storyBottom: Math.round(storyBottom),
      detailTop: Math.round(detail.getBoundingClientRect().top + scrollY),
      customerAnchor: Boolean(document.getElementById("doi-tac")),
      softwareAnchor: Boolean(document.getElementById("software")),
    };
  });
  assert.ok(heroTransition.detailTop >= heroTransition.storyBottom - 2, "detailed solution content must follow the hero");
  assert.ok(heroTransition.customerAnchor && heroTransition.softwareAnchor, "existing homepage anchors must remain");
  report.checks.push({ name: "hero exits into preserved homepage sections and anchors", ...heroTransition, pass: true });

  const beforeResize = await page.evaluate(() => ({
    scrollY: Math.round(scrollY),
    chapter: document.querySelector("[data-factory-chapter-index]")?.getAttribute("data-factory-chapter-index"),
  }));
  await page.setViewportSize({ width: 820, height: 900 });
  await page.waitForTimeout(700);
  const tablet = await page.evaluate(() => ({
    scrollY: Math.round(scrollY),
    documentWidth: document.documentElement.scrollWidth,
    bodyWidth: document.body.scrollWidth,
    canvas: document.querySelectorAll("canvas").length,
    poster: Boolean(document.querySelector('img[src*="nd-system-factory-poster"]')),
    chapter: document.querySelector("[data-factory-chapter-index]")?.getAttribute("data-factory-chapter-index"),
  }));
  assert.equal(tablet.canvas, 0, "tablet must use the static poster instead of a hidden Canvas");
  assert.ok(tablet.poster, "tablet must show the factory poster");
  assert.equal(tablet.documentWidth, 820, "tablet page must not overflow horizontally");
  assert.equal(tablet.chapter, beforeResize.chapter, "resize must preserve the active chapter");
  await page.screenshot({ path: path.join(screenshotDir, "tablet-820.png") });
  report.checks.push({ name: "desktop → tablet keeps chapter and uses poster", beforeResize, tablet, pass: true });

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.waitForTimeout(800);
  const restored = await page.evaluate(() => ({
    canvas: document.querySelectorAll("canvas").length,
    chapter: document.querySelector("[data-factory-chapter-index]")?.getAttribute("data-factory-chapter-index"),
    documentWidth: document.documentElement.scrollWidth,
  }));
  assert.equal(restored.canvas, 1, "desktop Canvas must return after breakpoint transition");
  assert.equal(restored.chapter, beforeResize.chapter, "returning to desktop must retain the chapter");
  report.checks.push({ name: "tablet → desktop restores the same chapter", restored, pass: true });

  for (const width of [1280, 1279, 1024, 820, 768, 720, 430, 390, 360, 320]) {
    await page.setViewportSize({ width, height: width < 660 ? 850 : 900 });
    const expectedCanvas = width >= 1280 ? 1 : 0;
    await page.waitForFunction(
      (count) => document.querySelectorAll("canvas").length === count,
      expectedCanvas,
      { timeout: 5000 },
    );
    const state = await page.evaluate(() => ({
      width: innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
      canvas: document.querySelectorAll("canvas").length,
      poster: Boolean(document.querySelector('img[src*="nd-system-factory-poster"]')),
      posterObjectPosition: document.querySelector('img[src*="nd-system-factory-poster"]')
        ? getComputedStyle(document.querySelector('img[src*="nd-system-factory-poster"]')).objectPosition
        : null,
      chapter: document.querySelector("[data-factory-chapter-index]")?.getAttribute("data-factory-chapter-index"),
    }));
    assert.equal(state.canvas, expectedCanvas, `${width}px must mount only the intended scene`);
    assert.ok(state.poster, `${width}px must keep its poster fallback available`);
    assert.equal(state.documentWidth, width, `${width}px document must not overflow`);
    assert.equal(state.bodyWidth, width, `${width}px body must not overflow`);
    if (width <= 700) {
      assert.equal(state.posterObjectPosition, "50% 0%", `${width}px poster must stay above the copy overlay`);
    }
    report.checks.push({ name: `responsive ${width}px`, ...state, pass: true });
    if ([1280, 430, 320].includes(width)) {
      await page.screenshot({ path: path.join(screenshotDir, `responsive-${width}.png`) });
    }
  }

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(`${baseUrl}/en`, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("canvas", { timeout: 15000 });
  const english = await page.evaluate(() => ({
    active: document.querySelector("[aria-current='step']")?.getAttribute("aria-label"),
    title: document.title,
    heroTitle: document.getElementById("homepage-hero-title")?.textContent?.trim(),
  }));
  assert.equal(english.active, "1: Connected factory");
  assert.ok(english.heroTitle?.includes("Software Platforms"));
  report.checks.push({ name: "EN desktop localized hero story", ...english, pass: true });
  await page.screenshot({ path: path.join(screenshotDir, "overview-en-1440.png") });
  await context.close();

  const noJsContext = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    javaScriptEnabled: false,
  });
  const noJsPage = await noJsContext.newPage();
  await noJsPage.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  const noJs = await noJsPage.evaluate(() => ({
    poster: Boolean(document.querySelector('img[src*="nd-system-factory-poster"]')),
    hero: document.getElementById("homepage-hero-title")?.textContent?.trim(),
    detail: Boolean(document.getElementById("sfactory")),
  }));
  assert.ok(noJs.poster, "server-rendered poster must be visible without JavaScript");
  assert.ok(noJs.hero, "hero copy must remain available without JavaScript");
  assert.ok(noJs.detail, "detailed content must remain available without JavaScript");
  report.checks.push({ name: "no-JavaScript poster and semantic content fallback", ...noJs, pass: true });
  await noJsPage.screenshot({ path: path.join(screenshotDir, "no-js-fallback-1440.png") });
  await noJsContext.close();

  const reducedContext = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "reduce",
  });
  const reducedPage = await reducedContext.newPage();
  await reducedPage.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  await reducedPage.waitForTimeout(500);
  const reduced = await reducedPage.evaluate(() => ({
    canvas: document.querySelectorAll("canvas").length,
    note: document.body.innerText.includes("Ảnh tĩnh · chế độ giảm chuyển động"),
    poster: Boolean(document.querySelector('img[src*="nd-system-factory-poster"]')),
  }));
  assert.equal(reduced.canvas, 0, "reduced-motion layout must use the static scene");
  assert.ok(reduced.poster && reduced.note);
  report.checks.push({ name: "reduced-motion static hero scene", ...reduced, pass: true });
  await reducedPage.screenshot({ path: path.join(screenshotDir, "reduced-motion-1440.png") });
  await reducedContext.close();

  const videoContext = await browser.newContext({
    viewport: { width: 1280, height: 800 },
    recordVideo: { dir: videoDir, size: { width: 1280, height: 800 } },
  });
  const videoPage = await videoContext.newPage();
  await videoPage.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  await videoPage.waitForTimeout(1200);
  for (const index of [1, 3, 6]) {
    await videoPage.locator(`a[data-factory-chapter="${index}"]`).click();
    await videoPage.waitForTimeout(1600);
  }
  const video = videoPage.video();
  await videoContext.close();
  const videoPath = await video.path();
  report.videoSource = path.relative(evidenceDir, videoPath);
  report.checks.push({ name: "real browser scroll-story recording", source: report.videoSource, pass: true });

  assert.deepEqual(report.errors.page, [], "production preview must have no uncaught page errors");
  report.completedAt = new Date().toISOString();
  report.status = "PASS";
} catch (error) {
  report.completedAt = new Date().toISOString();
  report.status = "FAIL";
  report.failure = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
  throw error;
} finally {
  report.summary = {
    passed: report.checks.filter((check) => check.pass).length,
    failed: report.checks.filter((check) => check.pass === false).length,
    pageErrors: report.errors.page.length,
    consoleErrors: report.errors.console.length,
    applicationConsoleErrors: report.errors.console.length - report.errors.existingChatNetwork.length,
    existingChatNetworkErrors: report.errors.existingChatNetwork.length,
  };
  await writeFile(
    path.join(evidenceDir, "factory-story-hero-scroll-browser-report.json"),
    JSON.stringify(report, null, 2) + "\n",
  );
  await browser.close();
  console.log(JSON.stringify(report, null, 2));
}
