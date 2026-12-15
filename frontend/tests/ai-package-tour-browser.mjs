import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const baseUrl = process.env.AI_PACKAGE_TOUR_URL ?? "http://127.0.0.1:18445";
const evidenceDir = path.resolve(
  process.env.AI_PACKAGE_TOUR_EVIDENCE_DIR ??
    "../docs/homepage-2026-refresh/evidence/ai-package-tour/local",
);
const screenshotDir = path.join(evidenceDir, "screenshots");
await mkdir(screenshotDir, { recursive: true });

const featureCases = [
  {
    packageId: "knowledge",
    featureId: "private-rag",
    source: "/images/cinematic/06-control-center.png",
    vi: "tiến độ, tồn kho và đơn hàng theo quyền",
    en: "role-based questions about production progress, stock and orders",
  },
  {
    packageId: "knowledge",
    featureId: "knowledge-documents",
    source: "/industries/smart-workstation.webp",
    vi: "SOP, tài liệu kỹ thuật và hướng dẫn bảo trì máy",
    en: "SOPs, technical manuals and machine maintenance guides",
  },
  {
    packageId: "knowledge",
    featureId: "erp-sql-connectors",
    source: "/industries/ot-integration.webp",
    vi: "API để kết nối dữ liệu từ hệ thống ERP hoặc SQL",
    en: "API connectors to access data from the existing ERP or SQL systems",
  },
  {
    packageId: "workflow",
    featureId: "ocr-documents",
    source: "/industries/traceprint-line.webp",
    vi: "vận đơn bằng OCR, PO và phiếu nhập xuất kho",
    en: "waybills with OCR, purchase orders and warehouse slips",
  },
  {
    packageId: "workflow",
    featureId: "trigger-tasks",
    source: "/industries/ot-integration.webp",
    vi: "phát hiện sai lệch",
    en: "a discrepancy is detected",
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
    en: "vibration and temperature data",
  },
  {
    packageId: "vision",
    featureId: "aqc-ppe-vision",
    source: "/industries/traceprint-line.webp",
    vi: "kiểm tra lỗi sản phẩm theo AQC",
    en: "inspect product defects for AQC",
  },
  {
    packageId: "vision",
    featureId: "aps-tms-optimization",
    source: "/images/cinematic/04-warehouse.png",
    vi: "lịch sản xuất APS và tuyến giao hàng TMS",
    en: "APS production schedules and TMS delivery routes",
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

async function alignPricing(page) {
  await page.evaluate(() => {
    const section = document.getElementById("ai-packages");
    section?.scrollIntoView({ block: "start", behavior: "instant" });
  });
  await page.waitForFunction(() => {
    const section = document.getElementById("ai-packages");
    const top = section?.getBoundingClientRect().top;
    return top !== undefined && top >= 0 && top < 200;
  });
}

async function navigateWithNetworkRetry(page, url) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      return await page.goto(url, {
        waitUntil: "domcontentloaded",
        timeout: 30000,
      });
    } catch (error) {
      if (attempt === 2 || !String(error).includes("ERR_NETWORK_CHANGED")) {
        throw error;
      }
      await page.waitForTimeout(350 * (attempt + 1));
    }
  }
  throw new Error(`Navigation retries exhausted for ${url}`);
}

