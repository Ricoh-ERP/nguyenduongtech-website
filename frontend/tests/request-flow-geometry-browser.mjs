import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(path.resolve(process.cwd(), "package.json"));
const { chromium } = require("playwright");
const baseUrl = process.env.ND_REQUEST_FLOW_URL ?? "http://127.0.0.1:3046";
const evidence = path.resolve("../docs/nd-enterprise-ai/evidence/geometry-alignment/after");
await fs.mkdir(evidence, { recursive: true });

const report = {
  baseUrl,
  browser: "Chromium",
  capturedAt: new Date().toISOString(),
  commit: process.env.GIT_COMMIT ?? "uncommitted-working-tree",
  viewportCases: [],
  visibilityChecks: [],
  resizeCases: [],
  playbackSpeeds: [],
  screenshots: [],
  visiblePacketSamples: 0,
  maxCenterlineErrorCssPx: 0,
  centerlineFailures: [],
  consoleErrors: [],
  sampledPacketCounts: {},
  sampledEdgeCounts: {},
  routesWithPositiveSamples: [],
  runtimeErrors: [],
};

const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
report.browser = browser.version();
const errors = [];
const consoleErrors = [];
const contexts = [];

async function open(locale, options = {}) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1100 }, ...options });
  contexts.push(context);
  const page = await context.newPage();
  page.on("pageerror", (error) => errors.push(`${locale}: ${error.message}`));
  page.on("console", (message) => { if (message.type() === "error") consoleErrors.push(`${locale}: ${message.text()}`); });
  await page.goto(`${baseUrl}/${locale}`, { waitUntil: "domcontentloaded" });
  const root = page.locator('[data-flow-simulator="v3"]');
  await root.waitFor();
  await page.waitForTimeout(300);
  await page.evaluate(() => document.querySelector('[data-flow-simulator="v3"]')?.scrollIntoView({ block: "center" }));
  return { context, page, root };
}

async function screenshotMap(page, locale, label) {
  const file = `${locale}-${label}.png`;
  await page.locator("[data-flow-activity-map]").screenshot({ path: path.join(evidence, file), animations: "disabled" });
  report.screenshots.push(file);
}

