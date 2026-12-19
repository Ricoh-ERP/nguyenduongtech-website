import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const baseUrl = process.env.SFACTORY_RESPONSIVE_URL ?? "http://127.0.0.1:3437";
const evidenceDir = path.resolve(process.env.SFACTORY_RESPONSIVE_EVIDENCE_DIR ?? "../docs/homepage-2026-refresh/evidence/sfactory-responsive");
const screenshotsDir = path.join(evidenceDir, "screenshots");
await mkdir(screenshotsDir, { recursive: true });

const report = {
  baseUrl,
  generatedAt: new Date().toISOString(),
  browser: "Chromium",
  results: [],
  responsive: [],
  errors: { page: [], console: [], external: [], expectedImageCancellations: [] },
};

const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
report.browser = `Chromium ${browser.version()}`;

async function alignMap(page) {
  await page.locator(".sfactory-stage-grid").evaluate((element) => {
    const top = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: Math.max(0, top - 170), behavior: "instant" });
  });
  await page.waitForTimeout(80);
}

try {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "no-preference" });
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  page.on("pageerror", (error) => report.errors.page.push(error.message));
  page.on("console", (message) => {
    if (message.type() !== "error") return;
    const text = message.text();
    if (text.includes("ERR_NETWORK_CHANGED") || text.includes("ChatSocket") || text.includes("useChatSocket") || text.includes("wss://neurosus.com/socket.io")) report.errors.external.push({ source: "console", message: text });
    else if (!text.includes("static.cloudflareinsights.com")) report.errors.console.push(text);
  });
  page.on("requestfailed", (request) => {
    const failure = { url: request.url(), resourceType: request.resourceType(), error: request.failure()?.errorText ?? "unknown" };
    if (failure.error === "net::ERR_ABORTED" && failure.resourceType === "image") report.errors.expectedImageCancellations.push(failure);
    else if (new URL(request.url()).origin === new URL(baseUrl).origin) report.errors.console.push(failure);
    else report.errors.external.push(failure);
  });

  const response = await page.goto(`${baseUrl}/vi#sfactory`, { waitUntil: "domcontentloaded", timeout: 30000 });
  assert.equal(response?.status(), 200, "Vietnamese homepage should load");
  const map = page.locator(".sfactory-stage-grid");
  await map.waitFor({ state: "attached" });
  await alignMap(page);
  await page.waitForTimeout(350);

  const stepper = page.getByRole("group", { name: "Chọn phân hệ nhà máy" });
  const controls = stepper.getByRole("button");
  assert.equal(await controls.count(), 5, "mobile/tablet stepper should expose five modules");
  const activePanel = page.locator(".sfactory-map-stage[data-stage-active='true']");
  assert.equal(await activePanel.count(), 1, "exactly one stage should own the active state");
  assert.equal(await activePanel.getAttribute("data-stage-index"), "0", "first module should be the initial active state");
  await page.screenshot({ path: path.join(screenshotsDir, "vi-mobile-390.png"), fullPage: false });

  await controls.nth(0).focus();
  await page.keyboard.press("End");
  assert.equal(await controls.nth(4).getAttribute("aria-pressed"), "true", "End should select and focus the last module");
  assert.equal(await activePanel.getAttribute("data-stage-index"), "4", "keyboard selection should update the visible panel");
  await page.keyboard.press("ArrowLeft");
  assert.equal(await activePanel.getAttribute("data-stage-index"), "3", "ArrowLeft should select the previous module");
  await page.keyboard.press("Home");
  assert.equal(await activePanel.getAttribute("data-stage-index"), "0", "Home should select the first module");
  await page.keyboard.press("ArrowDown");
  assert.equal(await activePanel.getAttribute("data-stage-index"), "1", "ArrowDown should select the next module");

  await controls.nth(1).click();
  assert.equal(await controls.nth(1).getAttribute("aria-pressed"), "true", "manual selection should update the stepper");
  await page.waitForFunction(() => document.querySelector(".sfactory-map-stage[data-stage-active='true']")?.getAttribute("data-stage-index") === "2", undefined, { timeout: 5000 });
  const loopOrder = [3, 4, 0, 1, 2];
  for (const expectedIndex of loopOrder) {
    await page.waitForFunction((index) => document.querySelector(".sfactory-map-stage[data-stage-active='true']")?.getAttribute("data-stage-index") === String(index), expectedIndex, { timeout: 5000 });
  }
  report.results.push({ locale: "vi", interaction: "arrow/Home/End keyboard selection, direct selection, automatic progression and wraparound", status: "passed", automaticLoopAfterSelection: [2, ...loopOrder] });

  await page.emulateMedia({ reducedMotion: "reduce" });
  await controls.nth(2).click();
  assert.equal(await activePanel.getAttribute("data-stage-index"), "2", "manual selection should stay at the same panel when motion is reduced");

  const viewports = [320, 360, 390, 430, 660, 768, 820, 1024, 1059, 1060, 1280, 1440];
  for (const width of viewports) {
    await page.setViewportSize({ width, height: 900 });
    await alignMap(page);
    await page.waitForTimeout(80);
    const metrics = await page.evaluate(() => {
      const grid = document.querySelector(".sfactory-stage-grid");
      const group = document.querySelector("[aria-label='Chọn phân hệ nhà máy']");
      const active = document.querySelector(".sfactory-map-stage[data-stage-active='true']");
      const visual = active?.querySelector("[class*='stageVisual']");
      const content = active?.querySelector("[class*='stageContent']");
      const gridBounds = grid?.getBoundingClientRect();
      const visualBounds = visual?.getBoundingClientRect();
      const contentBounds = content?.getBoundingClientRect();
      return {
        viewport: window.innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        stepperDisplay: group ? getComputedStyle(group).display : "missing",
        stepperWidth: group?.clientWidth ?? 0,
        stepperScrollWidth: group?.scrollWidth ?? 0,
        gridWidth: grid?.scrollWidth ?? 0,
        gridClientWidth: grid?.clientWidth ?? 0,
        visibleCards: [...(grid?.querySelectorAll(".sfactory-map-stage") ?? [])].filter((card) => getComputedStyle(card).display !== "none").length,
        activeIndex: active?.getAttribute("data-stage-index") ?? null,
        sideBySide: Boolean(visualBounds && contentBounds && visualBounds.right <= contentBounds.left + 1),
        stacked: Boolean(visualBounds && contentBounds && visualBounds.bottom <= contentBounds.top + 1),
        mapLeft: gridBounds?.left ?? 0,
      };
    });
    assert.equal(metrics.documentWidth, width, `document must not overflow at ${width}px`);
    assert.equal(metrics.activeIndex, "2", `selected stage should persist while resizing at ${width}px`);
    assert.ok(metrics.stepperScrollWidth <= metrics.stepperWidth + 1 || width >= 1060, `stepper should fit without scrolling at ${width}px`);
    if (width < 1060) {
      assert.equal(metrics.visibleCards, 1, `narrow layout should show only the selected panel at ${width}px`);
      assert.equal(metrics.stepperDisplay, "grid", `stepper should be available at ${width}px`);
    } else {
      assert.equal(metrics.visibleCards, 5, `desktop layout should retain all five cards at ${width}px`);
      assert.equal(metrics.stepperDisplay, "none", `new stepper should not alter desktop at ${width}px`);
    }
    if (width >= 660 && width < 1060) assert.ok(metrics.sideBySide, `tablet card should place illustration beside content at ${width}px`);
    if (width < 660) assert.ok(metrics.stacked, `mobile card should stack illustration above content at ${width}px`);
    report.responsive.push(metrics);
    if ([320, 390, 660, 768, 1024, 1059, 1060, 1280, 1440].includes(width)) {
      await page.screenshot({ path: path.join(screenshotsDir, `vi-layout-${width}.png`), fullPage: false });
    }
  }

  await page.setViewportSize({ width: 390, height: 844 });
  const localeResponse = await page.goto(`${baseUrl}/en#sfactory`, { waitUntil: "domcontentloaded", timeout: 30000 });
  assert.equal(localeResponse?.status(), 200, "English homepage should load");
  await alignMap(page);
  await page.waitForTimeout(300);
  const englishControls = page.getByRole("group", { name: "Choose a factory module" }).getByRole("button");
  assert.equal(await englishControls.count(), 5, "English should expose all five step controls");
  await englishControls.nth(3).click();
  assert.equal(await page.locator(".sfactory-map-stage[data-stage-active='true']").getAttribute("data-stage-index"), "3", "English direct selection should update the same panel");
  report.results.push({ locale: "en", interaction: "five-stage selection", status: "passed" });

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload({ waitUntil: "domcontentloaded" });
  await alignMap(page);
  await page.waitForTimeout(700);
  assert.equal(await page.locator(".sfactory-map-stage[data-stage-active='true']").getAttribute("data-stage-index"), "0", "reduced motion should keep a stable initial panel");
  await page.getByRole("group", { name: "Choose a factory module" }).getByRole("button").nth(2).click();
  assert.equal(await page.locator(".sfactory-map-stage[data-stage-active='true']").getAttribute("data-stage-index"), "2", "manual selection should remain available with reduced motion");
  report.results.push({ locale: "en", interaction: "reduced motion with manual selection", status: "passed" });

  assert.deepEqual(report.errors.page, [], "browser should have no page errors");
  assert.deepEqual(report.errors.console, [], "browser should have no application console errors");
  report.status = "passed";
  await writeFile(path.join(evidenceDir, "browser-report.json"), `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify({ status: report.status, checks: report.results.length, viewportSamples: report.responsive.length, screenshotsDir, errors: report.errors }, null, 2));
  await context.close();
} catch (error) {
  report.status = "failed";
  report.failure = error instanceof Error ? error.stack : String(error);
  await writeFile(path.join(evidenceDir, "browser-report.json"), `${JSON.stringify(report, null, 2)}\n`);
  throw error;
} finally {
  await browser.close();
}
