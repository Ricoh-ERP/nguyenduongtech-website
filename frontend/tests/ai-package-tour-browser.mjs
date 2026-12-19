import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const baseUrl = process.env.AI_PACKAGE_TOUR_URL ?? "http://127.0.0.1:18445";
const evidenceDir = path.resolve(
  process.env.AI_PACKAGE_TOUR_EVIDENCE_DIR ??
    "../docs/homepage-2026-refresh/evidence/ai-package-tour/local/multi-popover",
);
const screenshotDir = path.join(evidenceDir, "screenshots");
await mkdir(screenshotDir, { recursive: true });

const featureCases = [
  {
    packageId: "knowledge",
    featureId: "private-rag",
    source: "/images/cinematic/06-control-center.png",
    vi: "tiến độ, tồn kho và đơn hàng theo quyền",
    en: "role-based questions on production progress, stock and orders",
  },
  {
    packageId: "knowledge",
    featureId: "knowledge-documents",
    source: "/industries/smart-workstation.webp",
    vi: "Dùng SOP, tài liệu kỹ thuật và hướng dẫn bảo trì",
    en: "Use SOPs, technical manuals and maintenance guides",
  },
  {
    packageId: "knowledge",
    featureId: "erp-sql-connectors",
    source: "/industries/ot-integration.webp",
    vi: "Chuẩn hóa API kết nối dữ liệu ERP hoặc SQL hiện có",
    en: "Standardize APIs to connect existing ERP or SQL data",
  },
  {
    packageId: "workflow",
    featureId: "ocr-documents",
    source: "/industries/traceprint-line.webp",
    vi: "vận đơn, PO và phiếu kho bằng OCR",
    en: "waybills, POs and warehouse slips with OCR",
  },
  {
    packageId: "workflow",
    featureId: "trigger-tasks",
    source: "/industries/ot-integration.webp",
    vi: "Phát hiện sai lệch để kích hoạt tác vụ",
    en: "Detect discrepancies and trigger the relevant",
  },
  {
    packageId: "workflow",
    featureId: "event-orchestration",
    source: "/industries/smart-workstation.webp",
    vi: "ERP, MES, WMS và TMS",
    en: "ERP, MES, WMS and TMS",
  },
  {
    packageId: "vision",
    featureId: "predictive-maintenance",
    source: "/industries/ot-integration.webp",
    vi: "rung động và nhiệt độ",
    en: "vibration and temperature signals",
  },
  {
    packageId: "vision",
    featureId: "aqc-ppe-vision",
    source: "/industries/traceprint-line.webp",
    vi: "AI Vision kiểm tra lỗi AQC",
    en: "AI Vision for AQC defect inspection",
  },
  {
    packageId: "vision",
    featureId: "aps-tms-optimization",
    source: "/images/cinematic/04-warehouse.png",
    vi: "lịch APS và tuyến giao hàng TMS",
    en: "APS schedules and TMS delivery routes",
  },
];

const report = {
  baseUrl,
  browser: "Chromium",
  generatedAt: new Date().toISOString(),
  checks: [],
  geometry: [],
  responsive: [],
  errors: { page: [], console: [], external: [] },
};

async function navigateWithNetworkRetry(page, url) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      return await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
    } catch (error) {
      if (attempt === 2 || !String(error).includes("ERR_NETWORK_CHANGED")) throw error;
      await page.waitForTimeout(350 * (attempt + 1));
    }
  }
  throw new Error(`Navigation retries exhausted for ${url}`);
}

async function alignPricing(page) {
  await page.evaluate(() => {
    const section = document.getElementById("ai-packages");
    section?.scrollIntoView({ block: "start", behavior: "instant" });
  });
  await page.waitForFunction(() => {
    const top = document.getElementById("ai-packages")?.getBoundingClientRect().top;
    return top !== undefined && top >= 0 && top < 220;
  });
}

async function openPackage(page, packageId) {
  const card = page.locator(`[data-package-card="${packageId}"]`);
  await card.locator("h4").hover();
  await page.waitForFunction((id) => {
    const popups = [...document.querySelectorAll("[data-package-tour]")];
    return popups.length === 3 && popups.every((popup) => popup.dataset.packageTour === id);
  }, packageId);
  await page.waitForFunction((id) => {
    const svg = document.querySelector("[data-tour-connector]");
    return svg?.dataset.tourPackageId === id &&
      [...svg.querySelectorAll("[data-tour-connector-path]")].length === 3 &&
      [...svg.querySelectorAll("[data-tour-connector-path]")].every((path) =>
        (path.getAttribute("d")?.length ?? 0) > 10,
      );
  }, packageId);
  await page.locator(`[data-package-tour="${packageId}"] img`).evaluateAll(async (images) => {
    await Promise.all(images.map((image) => image.decode()));
  });
  return card;
}