async function sampleNow(page) {
  // Wait for geometry/style invalidations from an explicit seek, card selection,
  // viewport change, or content-visibility re-entry to reach the painted frame.
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  return page.evaluate(() => {
    const svg = document.querySelector("[data-flow-activity-map]");
    const root = document.querySelector('[data-flow-simulator="v3"]');
    const active = [...document.querySelectorAll("[data-flow-request-id][data-flow-token-kind]")]
      .filter((marker) => Number(marker.getAttribute("opacity")) > 0.9);
    const samples = [];
    const errors = [];
    const edgeCounts = {};
    const packetCounts = {};
    for (const marker of active) {
      const requestId = marker.getAttribute("data-flow-request-id");
      const tokenKind = marker.getAttribute("data-flow-token-kind");
      const key = `${requestId}/${tokenKind}`;
      packetCounts[key] = (packetCounts[key] ?? 0) + 1;
      const markerRect = marker.getBoundingClientRect();
      const actual = { x: markerRect.left + markerRect.width / 2, y: markerRect.top + markerRect.height / 2 };
      const edgeId = marker.getAttribute("data-flow-edge-id");
      const anchorId = marker.getAttribute("data-flow-hold-anchor-id");
      let expected;
      let edge = null;
      if (edgeId) {
        edge = svg?.querySelector(`[data-flow-edge-id="${edgeId}"]`);
        const progress = Number(marker.getAttribute("data-flow-progress"));
        if (!edge || !Number.isFinite(progress)) {
          errors.push({ key, edgeId, message: "missing exact visible edge or finite progress" });
          continue;
        }
        const length = edge.getTotalLength();
        const point = edge.getPointAtLength(length * Math.max(0, Math.min(1, progress)));
        const screen = new DOMPoint(point.x, point.y).matrixTransform(edge.getScreenCTM());
        expected = { x: screen.x, y: screen.y };
        edgeCounts[edgeId] = (edgeCounts[edgeId] ?? 0) + 1;
        if (getComputedStyle(edge).display === "none" || getComputedStyle(edge).visibility === "hidden" || getComputedStyle(edge).stroke === "none") errors.push({ key, edgeId, message: "packet route is not a visible stroke" });

        const endpointNode = (port) => {
          const anchorId = port?.includes(".") ? null : port;
          const nodeId = port?.split(".")[0];
          return anchorId ? svg.querySelector(`[data-flow-anchor-id="${anchorId}"]`)?.getAttribute("data-flow-anchor-owner") : nodeId;
        };
        const from = endpointNode(edge.getAttribute("data-flow-from-port"));
        const to = endpointNode(edge.getAttribute("data-flow-to-port"));
        const pointLocal = { x: point.x, y: point.y };
        for (const node of svg?.querySelectorAll("[data-flow-node]") ?? []) {
          if (node.dataset.flowNode === from || node.dataset.flowNode === to) continue;
          const rect = node.querySelector("rect");
          if (!rect) continue;
          const x = Number(rect.getAttribute("x")), y = Number(rect.getAttribute("y"));
          const width = Number(rect.getAttribute("width")), height = Number(rect.getAttribute("height"));
          if (pointLocal.x > x + 1 && pointLocal.x < x + width - 1 && pointLocal.y > y + 1 && pointLocal.y < y + height - 1) {
            errors.push({ key, edgeId, nodeId: node.dataset.flowNode, message: "route passes under an unrelated node box" });
          }
        }
      } else if (anchorId) {
        const anchor = svg?.querySelector(`[data-flow-anchor-id="${anchorId}"]`);
        if (!anchor) {
          errors.push({ key, anchorId, message: "missing declared hold anchor" });
          continue;
        }
        const anchorRect = anchor.getBoundingClientRect();
        expected = { x: anchorRect.left + anchorRect.width / 2, y: anchorRect.top + anchorRect.height / 2 };
      } else {
        errors.push({ key, message: "visible packet has neither edge nor hold anchor" });
        continue;
      }
      const errorPx = Math.hypot(actual.x - expected.x, actual.y - expected.y);
      samples.push({ requestId, tokenKind, edgeId, anchorId, progress: Number(marker.getAttribute("data-flow-progress")), phaseId: marker.getAttribute("data-flow-phase-id"), errorPx });
      if (errorPx > 1) errors.push({ key, edgeId, anchorId, errorPx, message: "rendered center is more than 1 CSS px off route" });
    }
    return { nowMs: Number(root?.getAttribute("data-flow-now")), viewport: { width: innerWidth, height: innerHeight }, samples, errors, packetCounts, edgeCounts };
  });
}

