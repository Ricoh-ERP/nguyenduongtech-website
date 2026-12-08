import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(path.resolve(process.cwd(), "package.json"));
const { chromium } = require("playwright");
const baseUrl = process.env.ND_REQUEST_FLOW_URL ?? "http://127.0.0.1:3044";
const evidence = path.resolve("../docs/nd-enterprise-ai/evidence/geometry-alignment/after/product-regression");
const widths = [1920, 1440, 1280, 1024, 820, 768, 430, 390, 360, 320];
const report = { baseUrl, browser: "Chromium", capturedAt: new Date().toISOString(), responsive: [], screenshots: [], checkpoints: [], interaction: [], runtimeErrors: [], externalRequests: [], storageWrites: [], performance: {} };
await fs.mkdir(evidence, { recursive: true });

const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
report.browser = browser.version();
const pageErrors = [];
let recordRequests = false;
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
const page = await context.newPage();
// The production homepage hydrates a number of sections before the simulator
// effect runs; allow slower CI/loaded hosts enough time to reach its stable UI.
page.setDefaultTimeout(30000);
page.on("pageerror", (error) => pageErrors.push(error.message));
page.on("request", (request) => {
  if (!recordRequests) return;
  const url = new URL(request.url());
  if (url.origin !== new URL(baseUrl).origin && !["data:", "blob:"].includes(url.protocol)) report.externalRequests.push({ method: request.method(), url: request.url(), type: request.resourceType() });
});
await page.addInitScript(() => {
  window.__simFetchCalls = [];
  window.__simStorageWrites = [];
  window.__simLongTasks = [];
  if (PerformanceObserver.supportedEntryTypes?.includes("longtask")) {
    const observer = new PerformanceObserver((entries) => window.__simLongTasks.push(...entries.getEntries().map((entry) => ({ durationMs: entry.duration, startTimeMs: entry.startTime }))));
    observer.observe({ type: "longtask", buffered: true });
  }
  const fetchOriginal = window.fetch;
  window.fetch = function(input, init) {
    window.__simFetchCalls.push(String(input));
    return fetchOriginal.call(this, input, init);
  };
  const setItemOriginal = Storage.prototype.setItem;
  Storage.prototype.setItem = function(key, value) {
    window.__simStorageWrites.push({ key: String(key) });
    return setItemOriginal.call(this, key, value);
  };
});

async function captureRoot(targetPage, root, filename) {
  const reveal = await targetPage.addStyleTag({ content: '[data-flow-simulator="v3"] section { content-visibility: visible !important; contain: none !important; contain-intrinsic-size: unset !important; }' });
  await root.evaluate((element) => {
    document.querySelectorAll("body *").forEach((node) => {
      if (!(node instanceof HTMLElement) || element.contains(node)) return;
      const position = getComputedStyle(node).position;
      if (position === "fixed" || position === "sticky") node.setAttribute("data-simulator-screenshot-hidden", "true");
    });
  });
  const hide = await targetPage.addStyleTag({ content: "[data-simulator-screenshot-hidden='true'] { visibility:hidden !important; }" });
  const output = path.join(evidence, filename);
  await root.screenshot({ path: output, type: "jpeg", quality: 76, animations: "disabled" });
  await hide.evaluate((node) => node.remove());
  await reveal.evaluate((node) => node.remove());
  await root.evaluate(() => document.querySelectorAll("[data-simulator-screenshot-hidden]").forEach((node) => node.removeAttribute("data-simulator-screenshot-hidden")));
  report.screenshots.push(filename);
}