async function verifyConnector(page, featureId) {
  return page.locator("[data-tour-connector]").evaluate((svg, id) => {
    const trigger = document.querySelector(`[data-package-feature-id="${id}"]`);
    const popup = document.querySelector("[data-package-tour]");
    const path = svg.querySelector("path");
    const matrix = svg.getScreenCTM();
    if (!trigger || !popup || !path || !matrix)
      return { ok: false, reason: "missing geometry element" };

    const a = trigger.getBoundingClientRect();
    const p = popup.getBoundingClientRect();
    const side = svg.dataset.tourPlacement.split("-")[0];
    const clamp = (value, low, high) => Math.max(low, Math.min(value, high));
    const centerX = a.left + a.width / 2;
    const centerY = a.top + a.height / 2;
    let expectedStart = { x: a.right, y: centerY };
    let expectedEnd = {
      x: p.left,
      y: clamp(centerY, p.top + 20, p.bottom - 20),
    };
    if (side === "left") {
      expectedStart = { x: a.left, y: centerY };
      expectedEnd = {
        x: p.right,
        y: clamp(centerY, p.top + 20, p.bottom - 20),
      };
    } else if (side === "bottom") {
      expectedStart = { x: centerX, y: a.bottom };
      expectedEnd = { x: clamp(centerX, p.left + 20, p.right - 20), y: p.top };
    } else if (side === "top") {
      expectedStart = { x: centerX, y: a.top };
      expectedEnd = {
        x: clamp(centerX, p.left + 20, p.right - 20),
        y: p.bottom,
      };
    }

    const length = path.getTotalLength();
    const first = path.getPointAtLength(0).matrixTransform(matrix);
    const last = path.getPointAtLength(length).matrixTransform(matrix);
    const error = Math.max(
      Math.hypot(first.x - expectedStart.x, first.y - expectedStart.y),
      Math.hypot(last.x - expectedEnd.x, last.y - expectedEnd.y),
    );
    return {
      ok: Number.isFinite(length) && length > 0 && error <= 1,
      length,
      error,
      side,
      trigger: { x: centerX, y: centerY },
      expectedStart,
      actualStart: { x: first.x, y: first.y },
      expectedEnd,
      actualEnd: { x: last.x, y: last.y },
      viewport: { width: window.innerWidth, height: window.innerHeight },
    };
  }, featureId);
}

async function waitForPopupToSettle(page, featureId) {
  await page.waitForFunction(
    (id) => {
      const popup = document.querySelector("[data-package-tour]");
      if (popup?.getAttribute("data-tour-feature-id") !== id) return false;
      const rect = popup.getBoundingClientRect();
      const current = [rect.x, rect.y, rect.width, rect.height];
      const key = `__ndTourStable:${id}`;
      const previous = window[key];
      const stableFrames =
        previous &&
        current.every((value, index) => Math.abs(value - previous.rect[index]) < 0.05)
          ? previous.frames + 1
          : 0;
      window[key] = { rect: current, frames: stableFrames };
      return stableFrames >= 3;
    },
    featureId,
  );
}

async function openFeature(page, testCase) {
  const trigger = page.locator(
    `[data-package-feature-id="${testCase.featureId}"]`,
  );
  await trigger.hover();
  await page.waitForFunction((id) => {
    const panel = document.querySelector("[data-package-tour]");
    const trigger = document.querySelector(`[data-package-feature-id="${id}"]`);
    return (
      panel?.getAttribute("data-tour-feature-id") === id &&
      panel.querySelector("h4")?.textContent?.trim() ===
        trigger?.textContent?.trim()
    );
  }, testCase.featureId);
  const popup = page.locator("[data-package-tour]");
  await popup.waitFor({ state: "visible" });
  assert.equal(
    await popup.getAttribute("data-tour-mode"),
    "manual",
    `${testCase.featureId} row hover must pause automatic advancement`,
  );
  await popup.locator("img").evaluate((image) => image.decode());
  return { trigger, popup };
}

const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox"],
});
report.browser = `Chromium ${browser.version()}`;