async function verifyConnector(page, featureId) {
  return page.evaluate((id) => {
    const label = document.querySelector(`[data-package-feature-label="${id}"]`);
    const popup = document.querySelector(`[data-package-tour][data-tour-feature-id="${id}"]`);
    const svg = document.querySelector("[data-tour-connector]");
    const path = svg?.querySelector(`[data-tour-connector-path="${id}"]`);
    const matrix = svg?.getScreenCTM();
    if (!label || !popup || !path || !matrix) return { ok: false, reason: "missing geometry" };

    const a = label.getBoundingClientRect();
    const p = popup.getBoundingClientRect();
    const side = path.dataset.tourSide;
    const clamp = (value, low, high) => Math.max(low, Math.min(value, high));
    let expectedStart;
    let expectedEnd;
    if (side === "left") {
      expectedStart = { x: a.left, y: clamp(p.top + p.height / 2, a.top, a.bottom) };
      expectedEnd = { x: p.right, y: clamp(expectedStart.y, p.top + 12, p.bottom - 12) };
    } else if (side === "right") {
      expectedStart = { x: a.right, y: clamp(p.top + p.height / 2, a.top, a.bottom) };
      expectedEnd = { x: p.left, y: clamp(expectedStart.y, p.top + 12, p.bottom - 12) };
    } else if (side === "top") {
      expectedStart = { x: a.left + a.width / 2, y: a.top };
      expectedEnd = { x: clamp(expectedStart.x, p.left + 12, p.right - 12), y: p.bottom };
    } else if (side === "bottom") {
      expectedStart = { x: a.left + a.width / 2, y: a.bottom };
      expectedEnd = { x: clamp(expectedStart.x, p.left + 12, p.right - 12), y: p.top };
    } else {
      return { ok: false, reason: `unknown side ${side}` };
    }

    const length = path.getTotalLength();
    const first = path.getPointAtLength(0).matrixTransform(matrix);
    const last = path.getPointAtLength(length).matrixTransform(matrix);
    const anchorError = Math.hypot(first.x - expectedStart.x, first.y - expectedStart.y);
    const popupError = Math.hypot(last.x - expectedEnd.x, last.y - expectedEnd.y);
    return {
      ok: Number.isFinite(length) && length > 0 && Math.max(anchorError, popupError) <= 1,
      length,
      side,
      anchorError,
      popupError,
      error: Math.max(anchorError, popupError),
      label: { x: a.x, y: a.y, width: a.width, height: a.height },
      popup: { x: p.x, y: p.y, width: p.width, height: p.height },
      expectedStart,
      actualStart: { x: first.x, y: first.y },
      expectedEnd,
      actualEnd: { x: last.x, y: last.y },
      viewport: { width: window.innerWidth, height: window.innerHeight },
    };
  }, featureId);
}

async function verifyPackageGeometry(page, packageId, locale) {
  const cases = featureCases.filter((item) => item.packageId === packageId);
  for (const item of cases) {
    const popup = page.locator(`[data-package-tour="${packageId}"][data-tour-feature-id="${item.featureId}"]`);
    const trigger = page.locator(`[data-package-feature-id="${item.featureId}"]`);
    await trigger.hover();
    await page.waitForFunction((id) => {
      const selected = document.querySelector(`[data-package-tour][data-tour-feature-id="${id}"]`);
      return selected?.getAttribute("data-tour-selected") === "true";
    }, item.featureId);
    assert.equal(await popup.count(), 1, `${item.featureId} has its own popup`);
    assert.equal(await page.locator(`[data-package-tour="${packageId}"]`).count(), 3);
    assert.equal(await popup.getAttribute("data-tour-source"), "nd-system-2026-html");

    const copy = (await popup.locator("p").innerText()).toLowerCase();
    assert.ok(copy.includes(item[locale].toLowerCase()), `${locale} detail for ${item.featureId}`);
    const image = await popup.locator("img").evaluate((element) => ({
      src: new URL(element.currentSrc).searchParams.get("url") ?? new URL(element.currentSrc).pathname,
      width: element.naturalWidth,
      height: element.naturalHeight,
      alt: element.alt,
    }));
    assert.ok(image.src.includes(item.source), `${item.featureId} uses its existing local image`);
    assert.ok(image.width > 50 && image.height > 20, `${item.featureId} image is decoded at thumbnail resolution`);
    assert.ok(image.alt.length > 8, `${item.featureId} keeps localized alt text`);

    await page.waitForFunction((id) => {
      const path = document.querySelector(`[data-tour-connector-path="${id}"]`);
      return path?.getAttribute("d")?.length > 10;
    }, item.featureId);
    const geometry = await verifyConnector(page, item.featureId);
    assert.equal(geometry.ok, true, `${item.featureId} connector is on its label and popup: ${geometry.error}px`);
    report.geometry.push({ locale, packageId, featureId: item.featureId, ...geometry });
    report.checks.push({ locale, featureId: item.featureId, state: "independent popup content and exact label connector", status: "passed" });
  }
}

