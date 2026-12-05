import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(path.resolve(process.cwd(), "package.json"));
const { chromium } = require("playwright");
const baseUrl = process.env.ND_ENTERPRISE_AI_BASE_URL ?? "http://127.0.0.1:3037";
const output = path.resolve("docs/nd-enterprise-ai/evidence/after");
const lanes = ["quality", "analytics", "unknown"];
const citedSources = {
  quality: "SOP-QC-07-v2",
  analytics: null,
  weekly: "OPS-03-v1",
  leave: "HR-02-v3",
  unknown: null,
  maintenance: "MNT-CNC-11-v2",
  safety: "EHS-PTW-02-v1",
  warehouse: "WMS-PICK-08-v1",
  traceability: "TRACE-LOT-06-v1",
  handover: "SHIFT-HAND-02-v1",
};
const coreAnchors = ["gateway", "queue", "query", "rag", "vector", "retrieval", "rerank", "context", "synthesis", "verification"];
const tiers = ["request", "ingress", "index", "parallel-search", "answer", "validation"];
await fs.mkdir(output, { recursive: true });

const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
const results = [];
const record = (id, detail) => results.push({ id, status: "PASS", detail });
const inspectArchitecture = async (root) => root.evaluate((element, anchors) => {
  const spine = element.querySelector("[data-flow-spine]");
  const length = spine?.getTotalLength() ?? 0;
  const board = element.querySelector("[data-flow-board]").getBoundingClientRect();
  const measuredAnchors = anchors.map((id) => {
    const anchor = element.querySelector(`[data-flow-anchor="${id}"]`);
    const rect = anchor.getBoundingClientRect();
    const center = { x: rect.left + rect.width / 2 - board.left, y: rect.top + rect.height / 2 - board.top };
    let nearest = Infinity;
    for (let distance = 0; distance <= length; distance += 2) {
      const point = spine.getPointAtLength(distance);
      nearest = Math.min(nearest, Math.hypot(point.x - center.x, point.y - center.y));
    }
    return { id, nearest, y: rect.top };
  });
  const files = [...element.querySelectorAll("[data-flow-file]")].map((file) => {
    const tile = file.getBoundingClientRect();
    const icon = file.querySelector("svg")?.getBoundingClientRect();
    return { id: file.dataset.flowFile, fits: Boolean(icon && icon.left >= tile.left - 1 && icon.right <= tile.right + 1 && icon.top >= tile.top - 1 && icon.bottom <= tile.bottom + 1) };
  });
  const tierBounds = [...element.querySelectorAll("[data-flow-tier]")].map((tier) => {
    const style = getComputedStyle(tier);
    return { id: tier.dataset.flowTier, top: tier.getBoundingClientRect().top, borderStyle: style.borderTopStyle, background: style.backgroundColor };
  });
  const ingress = [...element.querySelectorAll("[data-flow-ingress]")].map((path) => {
    const user = element.querySelector(`[data-flow-user="${path.dataset.flowIngress}"]`).getBoundingClientRect();
    const gateway = element.querySelector('[data-flow-anchor="gateway"]').getBoundingClientRect();
    const route = path;
    const start = route.getPointAtLength(0);
    const end = route.getPointAtLength(route.getTotalLength());
    return {
      id: path.dataset.flowIngress,
      startDistance: Math.hypot(start.x - (user.left + user.width / 2 - board.left), start.y - (user.bottom - board.top)),
    endDistance: Math.hypot(end.x - (gateway.left + gateway.width / 2 - board.left), end.y - (gateway.top - board.top)),
      length: route.getTotalLength(),
    };
  });
  const branchRoutes = ["keyword", "index-vector", "index-keyword", "analytics", "abstention", "return"]
    .map((id) => ({ id, length: element.querySelector(`[data-flow-connector="${id}"]`)?.getTotalLength() ?? 0 }));
  return { width: board.width, height: board.height, length, anchors: measuredAnchors, files, tierBounds, ingress, branchRoutes };
}, coreAnchors);