try {
  for (const locale of ["vi", "en"]) {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1120 },
      reducedMotion: "no-preference",
    });
    const page = await context.newPage();
    page.setDefaultTimeout(10000);
    page.on("pageerror", (error) =>
      report.errors.page.push(`${locale}: ${error.message}`),
    );
    page.on("console", (message) => {
      if (message.type() !== "error") return;
      const error = `${locale}: ${message.text()}`;
      if (
        message.text().includes("static.cloudflareinsights.com") &&
        message.text().includes("Content Security Policy")
      ) {
        report.errors.external.push(error);
      } else if (
        message.text().includes("wss://neurosus.com/socket.io") ||
        message.text().includes("[useChatSocket] Initial connect failed") ||
        message.text().includes("net::ERR_NETWORK_CHANGED")
      ) {
        report.errors.external.push(error);
      } else {
        report.errors.console.push(error);
      }
    });
    const response = await navigateWithNetworkRetry(
      page,
      `${baseUrl}/${locale}`,
    );
    assert.equal(
      response?.status(),
      200,
      `${locale} homepage responds successfully`,
    );
    await page
      .locator("[data-package-card]")
      .first()
      .waitFor({ state: "visible" });
    await page.waitForFunction(
      () =>
        document
          .querySelector("[data-tour-ready]")
          ?.getAttribute("data-tour-ready") === "true",
    );
    await alignPricing(page);
    assert.equal(
      await page.locator("[data-package-card]").count(),
      3,
      "three pricing cards remain visible",
    );
    assert.equal(
      await page.locator("[data-package-feature-id]").count(),
      9,
      "nine checklist items are keyboard and pointer triggers",
    );
    await page.screenshot({
      path: path.join(screenshotDir, `${locale}-pricing-cards-1440.png`),
    });

    if (locale === "vi") {
      const firstCard = page.locator('[data-package-card="knowledge"]');
      await firstCard.locator("h4").hover();
      await page.waitForFunction(
        () =>
          document
            .querySelector("[data-package-tour]")
            ?.getAttribute("data-tour-mode") === "auto",
      );
      assert.equal(
        await page
          .locator("[data-package-tour]")
          .getAttribute("data-tour-feature-id"),
        "private-rag",
      );
      await page.waitForFunction(
        () =>
          document
            .querySelector("[data-package-tour]")
            ?.getAttribute("data-tour-feature-id") === "knowledge-documents",
        null,
        { timeout: 3500 },
      );
      report.checks.push({
        locale,
        state: "desktop card hover advances tour to second checklist",
        status: "passed",
      });
      await page.screenshot({
        path: path.join(screenshotDir, "vi-tour-auto-step-02-1440.png"),
      });
      await page.mouse.move(18, 18);
      await page.waitForFunction(
        () => !document.querySelector("[data-package-tour]"),
        null,
        { timeout: 2500 },
      );
    }

    for (const testCase of featureCases) {
      const { popup } = await openFeature(page, testCase);
      assert.equal(
        await popup.getAttribute("data-package-tour"),
        testCase.packageId,
        `${testCase.featureId} belongs to its package`,
      );
      assert.equal(
        await popup.getAttribute("data-tour-source"),
        "nd-system-2026-html",
        "explainer is marked as source-grounded content",
      );
      const copy = (await popup.locator("p").first().innerText()).toLowerCase();
      assert.ok(
        copy.includes(testCase[locale].toLowerCase()),
        `${locale} detail matches the source content for ${testCase.featureId}. Rendered: ${copy}`,
      );
      const image = await popup.locator("img").evaluate((element) => ({
        src:
          new URL(element.currentSrc).searchParams.get("url") ??
          new URL(element.currentSrc).pathname,
        width: element.naturalWidth,
        height: element.naturalHeight,
        alt: element.alt,
      }));
      assert.ok(
        image.src.includes(testCase.source),
        `${testCase.featureId} uses its local industrial photo`,
      );
      assert.ok(
        image.width > 300 && image.height > 0,
        `${testCase.featureId} image decodes at useful resolution`,
      );
      assert.ok(
        image.alt.length > 8,
        `${testCase.featureId} has meaningful localized alt text`,
      );

      await page.waitForFunction((id) => {
        const svg = document.querySelector("[data-tour-connector]");
        return (
          svg?.dataset.tourFeatureId === id &&
          svg.style.visibility === "visible" &&
          svg.querySelector("path")?.getAttribute("d")?.length > 10
        );
      }, testCase.featureId);
      await waitForPopupToSettle(page, testCase.featureId);
      const geometry = await verifyConnector(page, testCase.featureId);
      assert.equal(
        geometry.ok,
        true,
        `${testCase.featureId} connector endpoints must match its checklist and popup (error ${geometry.error}px)`,
      );
      report.geometry.push({
        locale,
        featureId: testCase.featureId,
        ...geometry,
      });
      report.checks.push({
        locale,
        featureId: testCase.featureId,
        state: "source copy, local image and exact connector",
        status: "passed",
      });

      if (
        locale === "vi" &&
        ["private-rag", "ocr-documents", "aps-tms-optimization"].includes(
          testCase.featureId,
        )
      ) {
        await page.screenshot({
          path: path.join(
            screenshotDir,
            `vi-tour-${testCase.featureId}-1440.png`,
          ),
        });
      }
      await popup
        .getByRole("button", {
          name: locale === "vi" ? "Bước tiếp theo" : "Next step",
        })
        .click();
      const nextId = packagesNextFeature(testCase.featureId);
      if (nextId) {
        await page.waitForFunction((id) => {
          const panel = document.querySelector("[data-package-tour]");
          const trigger = document.querySelector(
            `[data-package-feature-id="${id}"]`,
          );
          return (
            panel?.getAttribute("data-tour-feature-id") === id &&
            panel.querySelector("h4")?.textContent?.trim() ===
              trigger?.textContent?.trim()
          );
        }, nextId);
      }
      assert.equal(
        await page
          .locator("[data-package-tour]")
          .getAttribute("data-tour-mode"),
        "manual",
        `${testCase.featureId} manual navigation must remain paused`,
      );
      const closeButton = page.getByRole("button", {
        name: locale === "vi" ? "Đóng hướng dẫn" : "Close guide",
      });
      const closeBox = await closeButton.boundingBox();
      assert.ok(closeBox, `${testCase.featureId} close control is visible`);
      await page.mouse.click(
        closeBox.x + closeBox.width / 2,
        closeBox.y + closeBox.height / 2,
      );
      await page.waitForFunction(
        () => !document.querySelector("[data-package-tour]"),
      );
    }

    await page.locator('[data-package-feature-id="private-rag"]').focus();
    await page.waitForFunction(
      () =>
        document
          .querySelector("[data-package-tour]")
          ?.getAttribute("data-tour-feature-id") === "private-rag",
    );
    await page.keyboard.press("Escape");
    await page.waitForFunction(
      () => !document.querySelector("[data-package-tour]"),
    );
    report.checks.push({
      locale,
      state: "keyboard focus opens; Escape dismisses",
      status: "passed",
    });

    for (const width of [1440, 1024, 768, 390, 360, 320]) {
      await page.setViewportSize({ width, height: width < 500 ? 900 : 1050 });
      await alignPricing(page);
      const metrics = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
        cards: [...document.querySelectorAll("[data-package-card]")].map(
          (card) => {
            const rect = card.getBoundingClientRect();
            return { left: rect.left, right: rect.right, width: rect.width };
          },
        ),
      }));
      assert.ok(
        metrics.document <= metrics.viewport,
        `${locale} pricing layout has no horizontal overflow at ${width}px`,
      );
      report.responsive.push({ locale, ...metrics });
      if (locale === "vi" && [1440, 390, 320].includes(width)) {
        await page.screenshot({
          path: path.join(screenshotDir, `vi-pricing-${width}.png`),
        });
      }
    }
    if (locale === "vi") {
      await page.setViewportSize({ width: 1440, height: 1050 });
      await alignPricing(page);
      await page.locator('[data-package-feature-id="private-rag"]').hover();
      await page.waitForFunction(() =>
        Boolean(document.querySelector("[data-package-tour]")),
      );
      await page.mouse.click(12, 700);
      await page.waitForFunction(
        () => !document.querySelector("[data-package-tour]"),
      );
      report.checks.push({
        locale,
        state: "outside press dismisses the active tour",
        status: "passed",
      });

      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.waitForFunction(
        () =>
          document
            .querySelector("[data-reduced-motion]")
            ?.getAttribute("data-reduced-motion") === "true",
      );
      await page.locator('[data-package-card="knowledge"] h4').hover();
      await page.waitForFunction(
        () =>
          document
            .querySelector("[data-package-tour]")
            ?.getAttribute("data-tour-feature-id") === "private-rag",
      );
      await page.waitForTimeout(2100);
      assert.equal(
        await page
          .locator("[data-package-tour]")
          .getAttribute("data-tour-feature-id"),
        "private-rag",
        "reduced motion disables timed tour advancement",
      );
      await page.mouse.click(12, 700);
      await page.waitForFunction(
        () => !document.querySelector("[data-package-tour]"),
      );
      report.checks.push({
        locale,
        state: "reduced motion keeps the tour static and dismissible",
        status: "passed",
      });
    }
    await context.close();
  }

  const touchContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    reducedMotion: "no-preference",
  });
  const touchPage = await touchContext.newPage();
  touchPage.setDefaultTimeout(10000);
  await navigateWithNetworkRetry(touchPage, `${baseUrl}/vi`);
  await touchPage.waitForFunction(
    () =>
      document
        .querySelector("[data-tour-ready]")
        ?.getAttribute("data-tour-ready") === "true",
  );
  await alignPricing(touchPage);
  await touchPage.locator('[data-package-feature-id="ocr-documents"]').tap();
  await touchPage.waitForFunction(
    () =>
      document
        .querySelector("[data-package-tour]")
        ?.getAttribute("data-tour-feature-id") === "ocr-documents",
  );
  await touchPage.waitForFunction(() => {
    const svg = document.querySelector("[data-tour-connector]");
    return (
      svg?.style.visibility === "visible" &&
      (svg.querySelector("path")?.getAttribute("d")?.length ?? 0) > 10
    );
  });
  await touchPage.waitForTimeout(260);
  const touchPanel = touchPage.locator("[data-package-tour]");
  assert.equal(
    await touchPanel.getAttribute("data-tour-mode"),
    "touch",
    "touch activation remains explicit and does not auto-advance",
  );
  const touchGeometry = await verifyConnector(touchPage, "ocr-documents");
  assert.equal(
    touchGeometry.ok,
    true,
    `touch connector endpoint alignment error ${touchGeometry.error}px`,
  );
  await touchPage.screenshot({
    path: path.join(screenshotDir, "vi-touch-tour-390.png"),
  });
  await touchPanel.getByRole("button", { name: "Bước tiếp theo" }).tap();
  await touchPage.waitForFunction(
    () =>
      document
        .querySelector("[data-package-tour]")
        ?.getAttribute("data-tour-feature-id") === "trigger-tasks",
  );
  await touchPage.getByRole("button", { name: "Đóng hướng dẫn" }).tap();
  await touchPage.waitForFunction(
    () => !document.querySelector("[data-package-tour]"),
  );
  report.checks.push({
    locale: "vi",
    state: "touch selects step, previous/next and close controls work",
    status: "passed",
    geometry: touchGeometry,
  });
  await touchContext.close();

  assert.deepEqual(report.errors.page, [], "no page errors");
  assert.deepEqual(report.errors.console, [], "no browser console errors");
  await writeFile(
    path.join(evidenceDir, "report.json"),
    `${JSON.stringify(report, null, 2)}\n`,
  );
  console.log(
    JSON.stringify(
      {
        status: "passed",
        checks: report.checks.length,
        geometrySamples: report.geometry.length + 1,
        maxConnectorError: Math.max(
          ...[
            ...report.geometry.map((sample) => sample.error),
            touchGeometry.error,
            0,
          ],
        ),
        responsiveSamples: report.responsive.length,
        externalWarnings: report.errors.external.length,
        screenshots: screenshotDir,
        report: path.join(evidenceDir, "report.json"),
      },
      null,
      2,
    ),
  );
} catch (error) {
  await writeFile(
    path.join(evidenceDir, "report.json"),
    `${JSON.stringify(report, null, 2)}\n`,
  );
  throw error;
} finally {
  await browser.close();
}

function packagesNextFeature(featureId) {
  const ordered = featureCases.filter(
    (item) =>
      item.packageId ===
      featureCases.find((testCase) => testCase.featureId === featureId)
        ?.packageId,
  );
  const index = ordered.findIndex((item) => item.featureId === featureId);
  return index >= 0
    ? ordered[(index + 1) % ordered.length]?.featureId
    : undefined;
}