const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
report.browser = `Chromium ${browser.version()}`;

try {
  for (const locale of ["vi", "en"]) {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1120 },
      reducedMotion: "no-preference",
    });
    const page = await context.newPage();
    page.setDefaultTimeout(20000);
    page.on("pageerror", (error) => report.errors.page.push(`${locale}: ${error.message}`));
    page.on("console", (message) => {
      if (message.type() !== "error") return;
      const error = `${locale}: ${message.text()}`;
      if (
        message.text().includes("static.cloudflareinsights.com") &&
        message.text().includes("Content Security Policy")
      ) report.errors.external.push(error);
      else if (
        message.text().includes("wss://neurosus.com/socket.io") ||
        message.text().includes("[useChatSocket] Initial connect failed") ||
        message.text().includes("net::ERR_NETWORK_CHANGED")
      ) report.errors.external.push(error);
      else report.errors.console.push(error);
    });
    const response = await navigateWithNetworkRetry(page, `${baseUrl}/${locale}`);
    assert.equal(response?.status(), 200, `${locale} homepage responds successfully`);
    await page.locator("[data-package-card]").first().waitFor({ state: "visible" });
    await page.waitForFunction(() => document.querySelector("[data-tour-ready]")?.getAttribute("data-tour-ready") === "true");
    await alignPricing(page);
    assert.equal(await page.locator("[data-package-card]").count(), 3);
    assert.equal(await page.locator("[data-package-feature-id]").count(), 9);

    for (const packageId of ["knowledge", "workflow", "vision"]) {
      await openPackage(page, packageId);
      assert.equal(await page.locator(`[data-package-tour="${packageId}"]`).count(), 3,
        `${packageId} reveals exactly three popups at once`);
      assert.equal(await page.locator(`[data-tour-connector-path]`).count(), 3,
        `${packageId} has three independent connector paths`);
      await page.waitForTimeout(2200);
      assert.equal(await page.locator(`[data-package-tour="${packageId}"]`).count(), 3,
        "the three popups remain visible; there is no timed slide advancement");
      await verifyPackageGeometry(page, packageId, locale);
      if (locale === "vi" && packageId === "knowledge") {
        await page.screenshot({ path: path.join(screenshotDir, "vi-three-popups-1440.png") });
      }
      await page.keyboard.press("Escape");
      await page.waitForFunction(() => document.querySelectorAll("[data-package-tour]").length === 0);
      await page.waitForTimeout(150);
    }

    const keyboardTrigger = page.locator('[data-package-feature-id="private-rag"]');
    await keyboardTrigger.focus();
    await page.waitForFunction(() => document.querySelectorAll('[data-package-tour="knowledge"]').length === 3);
    await page.keyboard.press("Escape");
    await page.waitForFunction(() => document.querySelectorAll("[data-package-tour]").length === 0);
    await page.waitForTimeout(150);
    report.checks.push({ locale, state: "keyboard focus opens three panels; Escape dismisses", status: "passed" });

    for (const width of [1440, 1280, 1024, 768, 390, 360, 320]) {
      await page.setViewportSize({ width, height: width < 500 ? 900 : 1050 });
      await alignPricing(page);
      // Use focus to keep the responsive assertions independent of pointer
      // position changes while the inline popup stack is inserted below the card.
      const responsiveTrigger = page.locator('[data-package-feature-id="ocr-documents"]');
      await responsiveTrigger.evaluate((element) => element.blur());
      await responsiveTrigger.focus();
      if (width < 768) {
        await page.waitForTimeout(150);
        const mobileState = await page.evaluate(() => ({
          viewport: window.innerWidth,
          document: document.documentElement.scrollWidth,
          popups: document.querySelectorAll("[data-package-tour]").length,
          connectors: document.querySelectorAll("[data-tour-connector]").length,
          expanded: document.activeElement?.getAttribute("aria-expanded"),
        }));
        assert.ok(mobileState.document <= mobileState.viewport, `${locale} no horizontal overflow at ${width}px`);
        assert.equal(mobileState.popups, 0, `${width}px keyboard focus must not open annotation popups`);
        assert.equal(mobileState.connectors, 0, `${width}px must not render popup connectors`);
        assert.equal(mobileState.expanded, "false", `${width}px checklist remains collapsed`);
        report.responsive.push({ locale, ...mobileState });
        if (locale === "vi" && [390, 320].includes(width)) {
          await page.screenshot({ path: path.join(screenshotDir, `vi-no-tour-mobile-${width}.png`), fullPage: true });
        }
        await responsiveTrigger.blur();
        continue;
      }
      await page.waitForFunction(() => document.querySelectorAll('[data-package-tour="workflow"]').length === 3);
      await page.waitForFunction(() => {
        const svg = document.querySelector("[data-tour-connector]");
        return [...(svg?.querySelectorAll("[data-tour-connector-path]") ?? [])].every((path) => path.getAttribute("d")?.length > 10);
      });
      await page.waitForTimeout(260);
      const metrics = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
        card: (() => {
          const rect = document.querySelector('[data-package-card="workflow"]')?.getBoundingClientRect();
          return rect ? { x: rect.x, y: rect.y, width: rect.width, height: rect.height } : null;
        })(),
        popups: [...document.querySelectorAll('[data-package-tour="workflow"]')].map((popup) => {
          const rect = popup.getBoundingClientRect();
          return { x: rect.x, y: rect.y, width: rect.width, height: rect.height, position: getComputedStyle(popup).position };
        }),
      }));
      assert.ok(metrics.document <= metrics.viewport, `${locale} no horizontal overflow at ${width}px`);
      assert.equal(metrics.popups.length, 3);
      if (width < 1280) {
        assert.ok(metrics.popups.every((popup) => popup.position !== "fixed"), `${width}px uses stacked inline popups`);
        assert.ok(metrics.popups[0].y >= metrics.card.y + metrics.card.height - 1,
          `${width}px popup stack follows the selected pricing card`);
      } else {
        assert.ok(metrics.popups.every((popup) => popup.position === "fixed"), `${width}px uses the desktop zigzag layout`);
        for (let i = 0; i < metrics.popups.length; i += 1) {
          for (let j = i + 1; j < metrics.popups.length; j += 1) {
            const a = metrics.popups[i]; const b = metrics.popups[j];
            const overlap = a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
            assert.equal(overlap, false, `${width}px popups do not overlap each other: ${JSON.stringify({a,b})}`);
          }
        }
      }
      for (const item of featureCases.filter((entry) => entry.packageId === "workflow")) {
        const geometry = await verifyConnector(page, item.featureId);
        assert.equal(geometry.ok, true, `${width}px ${item.featureId} endpoint error ${geometry.error}px`);
      }
      report.responsive.push({ locale, ...metrics });
      await page.locator('[data-package-feature-id="event-orchestration"]').blur().catch(() => {});
      if (locale === "vi" && [1440, 390, 320].includes(width)) {
        await page.screenshot({ path: path.join(screenshotDir, `vi-three-popups-${width}.png`), fullPage: width < 500 });
      }
      await page.keyboard.press("Escape");
      await page.waitForFunction(() => document.querySelectorAll("[data-package-tour]").length === 0);
      await page.waitForTimeout(150);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await alignPricing(page);
    await page.locator('[data-package-card="workflow"] h4').hover();
    await page.waitForTimeout(250);
    assert.equal(await page.locator("[data-package-tour]").count(), 0,
      "mobile-width pointer hover does not open annotation popups");
    const mobileFeature = page.locator('[data-package-feature-id="trigger-tasks"]');
    await mobileFeature.click();
    assert.equal(await page.locator("[data-package-tour]").count(), 0,
      "mobile checklist click does not open annotation popups");
    assert.equal(await mobileFeature.getAttribute("aria-expanded"), "false",
      "mobile checklist click keeps the tour collapsed");
    await mobileFeature.evaluate((element) => element.blur());
    await mobileFeature.focus();
    await page.waitForTimeout(150);
    assert.equal(await page.locator("[data-package-tour]").count(), 0,
      "mobile keyboard focus does not open annotation popups");
    assert.equal(await page.locator("[data-tour-connector]").count(), 0,
      "mobile interaction does not render the connector overlay");
    report.checks.push({ locale, state: "mobile hover, click and focus keep all annotation popups hidden", status: "passed" });

    await page.setViewportSize({ width: 1440, height: 1050 });
    await alignPricing(page);
    await page.locator('[data-package-feature-id="private-rag"]').hover();
    await page.waitForFunction(() => document.querySelectorAll('[data-package-tour="knowledge"]').length === 3);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForFunction(() => document.querySelectorAll("[data-package-tour]").length === 0);
    assert.equal(await page.locator("[data-tour-connector]").count(), 0,
      "resizing an open desktop tour to mobile removes popup connectors");
    report.checks.push({ locale, state: "resizing an open tour below 768px closes all popups", status: "passed" });

    await page.setViewportSize({ width: 1440, height: 1050 });
    await alignPricing(page);
    await page.locator('[data-package-feature-id="private-rag"]').hover();
    await page.waitForFunction(() => document.querySelectorAll('[data-package-tour="knowledge"]').length === 3);
    await page.mouse.click(12, 700);
    await page.waitForFunction(() => document.querySelectorAll("[data-package-tour]").length === 0);
    report.checks.push({ locale, state: "outside press dismisses all three panels", status: "passed" });

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForFunction(() => document.querySelector("[data-reduced-motion]")?.getAttribute("data-reduced-motion") === "true");
    await page.locator('[data-package-card="knowledge"] h4').hover();
    await page.waitForFunction(() => document.querySelectorAll('[data-package-tour="knowledge"]').length === 3);
    await page.waitForTimeout(500);
    assert.equal(await page.locator('[data-package-tour="knowledge"]').count(), 3,
      "reduced-motion users receive a stable three-panel layout");
    await page.mouse.click(12, 700);
    await page.waitForFunction(() => document.querySelectorAll("[data-package-tour]").length === 0);
    report.checks.push({ locale, state: "reduced motion keeps the three popups static and dismissible", status: "passed" });
    await context.close();
  }

  const touchContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: "no-preference",
  });
  const touchPage = await touchContext.newPage();
  touchPage.setDefaultTimeout(20000);
  await navigateWithNetworkRetry(touchPage, `${baseUrl}/vi`);
  await touchPage.waitForFunction(() => document.querySelector("[data-tour-ready]")?.getAttribute("data-tour-ready") === "true");
  await alignPricing(touchPage);
  await touchPage.locator('[data-package-feature-id="trigger-tasks"]').tap();
  await touchPage.waitForTimeout(180);
  const touchTrigger = touchPage.locator('[data-package-feature-id="trigger-tasks"]');
  assert.equal(await touchPage.locator("[data-package-tour]").count(), 0,
    "mobile touch click must not open annotation popups");
  assert.equal(await touchPage.locator("[data-tour-connector]").count(), 0,
    "mobile touch click must not render connector overlays");
  assert.equal(await touchTrigger.getAttribute("aria-expanded"), "false",
    "mobile touch click leaves the checklist tour collapsed");
  await touchTrigger.focus();
  await touchPage.waitForTimeout(120);
  assert.equal(await touchPage.locator("[data-package-tour]").count(), 0,
    "mobile touch keyboard focus must not open annotation popups");
  await touchPage.screenshot({ path: path.join(screenshotDir, "vi-no-tour-touch-390.png"), fullPage: true });
  report.checks.push({ locale: "vi", state: "touch click and focus keep all annotation popups hidden", status: "passed" });
  await touchContext.close();

  assert.deepEqual(report.errors.page, [], "no page errors");
  assert.deepEqual(report.errors.console, [], "no application browser-console errors");
  await writeFile(path.join(evidenceDir, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify({
    status: "passed",
    checks: report.checks.length,
    geometrySamples: report.geometry.length + report.responsive.length * 3 + 1,
    maxConnectorError: Math.max(0, ...report.geometry.map((sample) => sample.error)),
    responsiveSamples: report.responsive.length,
    externalWarnings: report.errors.external.length,
    screenshots: screenshotDir,
    report: path.join(evidenceDir, "report.json"),
  }, null, 2));
} catch (error) {
  await writeFile(path.join(evidenceDir, "report.json"), `${JSON.stringify(report, null, 2)}\n`);
  throw error;
} finally {
  await browser.close();
}