try {
  // Static responsive modes in both locales, including the requested wide desktop.
  for (const locale of ["vi", "en"]) {
    const { page } = await open(locale, { reducedMotion: "reduce" });
    await page.waitForFunction(() => document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowState === "reduced");
    const visibleAfterOffscreenInit = await sampleNow(page);
    assert.deepEqual(visibleAfterOffscreenInit.errors, [], `${locale} offscreen initialization must repaint exact marker centers when the simulator enters the viewport`);
    report.visibilityChecks.push({ locale, nowMs: visibleAfterOffscreenInit.nowMs, sampleCount: visibleAfterOffscreenInit.samples.length, aligned: true });
    for (const width of [1920, 1440, 1280, 1024, 820, 768, 430, 390, 360, 320]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.waitForTimeout(80);
      const result = await page.evaluate(() => {
        const root = document.querySelector('[data-flow-simulator="v3"]');
        const svg = root?.querySelector("[data-flow-activity-map]");
        const desktop = root?.querySelector("[class*=flowMapDesktop]");
        return {
          rootWidth: root?.getBoundingClientRect().width ?? 0,
          rootScrollWidth: root?.scrollWidth ?? 0,
          documentWidth: document.documentElement.clientWidth,
          documentScrollWidth: document.documentElement.scrollWidth,
          mapWidth: svg?.getBoundingClientRect().width ?? 0,
          mapHeight: svg?.getBoundingClientRect().height ?? 0,
          desktopDisplay: desktop ? getComputedStyle(desktop).display : "missing",
          mapAspect: svg?.getBoundingClientRect().width ? svg.getBoundingClientRect().width / svg.getBoundingClientRect().height : null,
          nowMs: Number(root?.getAttribute("data-flow-now")),
        };
      });
      assert.ok(result.documentScrollWidth <= result.documentWidth + 1, `${locale} ${width}px document overflow: ${JSON.stringify(result)}`);
      assert.ok(result.rootScrollWidth <= result.rootWidth + 1, `${locale} ${width}px simulator overflow: ${JSON.stringify(result)}`);
      if (width >= 1060) {
        assert.ok(result.mapWidth >= 1059, `${locale} ${width}px desktop SVG should be visible and measured`);
        assert.ok(Math.abs(result.mapAspect - (1280 / 560)) < 0.01, `${locale} ${width}px SVG aspect ratio changed: ${result.mapAspect}`);
        const finalPose = await sampleNow(page);
        assert.deepEqual(finalPose.errors, [], `${locale} ${width}px resize must preserve final packet/anchor alignment`);
        for (const sample of finalPose.samples) report.maxCenterlineErrorCssPx = Math.max(report.maxCenterlineErrorCssPx, sample.errorPx);
      } else {
        assert.equal(result.mapWidth, 0, `${locale} ${width}px must not measure the hidden desktop SVG`);
      }
      assert.equal(result.nowMs, 14700, `${locale} ${width}px resize must preserve reduced-motion final state`);
      report.viewportCases.push({ locale, width, ...result });
      if (locale === "vi" && width === 1920) await screenshotMap(page, locale, "desktop-1920-static");
    }
    await page.setViewportSize({ width: 720, height: 1000 });
    await page.waitForTimeout(100);
    const zoom = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scrollWidth: document.documentElement.scrollWidth, mapWidth: document.querySelector("[data-flow-activity-map]")?.getBoundingClientRect().width ?? 0 }));
    assert.ok(zoom.scrollWidth <= zoom.width + 1, `${locale} effective 200% viewport overflows horizontally: ${JSON.stringify(zoom)}`);
    assert.equal(zoom.mapWidth, 0, `${locale} effective 200% viewport does not expose a clipped desktop map`);
    report.viewportCases.push({ locale, zoom: "200% effective viewport (720px CSS width from 1440px desktop)", ...zoom });
  }

  // Exact, reversible virtual-time checkpoints for all important operation stages and returns.
  const { page: stillPage, root: stillRoot } = await open("vi", { reducedMotion: "reduce" });
  await stillPage.waitForFunction(() => document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowState === "reduced");
  await stillRoot.getByRole("button", { name: "Chạy lại toàn bộ kịch bản" }).click();
  await stillPage.waitForFunction(() => document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowNow === "0");
  const targets = [
    { time: 0, label: "ingress-start", request: "R01" },
    { time: 500, label: "fifo-admission", request: "R01" },
    { time: 1150, label: "parallel-split", request: "R01" },
    { time: 1950, label: "analytics-query", request: "R02" },
    { time: 2650, label: "semantic-ready", request: "R01" },
    { time: 3150, label: "parallel-merge", request: "R01" },
    { time: 3300, label: "queued-hold-and-analytics-summary", request: "R02" },
    { time: 5500, label: "return-r02", request: "R02" },
    { time: 9200, label: "return-r01", request: "R01" },
    { time: 13200, label: "abstention", request: "R04" },
    { time: 14200, label: "return-r03", request: "R03" },
    { time: 14700, label: "return-r04", request: "R04" },
  ];
  await screenshotMap(stillPage, "vi", "ingress-start");
  let last = 0;
  for (const target of targets.slice(1)) {
    while (last < target.time) {
      await stillRoot.getByRole("button", { name: "Tiến một mốc xử lý" }).click();
      const now = Number(await stillRoot.getAttribute("data-flow-now"));
      assert.ok(now > last, `step failed to advance from ${last}ms`);
      last = now;
      if (last > target.time) throw new Error(`no deterministic stage boundary for ${target.time}; stepped to ${last}`);
    }
    assert.equal(last, target.time, `expected exact deterministic checkpoint ${target.time}`);
    await stillRoot.locator(`[data-request-card="${target.request}"]`).click();
    const pose = await sampleNow(stillPage);
    report.centerlineFailures.push(...pose.errors.map((error) => ({ ...error, locale: "vi", atMs: target.time })));
    for (const sample of pose.samples) report.maxCenterlineErrorCssPx = Math.max(report.maxCenterlineErrorCssPx, sample.errorPx);
    assert.deepEqual(pose.errors, [], `route geometry at ${target.label}`);
    await screenshotMap(stillPage, "vi", target.label);
  }

  const { page: enStillPage, root: enStillRoot } = await open("en", { reducedMotion: "reduce" });
  await enStillPage.setViewportSize({ width: 1920, height: 1100 });
  await enStillPage.waitForFunction(() => document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowState === "reduced");
  await screenshotMap(enStillPage, "en", "desktop-1920-static");
  await enStillRoot.getByRole("button", { name: "Replay the complete scenario" }).click();
  await enStillPage.waitForFunction(() => document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowNow === "0");
  await screenshotMap(enStillPage, "en", "ingress-start");
  last = 0;
  for (const target of targets.slice(1)) {
    while (last < target.time) {
      await enStillRoot.getByRole("button", { name: "Next simulation stage" }).click();
      const now = Number(await enStillRoot.getAttribute("data-flow-now"));
      assert.ok(now > last, `EN step failed to advance from ${last}ms`);
      last = now;
      if (last > target.time) throw new Error(`EN has no deterministic stage boundary for ${target.time}; stepped to ${last}`);
    }
    assert.equal(last, target.time, `EN expected exact deterministic checkpoint ${target.time}`);
    await enStillRoot.locator(`[data-request-card="${target.request}"]`).click();
    const pose = await sampleNow(enStillPage);
    report.centerlineFailures.push(...pose.errors.map((error) => ({ ...error, locale: "en", atMs: target.time })));
    for (const sample of pose.samples) report.maxCenterlineErrorCssPx = Math.max(report.maxCenterlineErrorCssPx, sample.errorPx);
    assert.deepEqual(pose.errors, [], `EN route geometry at ${target.label}`);
    await screenshotMap(enStillPage, "en", target.label);
  }

  // A full, normal-speed cycle is sampled at animation-frame cadence against actual screen CTMs.
  const videoDir = path.join(evidence, "video-tmp");
  await fs.mkdir(videoDir, { recursive: true });
  const videoContext = await browser.newContext({ viewport: { width: 1440, height: 1100 }, recordVideo: { dir: videoDir, size: { width: 1440, height: 1100 } } });
  contexts.push(videoContext);
  const livePage = await videoContext.newPage();
  livePage.on("pageerror", (error) => errors.push(`vi-live: ${error.message}`));
  livePage.on("console", (message) => { if (message.type() === "error") consoleErrors.push(`vi-live: ${message.text()}`); });
  await livePage.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  const liveRoot = livePage.locator('[data-flow-simulator="v3"]');
  await liveRoot.waitFor();
  await livePage.waitForTimeout(300);
  await livePage.evaluate(() => document.querySelector('[data-flow-simulator="v3"]')?.scrollIntoView({ block: "center" }));
  await livePage.waitForFunction(() => document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowState === "playing");
  await livePage.evaluate(() => {
    window.__ndRouteSamples = [];
    window.__ndRouteSampling = true;
    const capture = () => {
      if (!window.__ndRouteSampling) return;
      const root = document.querySelector('[data-flow-simulator="v3"]');
      const svg = document.querySelector("[data-flow-activity-map]");
      if (!root || !svg) return;
      const frame = { nowMs: Number(root.dataset.flowNow), at: performance.now(), samples: [] };
      for (const marker of document.querySelectorAll("[data-flow-request-id][data-flow-token-kind]")) {
        if (Number(marker.getAttribute("opacity")) <= 0.9) continue;
        const markerRect = marker.getBoundingClientRect();
        const actual = { x: markerRect.left + markerRect.width / 2, y: markerRect.top + markerRect.height / 2 };
        const edgeId = marker.getAttribute("data-flow-edge-id"), anchorId = marker.getAttribute("data-flow-hold-anchor-id");
        let expected = null;
        if (edgeId) {
          const edge = svg.querySelector(`[data-flow-edge-id="${edgeId}"]`);
          if (!edge) continue;
          const progress = Number(marker.getAttribute("data-flow-progress"));
          const point = edge.getPointAtLength(edge.getTotalLength() * progress);
          const screen = new DOMPoint(point.x, point.y).matrixTransform(edge.getScreenCTM());
          expected = { x: screen.x, y: screen.y };
        } else if (anchorId) {
          const anchor = svg.querySelector(`[data-flow-anchor-id="${anchorId}"]`);
          if (!anchor) continue;
          const rect = anchor.getBoundingClientRect();
          expected = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        }
        if (expected) frame.samples.push({ requestId: marker.dataset.flowRequestId, tokenKind: marker.dataset.flowTokenKind, edgeId, anchorId, phaseId: marker.getAttribute("data-flow-phase-id"), responseStatus: svg.closest('[data-flow-simulator="v3"]')?.querySelector(`[data-request-card="${marker.dataset.flowRequestId}"]`)?.getAttribute("data-request-status"), errorPx: Math.hypot(actual.x - expected.x, actual.y - expected.y) });
      }
      window.__ndRouteSamples.push(frame);
      requestAnimationFrame(capture);
    };
    requestAnimationFrame(capture);
  });
  await livePage.waitForFunction(() => document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowState === "complete", null, { timeout: 22000 });
  const fullCycle = await livePage.evaluate(() => ({ frames: window.__ndRouteSamples }));
  const preAnswerArrivals = fullCycle.frames.flatMap((frame) => frame.samples)
    .filter((sample) => sample.tokenKind === "request" && sample.phaseId === "return" && sample.anchorId === `requester-${sample.requestId}`);
  for (const requestId of ["R01", "R02", "R03", "R04"]) {
    const arrivalSamples = preAnswerArrivals.filter((sample) => sample.requestId === requestId);
    assert.ok(arrivalSamples.length > 0, `${requestId} did not visibly arrive before delivery`);
    assert.ok(arrivalSamples.every((sample) => !["completed", "abstained"].includes(sample.responseStatus)), `${requestId} displayed its answer before the packet reached the requester`);
  }
  report.preAnswerArrivalSamples = preAnswerArrivals.map(({ requestId, phaseId, anchorId, responseStatus }) => ({ requestId, phaseId, anchorId, responseStatus }));
  assert.equal(new Set(preAnswerArrivals.map((sample) => sample.requestId)).size, 4, "all four responses must reach their requester before their answer is displayed");
  await livePage.locator("[data-flow-activity-map]").screenshot({ path: path.join(evidence, "vi-full-cycle-final.png"), animations: "disabled" });
  report.screenshots.push("vi-full-cycle-final.png");
  await videoContext.close();
  const video = livePage.video();
  if (video) {
    const videoPath = await video.path();
    await fs.copyFile(videoPath, path.join(evidence, "vi-route-alignment-full-cycle.webm"));
    report.screenshots.push("vi-route-alignment-full-cycle.webm");
  }
  await fs.rm(videoDir, { recursive: true, force: true });

  const edgeCounts = {};
  const packetCounts = {};
  for (const frame of fullCycle.frames) for (const sample of frame.samples) {
    report.visiblePacketSamples += 1;
    report.maxCenterlineErrorCssPx = Math.max(report.maxCenterlineErrorCssPx, sample.errorPx);
    const packetKey = `${sample.requestId}/${sample.tokenKind}`;
    packetCounts[packetKey] = (packetCounts[packetKey] ?? 0) + 1;
    if (sample.edgeId) edgeCounts[sample.edgeId] = (edgeCounts[sample.edgeId] ?? 0) + 1;
    if (sample.errorPx > 1) report.centerlineFailures.push({ ...sample, atMs: frame.nowMs });
  }
  report.sampledPacketCounts = packetCounts;
  report.sampledEdgeCounts = edgeCounts;
  report.routesWithPositiveSamples = Object.entries(packetCounts).filter(([, count]) => count > 0).map(([route]) => route);
  assert.ok(report.visiblePacketSamples > 100, `full-cycle real-time capture was insufficient: ${report.visiblePacketSamples}`);
  for (const route of ["R01/request", "R02/request", "R03/request", "R04/request", "R01/semantic", "R01/keyword", "R03/semantic", "R03/keyword", "R04/semantic", "R04/keyword"]) {
    assert.ok(packetCounts[route] > 0, `real-time route/token was not sampled: ${route}`);
  }
  assert.deepEqual(report.centerlineFailures, [], "actual rendered packet centers remain within one CSS pixel of their visible route");
  assert.ok(report.maxCenterlineErrorCssPx <= 1, `maximum centerline error is ${report.maxCenterlineErrorCssPx}px`);

  // Verify the same animation clock survives desktop/tablet transitions, both paused and playing.
  const { page: resizePage, root: resizeRoot } = await open("vi", { reducedMotion: "no-preference" });
  await resizePage.waitForFunction(() => document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowState === "playing");
  await resizePage.waitForFunction(() => Number(document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowNow) >= 1000);
  await resizeRoot.getByRole("button", { name: "Tạm dừng mô phỏng" }).click();
  await resizeRoot.locator("[data-request-card='R03']").click();
  const pausedAt = Number(await resizeRoot.getAttribute("data-flow-now"));
  await resizePage.setViewportSize({ width: 820, height: 1000 });
  await resizePage.waitForTimeout(150);
  assert.equal(Number(await resizeRoot.getAttribute("data-flow-now")), pausedAt, "desktop→tablet preserves paused time");
  assert.equal(await resizeRoot.getAttribute("data-flow-state"), "paused");
  assert.equal(await resizeRoot.locator("[data-response-request]").getAttribute("data-response-request"), "R03");
  assert.equal(await resizeRoot.locator("[data-flow-token][opacity='0.96']").count(), 0, "hidden desktop SVG markers are not measured/painted on tablet");
  await resizePage.setViewportSize({ width: 1440, height: 1000 });
  await resizePage.waitForTimeout(120);
  assert.equal(Number(await resizeRoot.getAttribute("data-flow-now")), pausedAt, "tablet→desktop preserves paused time");
  assert.equal(await resizeRoot.locator("[data-response-request]").getAttribute("data-response-request"), "R03");
  await resizeRoot.getByRole("button", { name: "Chạy mô phỏng" }).click();
  await resizePage.waitForFunction((time) => Number(document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowNow) > time, pausedAt);
  const runningAt = Number(await resizeRoot.getAttribute("data-flow-now"));
  await resizePage.setViewportSize({ width: 1024, height: 1000 });
  await resizePage.waitForTimeout(100);
  await resizePage.setViewportSize({ width: 1280, height: 1000 });
  await resizePage.waitForFunction((time) => Number(document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowNow) >= time, runningAt);
  assert.equal(await resizeRoot.getAttribute("data-flow-state"), "playing", "desktop→tablet→desktop preserves active playback");
  assert.equal(await resizeRoot.locator("[data-response-request]").getAttribute("data-response-request"), "R03");
  const resizeResult = { pausedAt, runningAt, resumedAt: Number(await resizeRoot.getAttribute("data-flow-now")), selectedRequest: "R03", preserved: true };
  report.resizeCases.push(resizeResult);
  await resizeRoot.getByRole("button", { name: "Tạm dừng mô phỏng" }).click();

  // Check the measured clock rate for explicit 0.5× and 1.5× playback.
  for (const speed of [0.5, 1.5]) {
    await resizeRoot.getByRole("button", { name: "Chạy lại toàn bộ kịch bản" }).click();
    await resizeRoot.getByRole("button", { name: "Tạm dừng mô phỏng" }).click();
    const speedLabel = `${speed}×`;
    await resizeRoot.getByRole("button", { name: speedLabel }).click();
    await resizeRoot.getByRole("button", { name: "Chạy mô phỏng" }).click();
    await resizePage.waitForFunction(() => document.querySelector('[data-flow-simulator="v3"]')?.dataset.flowState === "playing");
    const start = Number(await resizeRoot.getAttribute("data-flow-now"));
    const wallStart = await resizePage.evaluate(() => performance.now());
    await resizePage.waitForTimeout(800);
    const end = Number(await resizeRoot.getAttribute("data-flow-now"));
    const wallElapsedMs = await resizePage.evaluate((startedAt) => performance.now() - startedAt, wallStart);
    await resizeRoot.getByRole("button", { name: "Tạm dừng mô phỏng" }).click();
    const delta = end - start;
    assert.ok(wallElapsedMs >= 760 && wallElapsedMs <= 1300, `${speedLabel} wall-clock sample window ${wallElapsedMs}ms`);
    assert.ok(speed === 0.5 ? delta >= 150 && delta <= 750 : delta >= 850 && delta <= 1550, `${speedLabel} elapsed simulated time ${delta}ms`);
    const sample = await sampleNow(resizePage);
    assert.deepEqual(sample.errors, [], `${speedLabel} marker centerline alignment`);
    report.playbackSpeeds.push({ speed, start, end, delta, wallElapsedMs, sampleCount: sample.samples.length, maxErrorCssPx: Math.max(0, ...sample.samples.map((item) => item.errorPx)) });
  }

  report.runtimeErrors = errors;
  report.consoleErrors = consoleErrors;
  const knownHydrationErrors = errors.filter((error) => error.includes("Minified React error #418"));
  const otherPageErrors = errors.filter((error) => !error.includes("Minified React error #418"));
  report.pageErrorSummary = {
    totalPageErrors: errors.length,
    reactHydration418: knownHydrationErrors.length,
    otherPageErrors: otherPageErrors.length,
    note: "React hydration #418 is tracked separately; it was also present in prior V3 homepage browser evidence and its cause is not isolated by this SVG route test.",
  };
  assert.deepEqual(otherPageErrors, [], "no new browser runtime errors outside the known hydration #418");
  assert.deepEqual(consoleErrors.filter((error) => !error.includes("Minified React error #418")), [], "no new browser console errors");
  report.testResults = {
    exactVisiblePathCenterline: report.centerlineFailures.length === 0 && report.maxCenterlineErrorCssPx <= 1 ? "pass" : "fail",
    positiveRealTimeSamplesForAllRequestAndBranchTokens: report.routesWithPositiveSamples.length === 10 ? "pass" : "fail",
    responsiveViewportAndResizeChecks: report.viewportCases.length === 22 && report.resizeCases.every((item) => item.preserved) ? "pass" : "fail",
    offscreenToVisibleRepaint: report.visibilityChecks.length === 2 && report.visibilityChecks.every((item) => item.aligned) ? "pass" : "fail",
    playbackSpeeds: report.playbackSpeeds.length === 2 ? "0.5x and 1.5x pass" : "fail",
    pageErrors: otherPageErrors.length === 0 ? `0 non-#418 page errors; ${knownHydrationErrors.length} React hydration #418 errors separately recorded` : "fail",
    consoleErrors: consoleErrors.filter((error) => !error.includes("Minified React error #418")).length === 0 ? "no new console errors" : "fail",
  };
  report.buildId = await fs.readFile(path.resolve(".next/BUILD_ID"), "utf8").catch(() => "unknown");
  report.viewBox = "0 0 1280 560";
  report.locales = ["vi", "en"];
  await fs.writeFile(path.join(evidence, "geometry-report.json"), `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify(report, null, 2));
} finally {
  for (const context of contexts.reverse()) await context.close().catch(() => {});
  await browser.close();
}