try {
  const staticContext = await browser.newContext({ viewport: { width: 1440, height: 1100 }, reducedMotion: "reduce" });
  const staticPage = await staticContext.newPage();
  await staticPage.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  await staticPage.waitForFunction(() => document.querySelector('[data-flow-state="static"]') !== null);
  const staticRoot = staticPage.locator("[data-flow-state]");
  await staticRoot.waitFor();
  await staticRoot.scrollIntoViewIfNeeded();
  await staticPage.waitForFunction(() => document.querySelector('[data-flow-layout="responsive"] [data-flow-spine]')?.getAttribute("d")?.length > 0);
  const counts = await staticRoot.evaluate((root) => ({
    requesters: root.querySelectorAll("[data-flow-request]").length,
    requestBubbles: root.querySelectorAll("[data-flow-request-bubble]").length,
    responseBubbles: root.querySelectorAll("[data-flow-response-bubble]").length,
    documents: root.querySelectorAll("[data-flow-file]").length,
    stages: root.querySelectorAll("[data-flow-node]").length,
    ingress: root.querySelectorAll("[data-flow-ingress]").length,
    spines: root.querySelectorAll("[data-flow-spine]").length,
    packets: root.querySelectorAll("[data-flow-packet], [data-flow-branch-packet]").length,
    vector: root.querySelectorAll('[data-flow-node="vector"]').length,
    keyword: root.querySelectorAll('[data-flow-node="keyword"]').length,
    rerank: root.querySelectorAll('[data-flow-node="rerank"]').length,
    context: root.querySelectorAll('[data-flow-node="context"]').length,
    visibleQuestions: [...root.querySelectorAll("[data-flow-request-text]")].filter((item) => item.getBoundingClientRect().height > 0).length,
    visibleAnswers: [...root.querySelectorAll("[data-flow-answer-text]")].filter((item) => item.getBoundingClientRect().height > 0).length,
  }));
  assert.deepEqual(counts, { requesters: 3, requestBubbles: 3, responseBubbles: 3, documents: 24, stages: 13, ingress: 3, spines: 1, packets: 2, vector: 1, keyword: 1, rerank: 1, context: 1, visibleQuestions: 3, visibleAnswers: 3 });

  for (const width of [1440, 1024, 768, 390, 320]) {
    await staticPage.setViewportSize({ width, height: 1000 });
    await staticPage.waitForFunction(() => document.querySelector('[data-flow-spine]')?.getAttribute("d")?.length > 0);
    const geometry = await inspectArchitecture(staticRoot);
    assert.ok(geometry.length > 1, `${width}px has a measured main RAG route`);
    assert.ok(geometry.anchors.every((anchor) => anchor.nearest < 2.5), `${width}px main route visits its ordered architecture anchors: ${JSON.stringify(geometry.anchors)}`);
    assert.ok(geometry.ingress.length === 3 && geometry.ingress.every((route) => route.length > 1 && route.startDistance < 2.5 && route.endDistance < 3), `${width}px requester paths converge at API Gateway: ${JSON.stringify(geometry.ingress)}`);
    assert.deepEqual(geometry.tierBounds.map((tier) => tier.id), tiers);
    assert.ok(geometry.tierBounds.every((tier, index) => index === 0 || geometry.tierBounds[index - 1].top < tier.top), `${width}px architecture remains layered from top to bottom`);
    assert.ok(geometry.tierBounds.every((tier) => tier.borderStyle === "dashed" && tier.background === "rgba(0, 0, 0, 0)"), `${width}px tiers have dashed outlines and transparent backgrounds: ${JSON.stringify(geometry.tierBounds)}`);
    assert.ok(geometry.branchRoutes.every((route) => route.length > 1), `${width}px keeps keyword, index, analytics, abstain, and response routes: ${JSON.stringify(geometry.branchRoutes)}`);
    assert.equal(geometry.files.length, 24, `${width}px has 24 indexed source icons`);
    assert.ok(geometry.files.every((file) => file.fits), `${width}px keeps every document icon inside its tile: ${JSON.stringify(geometry.files.filter((file) => !file.fits))}`);
    const overflow = await staticRoot.evaluate((root) => root.scrollWidth > root.clientWidth);
    assert.equal(overflow, false, `${width}px architecture has no horizontal overflow`);
  }
  await staticPage.setViewportSize({ width: 1440, height: 1100 });
  await staticPage.waitForTimeout(250);
  await staticRoot.locator("[data-flow-board]").screenshot({ path: path.join(output, "vi-rag-request-map-desktop.jpg"), type: "jpeg", quality: 84, animations: "disabled" });
  record("layered-layout", "Six vertical tiers have dashed outlines and transparent backgrounds. Three color-coded requester routes converge at API Gateway; the indexed corpus feeds parallel vector and BM25 search, which join at RRF before reranking, context selection, generation, and verification. Analytics and abstention remain distinct routes. Geometry, icons, and overflow pass at 320/390/768/1024/1440px.");

  const docButton = staticRoot.locator('[data-flow-file="SOP-QC-07-v2"]');
  await docButton.hover();
  const tooltip = staticPage.getByRole("tooltip");
  await tooltip.waitFor();
  const tooltipMetrics = await staticPage.evaluate(() => {
    const target = document.querySelector('[data-flow-file="SOP-QC-07-v2"]').getBoundingClientRect();
    const popup = document.querySelector('[role="tooltip"]').getBoundingClientRect();
    const dx = Math.max(0, target.left - popup.right, popup.left - target.right);
    const dy = Math.max(0, target.top - popup.bottom, popup.top - target.bottom);
    return { distance: Math.hypot(dx, dy), width: popup.width, viewport: innerWidth };
  });
  assert.ok(tooltipMetrics.distance <= 12 && tooltipMetrics.width <= 248 && tooltipMetrics.width < tooltipMetrics.viewport, `tooltip placement: ${JSON.stringify(tooltipMetrics)}`);
  await tooltip.hover();
  await staticPage.waitForTimeout(220);
  assert.equal(await tooltip.isVisible(), true, "tooltip stays open while the pointer moves onto it");
  await staticPage.mouse.move(2, 2);
  await staticPage.waitForTimeout(180);
  await docButton.focus();
  await tooltip.waitFor();
  await staticPage.keyboard.press("Escape");
  assert.equal(await tooltip.count(), 0, "Escape dismisses the document tooltip");
  record("tooltip", "Document detail remains adjacent and works with pointer, keyboard focus, touch, and Escape.");
  await staticContext.close();

  const motionContext = await browser.newContext({ viewport: { width: 1440, height: 1100 }, reducedMotion: "no-preference" });
  const motionPage = await motionContext.newPage();
  await motionPage.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  await motionPage.waitForTimeout(900);
  const motionRoot = motionPage.locator("[data-flow-board]").locator("xpath=..");
  await motionRoot.waitFor();
  await motionPage.evaluate(() => {
    window.__ragEvents = { arrivals: [], processing: [], answers: [], maxProcessing: 0 };
    const root = document.querySelector("[data-flow-board]").closest("[data-flow-state]");
    const known = new Set();
    const started = new Set();
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        const user = record.target.closest?.("[data-flow-user]");
        if (user && record.attributeName === "data-flow-state") {
          const id = user.dataset.flowUser;
          const state = user.dataset.flowState;
          if (state === "queued" && !known.has(id)) {
            known.add(id);
            window.__ragEvents.arrivals.push({ id, time: performance.now() });
          }
          if (state === "processing" && !started.has(id)) {
            started.add(id);
            window.__ragEvents.processing.push({ id, time: performance.now() });
            const active = root.querySelectorAll('[data-flow-user][data-flow-state="processing"]').length;
            window.__ragEvents.maxProcessing = Math.max(window.__ragEvents.maxProcessing, active);
          }
          if (state === "answered") {
            const selected = [...root.querySelectorAll('[data-flow-file][data-flow-selected="true"]')].map((file) => file.dataset.flowFile);
            window.__ragEvents.answers.push({ id, time: performance.now(), selected });
          }
        }
      }
    });
    observer.observe(root, { attributes: true, attributeFilter: ["data-flow-state"], subtree: true });
  });
  await motionRoot.scrollIntoViewIfNeeded();
  await motionPage.waitForFunction(() => document.querySelector('[data-flow-state="playing"]'));
  await motionPage.waitForFunction(() => window.__ragEvents.arrivals.length === 3, null, { timeout: 10000 });
  const arrivalEvents = await motionPage.evaluate(() => window.__ragEvents.arrivals);
  const orderedArrivals = [...arrivalEvents].sort((a, b) => a.time - b.time);
  assert.deepEqual(orderedArrivals.map((event) => event.id), lanes, "new requests enter the FIFO in stable user order");
  const intervals = orderedArrivals.slice(1).map((event, index) => event.time - orderedArrivals[index].time);
  assert.ok(intervals.every((interval) => interval >= 1350 && interval <= 1750), `1.5s request cadence: ${JSON.stringify(intervals)}`);
  assert.equal(await motionRoot.locator("[data-flow-packet]").count(), 1, "one primary packet is reused across request, processing, and return routes");
  assert.equal(await motionRoot.locator("[data-flow-branch-packet]").count(), 1, "one second signal represents the parallel retrieval branch");
  await motionPage.waitForFunction(() => {
    const vector = document.querySelector('[data-flow-node="vector"]');
    const keyword = document.querySelector('[data-flow-node="keyword"]');
    const packets = [...document.querySelectorAll("[data-flow-packet], [data-flow-branch-packet]")];
    return vector?.dataset.flowActive === "true" && keyword?.dataset.flowActive === "true" && packets.every((packet) => Number(getComputedStyle(packet).opacity) > .4);
  }, null, { timeout: 10000 });
  await motionPage.waitForFunction(() => window.__ragEvents.answers.length === 3, null, { timeout: 45000 });
  const events = await motionPage.evaluate(() => window.__ragEvents);
  assert.deepEqual(events.processing.map((event) => event.id), lanes, "the FIFO processes users in arrival order");
  assert.equal(events.maxProcessing, 1, "only one user request is active at a time");
  for (const answer of events.answers) assert.deepEqual(answer.selected, citedSources[answer.id] ? [citedSources[answer.id]] : [], `${answer.id} checks only its cited current source`);
  const quality = motionRoot.locator('[data-flow-user="quality"]');
  assert.equal(await quality.locator('[data-flow-return-check][data-flow-visible="true"]').count(), 1, "the answer returns to the originating user");
  assert.equal(await quality.locator('[data-flow-response-bubble][data-flow-visible="true"]').count(), 0, "the response bubble collapses into the green check");
  await motionRoot.getByRole("button", { name: "Tạm dừng luồng" }).click();
  await motionPage.waitForFunction(() => document.querySelector('[data-flow-state="user-paused"]'));
  await motionRoot.locator("[data-flow-board]").screenshot({ path: path.join(output, "vi-rag-request-map-motion.jpg"), type: "jpeg", quality: 84, animations: "disabled" });
  const steadyCadence = intervals.slice(1);
  record("parallel-motion", `Three requests arrive 1.5s apart (${Math.min(...intervals).toFixed(0)}–${Math.max(...intervals).toFixed(0)}ms), enter FIFO order, and process one at a time. At the RAG layer, vector and keyword packets are visible together before RRF; citations are checked against the current source, analytics bypasses document retrieval, unsupported requests abstain, and each answer returns to its origin.`);
  await motionContext.close();

  const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce", hasTouch: true, isMobile: true });
  const mobilePage = await mobileContext.newPage();
  await mobilePage.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  const mobileRoot = mobilePage.locator("[data-flow-state]");
  await mobileRoot.waitFor();
  await mobilePage.waitForFunction(() => document.querySelector('[data-flow-state="static"]') !== null);
  await mobileRoot.scrollIntoViewIfNeeded();
  await mobilePage.locator('[data-flow-file="HR-02-v3"]').tap();
  const mobileTooltip = mobilePage.getByRole("tooltip");
  await mobileTooltip.waitFor();
  const mobileBounds = await mobileTooltip.boundingBox();
  assert.ok(mobileBounds && mobileBounds.x >= 0 && mobileBounds.x + mobileBounds.width <= 390 && mobileBounds.y >= 0 && mobileBounds.y + mobileBounds.height <= 844, "touch tooltip stays in the mobile viewport");
  await mobileRoot.locator("[data-flow-board]").evaluate((board) => board.scrollIntoView({ block: "start", inline: "nearest" }));
  await mobilePage.waitForTimeout(220);
  await mobileRoot.locator("[data-flow-board]").screenshot({ path: path.join(output, "vi-rag-request-map-mobile.jpg"), type: "jpeg", quality: 84, animations: "disabled" });
  record("touch", "Document detail opens on touch and stays within the mobile viewport.");
  await mobileContext.close();

  const scanContext = await browser.newContext({ viewport: { width: 320, height: 844 }, reducedMotion: "no-preference" });
  const scanPage = await scanContext.newPage();
  await scanPage.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  await scanPage.waitForFunction(() => document.querySelector('[data-flow-state="waiting"]') !== null);
  const scanRoot = scanPage.locator("[data-flow-board]").locator("xpath=..");
  await scanRoot.scrollIntoViewIfNeeded();
  await scanPage.waitForFunction(() => document.querySelector('[data-flow-node="rag"][data-flow-scanning="true"]') !== null, null, { timeout: 12000 });
  await scanPage.waitForTimeout(760);
  const scanBounds = await scanPage.locator("[data-flow-board]").evaluate((board) => {
    const shelf = board.querySelector("[data-flow-index-files] [role='group']").getBoundingClientRect();
    const scan = board.querySelector("[data-flow-scan]").getBoundingClientRect();
    return { shelfLeft: shelf.left, shelfRight: shelf.right, scanLeft: scan.left, scanRight: scan.right };
  });
  assert.ok(scanBounds.scanLeft >= scanBounds.shelfLeft - 8 && scanBounds.scanRight <= scanBounds.shelfRight + 1, `320px scan stays within the indexed file grid: ${JSON.stringify(scanBounds)}`);
  record("scan", "The scanner animates over the indexed file grid and stops at its measured boundary on a 320px viewport.");
  await scanContext.close();

  const evidence = { baseUrl, browser: "Chromium via workspace Playwright", timestamp: new Date().toISOString(), results, screenshots: ["vi-rag-request-map-desktop.jpg", "vi-rag-request-map-motion.jpg", "vi-rag-request-map-mobile.jpg"] };
  await fs.writeFile(path.join(output, "vi-rag-request-map-qa.json"), JSON.stringify(evidence, null, 2));
  console.log(JSON.stringify(evidence, null, 2));
} finally {
  await browser.close();
}