try {
  for (const locale of ["vi", "en"]) {
    recordRequests = false;
    await page.goto(`${baseUrl}/${locale}`, { waitUntil: "domcontentloaded" });
    const root = page.locator('[data-flow-simulator="v3"]');
    await root.waitFor();
    await page.waitForFunction(() => document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowState === "reduced");
    await root.scrollIntoViewIfNeeded();
    recordRequests = true;
    assert.equal(await root.locator("[data-request-card]").count(), 4, `${locale}: four persistent request cards`);
    assert.equal(await root.locator("[data-flow-activity-map]").count(), 1, `${locale}: desktop SVG process map exists`);
    assert.equal(await root.locator("[data-flow-tablet-step]").count(), 5, `${locale}: tablet process groups exist`);
    assert.equal(await root.locator("[data-response-request]").count(), 1, `${locale}: one selected response inspector`);

    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(100);
      const result = await root.evaluate((element) => {
        const display = (selector) => getComputedStyle(element.querySelector(selector)).display;
        const parentDisplay = (selector) => getComputedStyle(element.querySelector(selector).parentElement).display;
        const tiles = [...element.querySelectorAll("[data-doc-id]")];
        const columns = getComputedStyle(element.querySelector("[class*=documentGrid]")).gridTemplateColumns.split(" ").length;
        return {
          containerWidth: element.clientWidth,
          containerScrollWidth: element.scrollWidth,
          documentWidth: document.documentElement.clientWidth,
          documentScrollWidth: document.documentElement.scrollWidth,
          desktopMap: parentDisplay("[data-flow-activity-map]"),
          tabletMap: parentDisplay("[data-flow-tablet-step]"),
          mobileStepper: display("[aria-label*=\"processing steps\"], [aria-label*=\"bước xử lý\"]"),
          requestCount: element.querySelectorAll("[data-request-card]").length,
          visibleDocs: tiles.length,
          selectedDocs: tiles.filter((item) => item.dataset.docSelected === "true").length,
          gridColumns: columns,
          libraryHeadingBottom: element.querySelector("[data-library-heading]").getBoundingClientRect().bottom,
          libraryCountTop: element.querySelector("[data-library-count]").getBoundingClientRect().top,
          requestGridColumns: getComputedStyle(element.querySelector("[class*=requestGrid]")).gridTemplateColumns.split(" ").length,
          state: element.dataset.flowState,
          nowMs: Number(element.dataset.flowNow),
        };
      });
      assert.ok(result.documentScrollWidth <= result.documentWidth + 1, `${locale} ${width}px page width: ${JSON.stringify(result)}`);
      assert.ok(result.containerScrollWidth <= result.containerWidth + 1, `${locale} ${width}px simulator width: ${JSON.stringify(result)}`);
      assert.equal(result.requestCount, 4);
      assert.equal(result.state, "reduced");
      assert.equal(result.nowMs, 14700);
    assert.equal(await root.getByRole("button", { name: locale === "vi" ? "Chạy mô phỏng" : "Play simulation" }).isDisabled(), true, `${locale}: reduced motion disables autoplay while retaining stage controls`);
      if (width < 660) {
        assert.equal(result.desktopMap, "none", `${width}px must not shrink the desktop graph`);
        assert.equal(result.visibleDocs, 3, `${width}px initially shows only selected request candidates`);
        assert.equal(result.gridColumns, 2, `${width}px library uses two columns`);
        assert.equal(result.requestGridColumns, width <= 360 ? 1 : 2, `${width}px request cards remain readable at narrow widths`);
        if (width <= 360) assert.ok(result.libraryCountTop >= result.libraryHeadingBottom - 1, `${width}px corpus count sits below its heading`);
      } else if (width < 1060) {
        assert.equal(result.desktopMap, "none", `${width}px uses a tablet layout`);
        assert.ok(result.tabletMap !== "none", `${width}px shows tablet process groups`);
        assert.equal(result.gridColumns, width <= 820 ? 2 : 4, `${width}px library keeps record IDs readable in narrow tablets`);
      } else {
        assert.notEqual(result.desktopMap, "none", `${width}px shows the full desktop map`);
        assert.equal(result.tabletMap, "none", `${width}px does not duplicate tablet layout`);
        assert.equal(result.gridColumns, 4, `${width}px desktop library uses four columns`);
      }
      report.responsive.push({ locale, width, ...result });

      const outputPath = path.join(evidence, `${locale}-${width}.jpg`);
      await captureRoot(page, root, path.basename(outputPath));
    }
  }

  recordRequests = false;
  await page.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  const root = page.locator('[data-flow-simulator="v3"]');
  await root.waitFor();
  await page.waitForFunction(() => document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowState === "reduced");
  await root.scrollIntoViewIfNeeded();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.waitForFunction(() => document.querySelectorAll('[data-flow-simulator="v3"] [data-doc-id]').length === 24);
  await page.evaluate(() => { window.__simFetchCalls.length = 0; window.__simStorageWrites.length = 0; });
  recordRequests = true;
  await root.locator("[data-request-card='R03']").click();
  assert.equal(await root.locator("[data-response-request]").getAttribute("data-response-request"), "R03");
  await root.locator("[data-request-card='R02']").click();
  assert.equal(await root.locator("[data-response-request]").getAttribute("data-response-request"), "R02");
  assert.equal(await root.locator("[data-request-card='R01']").getAttribute("data-request-status"), "completed", "a completed answer remains on its original card when focus changes");
  await root.locator("[data-request-card='R01']").click();
  const invokingDocument = root.locator("[data-doc-id='SOP-QC-07-v2']");
  await invokingDocument.focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await dialog.waitFor();
  assert.match(await dialog.innerText(), /SOP-QC-07-v2/);
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  await page.waitForFunction(() => document.activeElement?.getAttribute("data-doc-id") === "SOP-QC-07-v2", null, { timeout: 1000 });
  assert.equal(await page.evaluate(() => document.activeElement?.getAttribute("data-doc-id")), "SOP-QC-07-v2", "Escape restores focus to the invoking document tile after the dialog exit transition");
  await captureRoot(page, root, "vi-source-inspector.jpg");
  assert.equal(await root.locator("[data-doc-id]").count(), 24, "all 24 source records can be inspected on desktop");
  report.interaction.push("Request selection preserves answer identity; indexed source dialog opens with source metadata and closes on Escape; all 24 documents are reachable.");

  await page.setViewportSize({ width: 390, height: 844 });
  const revealAll = root.getByRole("button", { name: /Mở toàn bộ 24 hồ sơ|Open all 24 records/ });
  await revealAll.click();
  assert.equal(await root.locator("[data-doc-id]").count(), 24, "mobile can expand the full document library");
  await root.getByRole("button", { name: /Lưu trữ|Archived/ }).click();
  assert.equal(await root.locator("[data-doc-id]").count(), 1, "archived filter exposes the one archived version");
  assert.equal(await root.locator("[data-doc-selected='true']").count(), 0, "archived source is never selected as evidence");
  report.interaction.push("Mobile expands all 24 indexed files on demand; the archive filter reveals one excluded historical version.");

  const mediaCalls = await page.evaluate(() => ({ fetch: window.__simFetchCalls, storage: window.__simStorageWrites }));
  report.storageWrites = mediaCalls.storage;
  assert.deepEqual(mediaCalls.fetch.filter((url) => url.includes("/api/")), [], "the simulator makes no API calls");
  assert.deepEqual(mediaCalls.storage, [], "the simulator stores no visitor or scenario state");
  assert.deepEqual(report.externalRequests.filter((request) => /\/(api\/|socket\.io|api\/ws)/i.test(new URL(request.url).pathname)), [], "the simulator makes no API, Socket.IO, or WebSocket calls");

  await root.locator("[data-request-card='R02']").click();
  await captureRoot(page, root, "vi-analytics-result.jpg");
  await root.locator("[data-request-card='R04']").click();
  await captureRoot(page, root, "vi-abstention-result.jpg");
  await root.locator("[data-request-card='R01']").click();

  const manualContext = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "no-preference", isMobile: true, hasTouch: true });
  const manualPage = await manualContext.newPage();
  await manualPage.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  const manualRoot = manualPage.locator('[data-flow-simulator="v3"]');
  await manualRoot.waitFor();
  await manualRoot.scrollIntoViewIfNeeded();
  await manualPage.waitForTimeout(1200);
  assert.equal(await manualRoot.getAttribute("data-flow-now"), "0", "mobile never autoplays");
  const mobileCandidates = await manualRoot.locator("[data-doc-id]").count();
  assert.ok(mobileCandidates >= 3 && mobileCandidates <= 6, `mobile starts with only relevant candidate tiles: ${mobileCandidates}`);
  await manualRoot.getByRole("button", { name: "Tiến một mốc xử lý" }).click();
  assert.equal(await manualRoot.getAttribute("data-flow-now"), "500", "mobile stage control seeks deterministically");
  await manualRoot.getByRole("button", { name: "1.5×" }).click();
  assert.equal(await manualRoot.getByRole("button", { name: "1.5×" }).getAttribute("aria-pressed"), "true", "speed can be selected explicitly");
  await manualRoot.getByRole("button", { name: "1×" }).click();
  await manualRoot.getByRole("button", { name: "Chạy lại toàn bộ kịch bản" }).click();
  assert.equal(await manualRoot.getAttribute("data-flow-now"), "0", "replay resets the fixture state");
  await manualRoot.getByRole("button", { name: "Chạy mô phỏng" }).click();
  await manualPage.waitForFunction(() => Number(document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowNow) >= 500);
  await manualRoot.getByRole("button", { name: "Tạm dừng mô phỏng" }).click();
  const pausedAt = Number(await manualRoot.getAttribute("data-flow-now"));
  await manualPage.waitForTimeout(500);
  assert.equal(Number(await manualRoot.getAttribute("data-flow-now")), pausedAt, "explicit pause freezes the simulation clock");
  report.interaction.push("Mobile stays paused on load, supports explicit play, pause, replay, and deterministic stepping.");
  await manualContext.close();

  const offscreenContext = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: "no-preference" });
  const offscreenPage = await offscreenContext.newPage();
  await offscreenPage.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  const offscreenRoot = offscreenPage.locator('[data-flow-simulator="v3"]');
  await offscreenRoot.waitFor();
  await offscreenRoot.scrollIntoViewIfNeeded();
  await offscreenPage.waitForFunction(() => document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowState === "playing");
  await offscreenPage.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await offscreenPage.waitForFunction(() => document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowState === "paused");
  const offscreenAt = Number(await offscreenRoot.getAttribute("data-flow-now"));
  await offscreenPage.waitForTimeout(500);
  assert.equal(Number(await offscreenRoot.getAttribute("data-flow-now")), offscreenAt, "offscreen simulation pauses without losing its clock");
  await offscreenRoot.scrollIntoViewIfNeeded();
  await offscreenPage.waitForFunction((resumeAt) => {
    const root = document.querySelector('[data-flow-simulator="v3"]');
    return root?.dataset.flowState === "playing" && Number(root.dataset.flowNow) > resumeAt;
  }, offscreenAt);
  report.interaction.push("Desktop simulation pauses offscreen, preserves its identity/time, and resumes at the same deterministic point when visible again.");
  await offscreenContext.close();

  const liveContext = await browser.newContext({ viewport: { width: 1440, height: 1100 }, reducedMotion: "no-preference" });
  const livePage = await liveContext.newPage();
  await livePage.addInitScript(() => {
    window.__simLongTasks = [];
    if (PerformanceObserver.supportedEntryTypes?.includes("longtask")) {
      const observer = new PerformanceObserver((entries) => window.__simLongTasks.push(...entries.getEntries().map((entry) => ({ durationMs: entry.duration, startTimeMs: entry.startTime }))));
      observer.observe({ type: "longtask", buffered: true });
    }
  });
  await livePage.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  const liveRoot = livePage.locator('[data-flow-simulator="v3"]');
  await liveRoot.waitFor();
  await liveRoot.scrollIntoViewIfNeeded();
  await livePage.waitForFunction(() => document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowState === "playing", null, { timeout: 10000 });
  const checkpoints = [
    { atMs: 2000, active: "R02" },
    { atMs: 3000, active: ["R01", "R02"], waiting: ["R03", "R04"] },
    { atMs: 3350, active: "R02" },
    { atMs: 4050, active: "R02" },
    { atMs: 5500, completed: "R02", active: "R03" },
    { atMs: 5700, active: ["R01", "R03"], waiting: ["R04"] },
    { atMs: 9200, completed: "R01", active: "R04" },
    { atMs: 14200, completed: "R03", active: "R04" },
    { atMs: 14700, abstained: "R04" },
  ];
  for (const checkpoint of checkpoints) {
    await livePage.waitForFunction((target) => Number(document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowNow) >= target, checkpoint.atMs, { timeout: 20000 });
    if (checkpoint.atMs < 14700) await liveRoot.getByRole("button", { name: "Tạm dừng mô phỏng" }).click();
    else await livePage.waitForFunction(() => document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowState === "complete");
    const actualMs = Number(await liveRoot.getAttribute("data-flow-now"));
    assert.ok(Math.abs(actualMs - checkpoint.atMs) <= 350, `browser capture is near ${checkpoint.atMs}ms: ${actualMs}ms`);
    const focusId = [2000, 3350, 4050, 5500].includes(checkpoint.atMs) ? "R02" : [3000, 5700].includes(checkpoint.atMs) ? "R01" : checkpoint.atMs === 9200 ? "R01" : checkpoint.atMs === 14200 ? "R03" : "R04";
    await liveRoot.locator(`[data-request-card="${focusId}"]`).click();
    if (checkpoint.atMs === 2000) {
      await liveRoot.locator("[data-request-card='R02']").click();
      assert.equal(await liveRoot.locator('[data-analytics-lane="R02"] tbody tr th[scope="row"]').count(), 0, "analytics rows stay hidden while the metrics query runs");
      assert.equal(await liveRoot.locator('[data-analytics-lane="R02"] tfoot').count(), 0, "analytics totals stay hidden before aggregation");
      assert.equal(await liveRoot.locator('[data-analytics-lane="R02"] strong').filter({ hasText: "—" }).count(), 2, "summary values are not exposed before aggregation");
    }
    if (checkpoint.atMs === 3350) {
      await liveRoot.locator("[data-request-card='R02']").click();
      assert.equal(await liveRoot.locator('[data-analytics-lane="R02"] tbody tr th[scope="row"]').count(), 3, "monthly rows appear only after query completion");
      assert.equal(await liveRoot.locator('[data-analytics-lane="R02"] tfoot').count(), 0, "totals wait for the summary stage");
    }
    if (checkpoint.atMs === 4050) {
      await liveRoot.locator("[data-request-card='R02']").click();
      assert.equal(await liveRoot.locator('[data-analytics-lane="R02"] tfoot').count(), 1, "totals appear after the summary stage completes");
      assert.ok((await liveRoot.locator('[data-analytics-lane="R02"]').innerText()).includes("825"));
    }
    if (checkpoint.atMs === 3000) {
      const queueText = await liveRoot.locator('[aria-label="Thứ tự FIFO"]').innerText();
      assert.ok(queueText.includes("R03") && queueText.includes("R04"), `both requests wait at 3.0s: ${queueText}`);
      assert.equal(await liveRoot.locator('[data-retrieval-branch="semantic"]').getAttribute("data-branch-ready"), "true");
      assert.equal(await liveRoot.locator('[data-retrieval-branch="keyword"]').getAttribute("data-branch-ready"), "true");
      assert.equal(await liveRoot.locator("[data-doc-selected='true']").count(), 0, "retrieval ranks appear before evidence is selected");
      assert.equal(await liveRoot.locator("[data-doc-id='SOP-QC-07-v2']").getAttribute("data-doc-selected"), null, "a retrieved candidate is not marked as evidence until the gate");
    }
    if (checkpoint.atMs === 5500) {
      await liveRoot.locator("[data-request-card='R01']").click();
      assert.equal(await liveRoot.locator("[data-doc-selected='true']").count(), 0, "evidence stays hidden while the context gate runs");
      await liveRoot.locator("[data-request-card='R02']").click();
    }
    if (checkpoint.atMs === 5700) {
      await liveRoot.locator("[data-request-card='R01']").click();
      assert.equal(await liveRoot.locator("[data-doc-id='SOP-QC-07-v2']").getAttribute("data-doc-selected"), "true", "the supported source appears after the context gate completes");
    }
    if (checkpoint.completed) assert.equal(await liveRoot.locator(`[data-request-card="${checkpoint.completed}"]`).getAttribute("data-request-status"), "completed");
    if (Array.isArray(checkpoint.active)) {
      for (const id of checkpoint.active) assert.equal(await liveRoot.locator(`[data-request-card="${id}"]`).getAttribute("data-request-status"), "processing");
    } else if (typeof checkpoint.active === "string") {
      assert.equal(await liveRoot.locator(`[data-request-card="${checkpoint.active}"]`).getAttribute("data-request-status"), "processing");
    }
    if (checkpoint.abstained) assert.equal(await liveRoot.locator(`[data-request-card="${checkpoint.abstained}"]`).getAttribute("data-request-status"), "abstained");
    await captureRoot(livePage, liveRoot, `vi-t-${checkpoint.atMs}.jpg`);
    report.checkpoints.push({ targetMs: checkpoint.atMs, actualMs, focusRequest: focusId });
    if (checkpoint.atMs < 14700) await liveRoot.getByRole("button", { name: "Chạy mô phỏng" }).click();
  }
  report.interaction.push("Visible desktop autoplay captured and checked bounded concurrency, FIFO waiting, out-of-order delivery, grounded evidence, and explicit abstention at fixture checkpoints.");
  const liveDesktopLongTasks = await livePage.evaluate(() => window.__simLongTasks);
  const livePerformance = await livePage.evaluate(() => {
    const tasks = window.__simLongTasks;
    const navigation = performance.getEntriesByType("navigation")[0];
    const scripts = performance.getEntriesByType("resource").filter((entry) => entry.initiatorType === "script");
    return {
      longTaskCount: tasks.length,
      maxLongTaskMs: tasks.length ? Math.max(...tasks.map((task) => task.durationMs)) : 0,
      navigationTtfbMs: navigation?.responseStart ?? null,
      scriptTransferBytesObserved: scripts.reduce((sum, entry) => sum + (entry.transferSize || 0), 0),
      caveat: "Single local Chromium run without CPU/network throttling; long tasks include initial page hydration and are diagnostic, not a controlled performance budget comparison.",
    };
  });
  await liveContext.close();

  const noJsContext = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
  const noJsPage = await noJsContext.newPage();
  await noJsPage.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  const noJsStory = await noJsPage.locator('[data-flow-simulator="v3"] noscript').evaluate((element) => element.textContent ?? "");
  for (const required of ["SOP-QC-07-v2", "OPS-03-v1", "3.300", "không có căn cứ phù hợp"]) assert.ok(noJsStory.includes(required), `no-JS fallback includes ${required}`);
  const noJsScreenshot = "vi-no-javascript-story.jpg";
  await noJsPage.locator('[data-flow-simulator="v3"] noscript section').screenshot({ path: path.join(evidence, noJsScreenshot), type: "jpeg", quality: 80, animations: "disabled" });
  report.screenshots.push(noJsScreenshot);
  report.interaction.push("No-JavaScript fallback contains the grounded QA/operations answers, analytics outcome, and explicit abstention.");
  await noJsContext.close();

  report.runtimeErrors = pageErrors;
  assert.deepEqual(pageErrors.filter((message) => !message.includes("Minified React error #418")), [], "no new application runtime errors");
  report.performance = { ...livePerformance, desktopLongTasks: liveDesktopLongTasks };
  await fs.writeFile(path.join(evidence, "browser-report.json"), `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}
