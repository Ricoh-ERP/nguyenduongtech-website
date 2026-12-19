import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const baseUrl = process.env.SOFTWARE_ECOSYSTEM_URL ?? "http://127.0.0.1:3430";
const evidenceDir = path.resolve(process.env.SOFTWARE_ECOSYSTEM_EVIDENCE_DIR ?? "../docs/homepage-2026-refresh/evidence/software-ecosystem-refresh");
await mkdir(path.join(evidenceDir, "screenshots"), { recursive: true });

const report = {
  baseUrl,
  browser: "Chromium",
  generatedAt: new Date().toISOString(),
  notes: ["Cloudflare Insights CSP-block messages are recorded separately from application console errors."],
  checks: [],
  responsive: [],
  aiResponsive: [],
  assets: [],
  errors: { page: [], console: [], external: [] },
};

async function alignSection(page, id) {
  await page.evaluate((sectionId) => {
    const element = document.getElementById(sectionId);
    if (!element) return;
    const top = element.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: Math.max(0, top - 90), behavior: "instant" });
  }, id);
}

async function selectIndustry(page, label) {
  const tab = page.getByRole("tab", { name: label, exact: true }).first();
  await tab.click();
  await page.waitForTimeout(150);
  return tab;
}

async function selectStage(page, index) {
  const stage = page.locator("[data-software-stage]").nth(index);
  await stage.click();
  await page.waitForFunction((stageIndex) => {
    const root = document.querySelector("[data-software-ecosystem]");
    const detail = document.querySelector("[data-software-stage-detail]");
    return root?.getAttribute("data-active-stage") === String(stageIndex)
      && Boolean(detail?.textContent?.trim())
      && getComputedStyle(detail).visibility === "visible"
      && Number.parseFloat(getComputedStyle(detail).opacity) >= 0.95;
  }, index);
  return stage;
}

async function captureStage(page, filename) {
  await page.screenshot({ path: path.join(evidenceDir, "screenshots", filename), fullPage: false });
}

async function assertMobileStageImage(page, { industry, stageIndex, filename, assetPath }) {
  const photo = page.locator("[data-software-stage-photo]");
  const image = photo.locator("img");
  await image.evaluate((element) => element.decode());
  const imageInfo = await image.evaluate((element) => {
    const source = new URL(element.currentSrc);
    return {
      assetPath: source.searchParams.get("url") ?? source.pathname,
      naturalWidth: element.naturalWidth,
      naturalHeight: element.naturalHeight,
      filter: getComputedStyle(element).filter,
      objectFit: getComputedStyle(element).objectFit,
      alt: element.alt,
    };
  });
  assert.equal(imageInfo.assetPath, assetPath, industry + " stage " + stageIndex + " should use its dedicated photo");
  assert.ok(imageInfo.naturalWidth > 0 && imageInfo.naturalHeight > 0, industry + " mobile photo should load");
  assert.equal(imageInfo.filter, "none", industry + " mobile photo should not add an image-level CSS blur/filter");
  assert.equal(imageInfo.objectFit, "cover", industry + " mobile photo should fill its frame");
  await photo.screenshot({ path: path.join(evidenceDir, "screenshots", filename) });
  report.assets.push({ industry, stageIndex, viewport: "390x844", ...imageInfo });
}

const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
report.browser = "Chromium " + browser.version();

function recordConsoleError(message) {
  if (message.type() !== "error") return;
  const text = message.text();
  if (text.includes("https://static.cloudflareinsights.com/beacon.min.js/") && text.includes("violates the following Content Security Policy directive")) {
    report.errors.external.push(text);
    return;
  }
  report.errors.console.push(text);
}

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1200 }, reducedMotion: "no-preference" });
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  page.on("pageerror", (error) => report.errors.page.push(error.message));
  page.on("console", recordConsoleError);

  const viResponse = await page.goto(baseUrl + "/vi#software", { waitUntil: "domcontentloaded", timeout: 30000 });
  assert.equal(viResponse?.status(), 200, "Vietnamese homepage should load");
  await page.getByRole("tab", { name: "Sản xuất", exact: true }).waitFor({ state: "visible" });
  await page.waitForTimeout(700);
  await alignSection(page, "software");
  await page.waitForTimeout(300);

  const industryTabs = page.getByRole("tablist", { name: "Chọn lĩnh vực giải pháp" });
  const manufacturingTab = industryTabs.getByRole("tab", { name: "Sản xuất" });
  const constructionTab = industryTabs.getByRole("tab", { name: "Xây dựng" });
  assert.deepEqual(
    (await industryTabs.getByRole("tab").allTextContents()).map((label) => label.trim()),
    ["Sản xuất", "Xây dựng", "Kho vận & Logistics"],
    "the selector should follow the continuous walkthrough order",
  );
  const centeredMenuMetrics = await industryTabs.evaluate((element) => {
    const tabs = [...element.querySelectorAll("[role='tab']")];
    const bounds = element.getBoundingClientRect();
    const first = tabs[0].getBoundingClientRect();
    const last = tabs.at(-1).getBoundingClientRect();
    return {
      centerOffset: Math.abs((first.left + last.right) / 2 - (bounds.left + bounds.right) / 2),
      textAlignments: tabs.map((tab) => getComputedStyle(tab.querySelector("span")).textAlign),
      textWraps: tabs.map((tab) => getComputedStyle(tab.querySelector("span")).overflowWrap),
    };
  });
  assert.ok(centeredMenuMetrics.centerOffset <= 1, "industry tabs should be centered as a group");
  assert.ok(centeredMenuMetrics.textAlignments.every((alignment) => alignment === "center"), "wrapped industry labels should remain centered");
  assert.ok(centeredMenuMetrics.textWraps.every((wrap) => wrap === "anywhere" || wrap === "break-word"), "long labels should wrap instead of overflowing");
  assert.ok((await page.locator("#software h2").innerText()).toLowerCase().includes("giải pháp phần mềm chuyên biệt theo lĩnh vực"), "the source section title should remain");

  await selectIndustry(page, "Sản xuất");
  assert.equal(await manufacturingTab.getAttribute("aria-selected"), "true", "Manufacturing should be the first selected industry");
  await selectIndustry(page, "Kho vận & Logistics");

  const panel = page.locator("#software-industry-panel");
  await panel.getByText("Định vị Bin/Rack").waitFor({ state: "visible" });
  const suite = panel.locator("[data-industry-suite]");
  assert.equal(await suite.getAttribute("data-industry-suite"), "logistics");
  assert.equal(await panel.locator("[data-software-stage]").count(), 5, "Logistics should expose five process stages");
  const logisticsInitialText = await panel.innerText();
  for (const removedLabel of [
    "CÔNG ĐOẠN ĐANG XEM",
    "Ảnh minh họa · Không đại diện khách hàng",
    "Nội dung mô tả phạm vi giải pháp; ảnh minh họa, không phải dữ liệu vận hành trực tiếp.",
    "SMART LOGISTICS · SLOGISTICS® SUITE",
    "VẬN HÀNH KHO & VẬN TẢI",
  ]) {
    assert.ok(!logisticsInitialText.includes(removedLabel), "redundant label should be removed: " + removedLabel);
  }
  assert.ok((await panel.innerText()).includes("Định vị Bin/Rack"), "logistics stage detail should be present");
  const defaultDetail = panel.locator("[data-software-stage-detail]");
  assert.equal(await defaultDetail.getByRole("link", { name: "Khám phá", exact: true }).count(), 1, "the detail action should use the concise label");
  const overlayMetrics = await defaultDetail.evaluate((element) => {
    const bounds = element.getBoundingClientRect();
    const scene = element.closest(".relative.isolate")?.getBoundingClientRect();
    return {
      textAlign: getComputedStyle(element).textAlign,
      topOffset: scene ? bounds.top - scene.top : Infinity,
      rightOffset: scene ? scene.right - bounds.right : Infinity,
      background: getComputedStyle(element.previousElementSibling).backgroundImage,
    };
  });
  assert.equal(overlayMetrics.textAlign, "right", "stage detail should align to the right");
  assert.ok(overlayMetrics.topOffset >= 0 && overlayMetrics.topOffset < 50, "stage detail should sit at the top of the image");
  assert.ok(overlayMetrics.rightOffset >= 0 && overlayMetrics.rightOffset < 50, "stage detail should sit at the right edge of the image");
  assert.ok(overlayMetrics.background.includes("linear-gradient"), "content backing should fade into the photo rather than fill a large card");
  const currentIcon = panel.locator('[data-stage-icon-active="true"]');
  assert.equal(await currentIcon.count(), 1, "the selected process step should have one active SVG");
  const iconInfo = await currentIcon.evaluate((icon) => ({
    width: icon.getBoundingClientRect().width,
    borderWidth: getComputedStyle(icon.parentElement).borderTopWidth,
    background: getComputedStyle(icon.parentElement).backgroundColor,
  }));
  assert.ok(iconInfo.width >= 52, "process SVGs should be large enough to read");
  assert.equal(iconInfo.borderWidth, "0px", "process icons should not sit in square bordered tiles");
  assert.equal(iconInfo.background, "rgba(0, 0, 0, 0)", "process icons should remain directly on the stepper");
  const animatedPart = currentIcon.locator('[data-icon-part="box"]');
  const motionBefore = await animatedPart.evaluate((part) => getComputedStyle(part).transform);
  await page.waitForTimeout(350);
  const motionAfter = await animatedPart.evaluate((part) => getComputedStyle(part).transform);
  assert.notEqual(motionAfter, motionBefore, "the active warehouse SVG should show its repeated transfer motion");
  report.checks.push({ locale: "vi", state: "overlay and animated industrial step icon", status: "passed", overlayMetrics, iconInfo });
  const defaultImage = panel.locator("figure img");
  await defaultImage.waitFor({ state: "visible" });
  await defaultImage.evaluate((image) => image.decode());
  const imageInfo = await defaultImage.evaluate((image) => ({
    src: image.currentSrc,
    naturalWidth: image.naturalWidth,
    naturalHeight: image.naturalHeight,
    alt: image.alt,
  }));
  assert.ok(imageInfo.naturalWidth >= 700 && imageInfo.naturalHeight > 0, "the logistics photo should load at useful responsive resolution");
  assert.ok(imageInfo.alt.length >= 24, "image alt should describe the industrial scene");
  report.assets.push({ industry: "logistics", ...imageInfo });
  await captureStage(page, "vi-logistics-overview-1440.png");
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  await page.waitForTimeout(250);
  report.checks.push({ locale: "vi", state: "manufacturing default and reordered industry tabs", status: "passed", order: ["manufacturing", "construction", "logistics"], stages: 5 });

  const steps = [
    {
      industry: "manufacturing",
      tab: "Sản xuất",
      expected: ["Lập kế hoạch sản xuất", "Kho nguyên vật liệu & cấp phát chuyền", "Điều hành sản xuất tại xưởng", "Quản lý chất lượng", "Bảo trì & năng lượng"],
      expectedCodes: ["APS", "ND-WMS · PROD", "MES", "QMS", "AES"],
      screenshot: "vi-manufacturing-overview-1440.png",
    },
    {
      industry: "construction",
      tab: "Xây dựng",
      expected: ["An toàn & hành vi tại hiện trường", "Thiết bị, nhân sự & bản đồ 2D"],
      expectedCodes: ["ND-VISION AI", "ND-IOT · 2D MAP"],
      screenshot: "vi-construction-overview-1440.png",
    },
    {
      industry: "logistics",
      tab: "Kho vận & Logistics",
      expected: ["Quản lý kho đa điểm", "Điều phối bến bãi & cửa kho", "Lập tuyến & điều phối vận tải", "Đội xe & chuỗi lạnh", "Xác nhận giao & đối soát"],
      expectedCodes: ["WMS", "YMS", "TMS", "FLEET", "e-POD"],
      screenshot: "vi-logistics-overview-1440.png",
    },
  ];

  for (const scenario of steps) {
    const tab = await selectIndustry(page, scenario.tab);
    assert.equal(await tab.getAttribute("aria-selected"), "true");
    assert.equal(await suite.getAttribute("data-industry-suite"), scenario.industry);
    assert.equal(await panel.locator("[data-software-stage]").count(), scenario.expected.length, scenario.industry + " stage count");
    assert.equal(await panel.locator("[data-software-stage][aria-selected='true']").count(), 1, "one process stage must be selected");
    const stageImagePaths = new Set();
    for (let index = 0; index < scenario.expected.length; index += 1) {
      const button = await selectStage(page, index);
      assert.equal(await button.getAttribute("aria-selected"), "true", scenario.industry + " stage " + (index + 1) + " should be selected");
      const selectedCopy = panel.locator("[data-software-stage-detail]");
      const selectedCopyText = await selectedCopy.innerText();
      assert.ok(selectedCopyText.includes(scenario.expected[index]), scenario.industry + " stage title " + scenario.expected[index] + ". Rendered: " + selectedCopyText);
      assert.ok((await button.innerText()).includes(scenario.expectedCodes[index]), scenario.industry + " stage acronym should label its SVG navigator icon");
      assert.ok(!/^\s*0[1-5]\s*[·/]\s*/m.test(selectedCopyText), scenario.industry + " overlay should not repeat a stage number");
      assert.equal(await selectedCopy.getByRole("link", { name: "Khám phá", exact: true }).count(), 1, "each process overlay action should use the concise label");
      assert.ok((await selectedCopy.locator("ul li").count()) >= 2, scenario.industry + " stage should show concise capability markers");
      const activeImage = panel.locator("figure img");
      await activeImage.evaluate((element) => element.decode());
      const activeImagePath = await activeImage.evaluate((element) => {
        const imageUrl = new URL(element.currentSrc);
        return imageUrl.searchParams.get("url") ?? imageUrl.pathname;
      });
      assert.ok(activeImagePath.startsWith("/images/software-ecosystem/operations/"), scenario.industry + " stage should use the new local industrial photo set");
      stageImagePaths.add(activeImagePath);
      if (scenario.industry === "logistics") {
        await alignSection(page, "software");
        await page.waitForTimeout(250);
        await captureStage(page, "vi-logistics-stage-" + index + "-1440.png");
        const activeText = (await panel.innerText()).replace(/\s+/g, " ");
        assert.ok(!/\b0[1-5]\s*[·/]\s*(WMS|YMS|TMS|FLEET|e-POD)\b/.test(activeText), "stage numbers should not be repeated with acronyms in logistics content");
      }
      if (scenario.industry !== "logistics" && index > 0) {
        await alignSection(page, "software");
        await page.waitForTimeout(250);
        await captureStage(page, "vi-" + scenario.industry + "-stage-" + index + "-1440.png");
      }
      if (index === 0) {
        const image = panel.locator("figure img");
        await image.evaluate((element) => element.decode());
        const asset = await image.evaluate((element) => ({
          src: element.currentSrc,
          naturalWidth: element.naturalWidth,
          naturalHeight: element.naturalHeight,
          alt: element.alt,
        }));
        assert.ok(asset.naturalWidth >= 700, scenario.industry + " image should be a local responsive WebP");
        assert.ok(asset.alt.length >= 24, scenario.industry + " image alt should describe its operational scene");
        report.assets.push({ industry: scenario.industry, ...asset });
        await alignSection(page, "software");
        await page.waitForTimeout(250);
        await captureStage(page, scenario.screenshot);
        await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
        await page.waitForTimeout(250);
      }
    }
    assert.equal(stageImagePaths.size, scenario.expected.length, "each " + scenario.industry + " process step should show a distinct image");
    const lastStage = await selectStage(page, scenario.expected.length - 1);
    await lastStage.focus();
    await page.keyboard.press("Home");
    assert.equal(await panel.locator("[data-software-stage]").first().getAttribute("aria-selected"), "true", scenario.industry + " Home key should select its first stage");
    await page.keyboard.press("End");
    assert.equal(await panel.locator("[data-software-stage]").last().getAttribute("aria-selected"), "true", scenario.industry + " End key should select its last stage");
    report.checks.push({ locale: "vi", industry: scenario.industry, status: "passed", stages: scenario.expected.length, keyboard: "Home/End" });
  }

  await selectIndustry(page, "Sản xuất");
  await manufacturingTab.focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await constructionTab.getAttribute("aria-selected"), "true", "industry arrow navigation should follow the reordered tab sequence");
  await page.keyboard.press("ArrowLeft");
  assert.equal(await manufacturingTab.getAttribute("aria-selected"), "true", "industry arrow navigation should return to Manufacturing");
  report.checks.push({ locale: "vi", state: "industry tabs and keyboard navigation", status: "passed" });

  const routeState = await panel.locator("[data-software-route-progress]").evaluate((element) => ({
    transform: getComputedStyle(element).transform,
    selectedStage: element.closest("[data-software-stage-list]")?.querySelector("[role='tab'][aria-selected='true']")?.getAttribute("data-software-stage") ?? null,
    bounds: element.getBoundingClientRect().toJSON(),
  }));
  assert.ok(routeState.transform !== "none", "the process indicator should be visibly animated by GSAP");
  report.checks.push({ locale: "vi", state: "GSAP process indicator", status: "passed", routeState });

  for (const width of [1920, 1440, 1280, 1060, 1059, 1024, 820, 768, 660, 430, 390, 360, 320]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 900 });
    await selectIndustry(page, "Kho vận & Logistics");
    const metrics = await page.evaluate(() => ({
      viewport: innerWidth,
      document: document.documentElement.scrollWidth,
      section: document.querySelector("#software")?.getBoundingClientRect().width ?? 0,
      panel: document.querySelector("#software-industry-panel")?.getBoundingClientRect().width ?? 0,
      selectedIndustry: document.querySelector("#software-industry-panel [data-industry-suite]")?.getAttribute("data-industry-suite") ?? "",
      industryMenuCenterOffset: (() => {
        const menu = document.querySelector("[aria-label='Chọn lĩnh vực giải pháp']");
        if (!menu) return Infinity;
        const tabs = [...menu.querySelectorAll("[role='tab']")];
        const bounds = menu.getBoundingClientRect();
        const first = tabs[0].getBoundingClientRect();
        const last = tabs.at(-1).getBoundingClientRect();
        return Math.abs((first.left + last.right) / 2 - (bounds.left + bounds.right) / 2);
      })(),
      industryTabOrder: [...document.querySelectorAll("[aria-label='Chọn lĩnh vực giải pháp'] [role='tab']")].map((element) => element.textContent.trim()),
      stageNavigationScrolls: ((document.querySelector("[data-software-stage-nav]")?.scrollWidth ?? 0) > (document.querySelector("[data-software-stage-nav]")?.clientWidth ?? 0)),
      stageNavigationTop: document.querySelector("[data-software-stage-nav]")?.getBoundingClientRect().top ?? Infinity,
      visualTop: document.querySelector("[data-software-visual]")?.getBoundingClientRect().top ?? -Infinity,
      photoHeight: document.querySelector("[data-software-stage-photo]")?.getBoundingClientRect().height ?? 0,
      mobileCurrentTitleVisible: document.querySelector("[data-software-current-title]") !== null,
      autoplayIntervalMs: Number(document.querySelector("[data-software-ecosystem]")?.getAttribute("data-autoplay-interval-ms")),
      mobileStageIconWidth: document.querySelector("[data-software-stage] [data-stage-icon]")?.getBoundingClientRect().width ?? 0,
      stageNavigationRightPadding: Number.parseFloat(getComputedStyle(document.querySelector("[data-software-stage-nav]")).paddingRight) || 0,
      detailRightPadding: Number.parseFloat(getComputedStyle(document.querySelector("[data-software-stage-detail]")).paddingRight) || 0,
      visibleStageTitles: [...document.querySelectorAll("[data-software-stage] span:last-child")].every((element) => getComputedStyle(element).display !== "none"),
      stageLabels: [...document.querySelectorAll("[data-software-stage]")].map((element) => element.getAttribute("aria-label")),
    }));
    assert.ok(metrics.document <= width + 1, "the page must not overflow at " + width + "px (" + metrics.document + "px)");
    assert.equal(metrics.selectedIndustry, "logistics", "Logistics tab should remain selected at " + width + "px");
    assert.deepEqual(metrics.industryTabOrder, ["Sản xuất", "Xây dựng", "Kho vận & Logistics"], "industry menu order should remain consistent at " + width + "px");
    assert.ok(metrics.industryMenuCenterOffset <= 1, "industry tabs should remain centered at " + width + "px");
    assert.ok(metrics.panel > 0, "industry panel should fit at " + width + "px");
    assert.equal(metrics.stageNavigationScrolls, false, "stage navigation should fit without horizontal scrolling at " + width + "px");
    assert.ok(metrics.stageLabels.every((label) => Boolean(label)), "every stage must keep an accessible full label at " + width + "px");
    if (width < 1060) {
      assert.ok(metrics.stageNavigationTop < metrics.visualTop, "the step selector should appear before the image at " + width + "px");
    } else {
      assert.ok(metrics.stageNavigationTop > metrics.visualTop, "desktop should keep the approved image-before-stepper order at " + width + "px");
    }
    if (width < 660) {
      assert.equal(metrics.visibleStageTitles, false, "mobile should use the compact five-control selector at " + width + "px");
      assert.equal(metrics.mobileCurrentTitleVisible, false, "mobile should omit the duplicate stage number/title header at " + width + "px");
      assert.equal(metrics.autoplayIntervalMs, 1500, "mobile should share the 1.5-second sequence cadence at " + width + "px");
      assert.ok(metrics.mobileStageIconWidth >= 39, "mobile stage SVG icons should be enlarged at " + width + "px");
      assert.ok(metrics.detailRightPadding >= 64, "mobile detail copy should stay clear of fixed contact controls at " + width + "px");
      assert.ok(metrics.photoHeight <= width * 0.72, "mobile photo should not retain the old 620px height at " + width + "px");
    } else if (width < 1060) {
      assert.equal(metrics.visibleStageTitles, true, "tablet should show every process title at " + width + "px");
      assert.ok(metrics.stageNavigationRightPadding >= 64, "tablet step labels should stay clear of fixed contact controls at " + width + "px");
      assert.ok(metrics.detailRightPadding >= 64, "tablet detail copy should stay clear of fixed contact controls at " + width + "px");
      assert.ok(metrics.photoHeight <= 521, "tablet photo should stay within its capped frame at " + width + "px");
    }
    report.responsive.push({ width, ...metrics });
    if (width === 1440 || width === 1280 || width === 1024 || width === 820) {
      await alignSection(page, "software");
      await page.waitForTimeout(180);
      await captureStage(page, "vi-logistics-layout-" + width + ".png");
    }
    if (width === 390) {
      await alignSection(page, "software");
      await page.waitForTimeout(300);
      await captureStage(page, "vi-logistics-mobile-390.png");
      for (let index = 0; index < 5; index += 1) {
        const mobileTab = panel.locator("[data-software-stage]").nth(index);
        assert.ok((await mobileTab.getAttribute("aria-label"))?.length > 4, "mobile stage control should expose its full title");
        await selectStage(page, index);
        assert.equal(await mobileTab.getAttribute("aria-selected"), "true", "mobile control should select stage " + index);
        if (index === 0 || index === 4) {
          const filename = index === 0 ? "logistics-warehouse-control.webp" : "logistics-proof-of-delivery.webp";
          const screenshot = index === 0 ? "vi-logistics-wms-image-mobile-390.png" : "vi-logistics-epod-image-mobile-390.png";
          await assertMobileStageImage(page, {
            industry: "logistics",
            stageIndex: index,
            filename: screenshot,
            assetPath: "/images/software-ecosystem/operations/" + filename,
          });
        }
      }
      await panel.locator("[data-software-stage]").first().focus();
      await page.keyboard.press("End");
      assert.equal(await panel.locator("[data-software-stage]").last().getAttribute("aria-selected"), "true", "mobile End key should reach the final stage");
      await selectStage(page, 2);
      await page.waitForTimeout(250);
      await captureStage(page, "vi-logistics-stage-mobile-390.png");
      await page.locator("[data-software-stage-detail]").evaluate((element) => {
        const top = element.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: Math.max(0, top - 150), behavior: "instant" });
      });
      await page.waitForTimeout(200);
      await captureStage(page, "vi-logistics-detail-mobile-390.png");

      await selectIndustry(page, "Sản xuất");
      for (const item of [
        { index: 1, asset: "manufacturing-line-feeding.webp", screenshot: "vi-manufacturing-wms-prod-image-mobile-390.png" },
        { index: 3, asset: "manufacturing-quality-inspection.webp", screenshot: "vi-manufacturing-qms-image-mobile-390.png" },
        { index: 4, asset: "manufacturing-preventive-maintenance.webp", screenshot: "vi-manufacturing-aes-image-mobile-390.png" },
      ]) {
        await selectStage(page, item.index);
        await assertMobileStageImage(page, {
          industry: "manufacturing",
          stageIndex: item.index,
          filename: item.screenshot,
          assetPath: "/images/software-ecosystem/operations/" + item.asset,
        });
      }
      report.checks.push({ locale: "vi", state: "targeted mobile photo assets", status: "passed", viewport: "390x844", stages: ["ND-WMS · PROD", "QMS", "AES", "WMS", "e-POD"] });
    }
  }
  report.checks.push({ locale: "vi", state: "responsive layouts", status: "passed", widths: report.responsive.map((item) => item.width) });

  await page.setViewportSize({ width: 1440, height: 1200 });
  const enResponse = await page.goto(baseUrl + "/en#software", { waitUntil: "domcontentloaded", timeout: 30000 });
  assert.equal(enResponse?.status(), 200, "English homepage should load");
  await page.getByRole("tab", { name: "Warehousing & Logistics", exact: true }).waitFor({ state: "visible" });
  await alignSection(page, "software");
  await selectIndustry(page, "Warehousing & Logistics");
  const enPanel = page.locator("#software-industry-panel");
  assert.equal(await enPanel.locator("[data-software-stage]").count(), 5);
  for (const title of ["Multi-site warehouse control", "Yard and dock scheduling", "Route planning & transport dispatch", "Fleet & cold chain", "Proof of delivery & reconciliation"]) {
    const stage = enPanel.locator("[data-software-stage]").filter({ hasText: title });
    assert.equal(await stage.count(), 1, "English logistics stage title should be available: " + title);
  }
  await selectStage(page, 3);
  assert.ok((await enPanel.locator("[data-software-stage-detail]").innerText()).includes("IoT temperature and humidity alerts"), "English stage detail should localize");
  await captureStage(page, "en-logistics-fleet-1440.png");
  await selectIndustry(page, "Construction");
  await selectStage(page, 1);
  assert.ok((await enPanel.locator("[data-software-stage-detail]").innerText()).includes("BLE/RFID"), "English construction capability should localize");
  await captureStage(page, "en-construction-map-1440.png");
  assert.ok((await page.locator("#software h2").innerText()).toLowerCase().includes("dedicated software suites by industry"), "English section heading should remain");
  report.checks.push({ locale: "en", state: "all industries and stage copy", status: "passed", logisticsStages: 5, constructionStages: 2 });

  await page.goto(baseUrl + "/vi#nd-ai-solutions", { waitUntil: "domcontentloaded", timeout: 30000 });
  await alignSection(page, "nd-ai-solutions");
  const aiSection = page.locator("#nd-ai-solutions");
  await aiSection.getByRole("heading", { name: "Giải Pháp AI Nhúng Trực Tiếp Vào Lõi Nghiệp Vụ" }).waitFor({ state: "visible" });
  assert.equal(await aiSection.locator("[data-ai-flow-node]").count(), 3, "the AI diagram should expose three capability nodes");
  assert.equal(await aiSection.locator("[data-ai-active-pulse]").count(), 3, "each capability node should have its own activation pulse");
  assert.equal(await aiSection.locator("[data-industry-summary]").count(), 0, "industry cards should show titles without subtitles");
  const industryCards = aiSection.locator(".grid.grid-cols-2 > article");
  assert.equal(await industryCards.locator("h3").count(), 4, "all four industry titles should remain visible");
  assert.equal(await industryCards.locator("p").count(), 0, "industry image cards should not show subtitle copy");
  assert.equal(await aiSection.locator("[data-ai-flow-node] text").count(), 3, "the SVG should show one large label for each core step");
  const aiVisualText = await aiSection.innerText();
  for (const removedCopy of [
    "Mô hình luồng minh họa",
    "Ảnh và sơ đồ mang tính minh họa, không biểu thị kết nối dữ liệu trực tiếp.",
    "ND SYSTEM · AI CORE",
    "01—03",
    "01—04",
    "01 / NHẬN DIỆN",
    "Ảnh thể hiện bối cảnh ngành; các ví dụ AI là kịch bản tham khảo, không hàm ý đã triển khai tại đơn vị trong ảnh.",
  ]) assert.ok(!aiVisualText.includes(removedCopy), "redundant embedded AI copy should be removed: " + removedCopy);
  for (const [nodeId, flowLabel] of [["vision", "VISION"], ["knowledge", "PRIVATE AI"], ["workflow", "WORKFLOW"]]) {
    const nodeText = await aiSection.locator(`[data-ai-flow-node="${nodeId}"]`).evaluate((node) => ({
      text: node.textContent ?? "",
      fontSize: Number(node.querySelector("text")?.getAttribute("font-size")),
    }));
    assert.ok(nodeText.text.includes(flowLabel), "the SVG should retain its prominent " + flowLabel + " label");
    assert.ok(nodeText.fontSize >= 22, flowLabel + " should use the enlarged SVG label size");
  }
  assert.equal(await aiSection.locator("#ai-packages a[href='#contact']").count(), 3, "all three AI package paths should remain available");
  const packageCards = aiSection.locator("[data-package-card]");
  assert.equal(await packageCards.count(), 3, "the pricing layout should show all three business AI packages");
  assert.equal(await packageCards.locator("text=Báo giá theo phạm vi").count(), 3, "each package should show scoped pricing without fabricated amounts");
  const featuredPackage = aiSection.locator('[data-package-card="workflow"]');
  assert.equal(await featuredPackage.getAttribute("data-package-featured"), "true", "AgentFlow should be the featured option");
  assert.ok((await featuredPackage.innerText()).includes("GÓI NỔI BẬT"), "the AgentFlow card should carry a featured badge without a popularity claim");
  assert.equal(await featuredPackage.getAttribute("href"), "#contact", "the featured option should retain the consultation route");
  assert.equal(await featuredPackage.locator("li").count(), 3, "the featured price card should retain its three included capabilities");
  assert.equal(await aiSection.locator("[data-active-ai-capability] button svg").count(), 0, "capability rows should contain no decorative icons");
  const aiFlowRoot = aiSection.locator("[data-active-ai-capability]");
  await page.waitForFunction(() => document.querySelector("[data-active-ai-capability]")?.getAttribute("data-active-ai-capability") === "knowledge", null, { timeout: 9000 });
  await page.waitForFunction(() => document.querySelector("[data-active-ai-capability]")?.getAttribute("data-active-ai-capability") === "workflow", null, { timeout: 5000 });
  await page.waitForFunction(() => document.querySelector("[data-active-ai-capability]")?.getAttribute("data-active-ai-capability") === "vision", null, { timeout: 8000 });
  const routeAlignment = await aiFlowRoot.evaluate((root) => {
    const path = root.querySelector("[data-ai-flow-path]");
    const packet = root.querySelector("[data-ai-flow-packet]");
    const progress = Number(root.getAttribute("data-ai-flow-progress"));
    if (!path || !packet || !Number.isFinite(progress)) return null;
    const point = path.getPointAtLength(path.getTotalLength() * progress);
    const center = { x: Number(packet.getAttribute("cx")), y: Number(packet.getAttribute("cy")) };
    return { progress, error: Math.hypot(point.x - center.x, point.y - center.y) };
  });
  assert.ok(routeAlignment && routeAlignment.error <= 0.5, "the animated packet should remain on its SVG centerline");
  const streamPath = aiSection.locator("[data-ai-flow-stream]");
  const streamOffsetBefore = await streamPath.evaluate((path) => getComputedStyle(path).strokeDashoffset);
  await page.waitForTimeout(300);
  const streamOffsetAfter = await streamPath.evaluate((path) => getComputedStyle(path).strokeDashoffset);
  assert.notEqual(streamOffsetAfter, streamOffsetBefore, "the route should show continuous data movement on its line");
  const visionCapability = aiSection.getByRole("button").filter({ hasText: "AI Vision & dữ liệu" });
  await visionCapability.focus();
  assert.equal(await visionCapability.getAttribute("aria-pressed"), "true", "keyboard focus should select the corresponding capability");
  assert.equal(await aiSection.locator('[data-ai-flow-node="vision"] > circle').nth(1).getAttribute("fill"), "#087e89", "the selected capability should highlight its diagram node");
  assert.equal(await aiSection.locator('[data-ai-active-pulse="vision"]').getAttribute("data-active"), "true", "the selected node should activate its pulse");
  const retiredAnchors = await page.locator("#dich-vu-si, #nd-iot-platform").count();
  assert.equal(retiredAnchors, 0, "retired integration anchors should not remain mounted");
  const aiBeforeStation = await page.evaluate(() => {
    const aiSection = document.querySelector("#nd-ai-solutions");
    const workstationSection = document.querySelector("#nd-smart-station");
    return Boolean(aiSection && workstationSection && (aiSection.compareDocumentPosition(workstationSection) & Node.DOCUMENT_POSITION_FOLLOWING));
  });
  assert.equal(aiBeforeStation, true, "the AI section should occupy the former integration section's position before Smart Workstation");
  await captureStage(page, "vi-embedded-ai-data-flow-1440.png");
  await page.waitForFunction(() => {
    const packet = document.querySelector("[data-ai-flow-packet]");
    return packet && getComputedStyle(packet).visibility === "visible";
  }, null, { timeout: 3000 });
  await captureStage(page, "vi-embedded-ai-desktop-1440.png");
  await alignSection(page, "ai-packages");
  await page.waitForFunction(() => {
    const beam = document.querySelector('[data-package-featured="true"] [data-package-border-beam]');
    return beam && Math.abs(Number.parseFloat(getComputedStyle(beam).strokeDashoffset)) > 0.1;
  }, null, { timeout: 6000 });
  const packageBeam = featuredPackage.locator("[data-package-border-beam]");
  const beamBefore = await packageBeam.evaluate((beam) => getComputedStyle(beam).strokeDashoffset);
  const packageGlow = featuredPackage.locator("[data-package-glow]");
  const glowBefore = await packageGlow.evaluate((glow) => getComputedStyle(glow).opacity);
  await page.waitForTimeout(300);
  const beamAfter = await packageBeam.evaluate((beam) => getComputedStyle(beam).strokeDashoffset);
  const glowAfter = await packageGlow.evaluate((glow) => getComputedStyle(glow).opacity);
  assert.notEqual(beamAfter, beamBefore, "the featured border beam should move while in view");
  assert.notEqual(glowAfter, glowBefore, "the featured card background glow should breathe independently");
  const incomingPacket = featuredPackage.locator("[data-package-incoming]");
  await page.waitForFunction(() => {
    const packet = document.querySelector('[data-package-featured="true"] [data-package-incoming]');
    return packet && getComputedStyle(packet).visibility === "visible" && Number(packet.getAttribute("cx")) > 96;
  }, null, { timeout: 6000 });
  const incomingBefore = await incomingPacket.getAttribute("cx");
  await page.waitForTimeout(180);
  const incomingAfter = await incomingPacket.getAttribute("cx");
  assert.notEqual(incomingAfter, incomingBefore, "the AgentFlow SVG should move an inbound request into its agent");
  await captureStage(page, "vi-ai-pricing-featured-1440.png");
  await alignSection(page, "contact");
  await page.waitForTimeout(300);
  const offscreenBeamBefore = await packageBeam.evaluate((beam) => getComputedStyle(beam).strokeDashoffset);
  await page.waitForTimeout(350);
  const offscreenBeamAfter = await packageBeam.evaluate((beam) => getComputedStyle(beam).strokeDashoffset);
  assert.equal(offscreenBeamAfter, offscreenBeamBefore, "the featured card loop should pause outside the viewport");
  report.checks.push({ locale: "vi", state: "embedded AI pricing cards and featured motion", status: "passed", packages: 3, featured: "workflow", borderBeam: "moving and paused offscreen", svgFlow: "inbound packet animated" });
  report.checks.push({ locale: "vi", state: "embedded AI replaces integration section", status: "passed", capabilities: 3, industryUseCases: 4, packages: 3, routeAlignment, retiredAnchors });

  await page.goto(baseUrl + "/en#nd-ai-solutions", { waitUntil: "domcontentloaded", timeout: 30000 });
  await alignSection(page, "nd-ai-solutions");
  const enAiSection = page.locator("#nd-ai-solutions");
  await enAiSection.getByRole("heading", { name: "AI Embedded Directly Into Business Operations" }).waitFor({ state: "visible" });
  assert.equal(await enAiSection.locator("[data-ai-flow-node]").count(), 3);
  assert.equal(await enAiSection.locator("[data-industry-summary]").count(), 0);
  assert.equal(await enAiSection.locator("[data-package-card]").count(), 3);
  assert.equal(await enAiSection.locator("text=Quoted by scope").count(), 3, "English pricing labels should localize on all options");
  await captureStage(page, "en-embedded-ai-desktop-1440.png");
  report.checks.push({ locale: "en", state: "embedded AI content and interaction", status: "passed", capabilities: 3, industryUseCases: 4 });

  for (const width of [1024, 820, 768, 430, 390, 360, 320]) {
    await page.setViewportSize({ width, height: width < 500 ? 844 : 1000 });
    await alignSection(page, "nd-ai-solutions");
    await page.waitForTimeout(120);
    const metrics = await enAiSection.evaluate((section) => ({
      viewportWidth: innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      sectionWidth: section.getBoundingClientRect().width,
      sectionScrollWidth: section.scrollWidth,
      sectionClientWidth: section.clientWidth,
    }));
    assert.equal(metrics.documentWidth, width, "AI section must not cause page overflow at " + width + "px");
    assert.ok(metrics.sectionScrollWidth <= metrics.sectionClientWidth + 1, "AI content must remain within its section at " + width + "px");
    report.aiResponsive.push({ width, ...metrics });
    if (width === 390) {
      await captureStage(page, "en-embedded-ai-mobile-390.png");
      await alignSection(page, "ai-packages");
      await page.waitForTimeout(200);
      await captureStage(page, "en-ai-pricing-mobile-390.png");
    }
  }

  await page.setViewportSize({ width: 1440, height: 1200 });
  await page.goto(baseUrl + "/vi#thiet-bi-co-loi", { waitUntil: "domcontentloaded", timeout: 30000 });
  await alignSection(page, "thiet-bi-co-loi");
  await page.waitForTimeout(1000);
  await alignSection(page, "thiet-bi-co-loi");
  await page.waitForTimeout(1000);
  const equipment = page.locator("#thiet-bi-co-loi");
  const equipmentText = (await equipment.innerText()).replace(/\s+/g, " ").toLowerCase();
  for (const title of ["Hạ tầng & mạng", "Định danh & Auto-ID", "Tự động hóa nội bộ", "Vision & cảm biến"]) {
    assert.ok(equipmentText.includes(title.toLowerCase()), "equipment category should remain: " + title);
  }
  assert.equal(await equipment.locator("article").count(), 4, "compact equipment should retain four categories");
  assert.ok(!/Dell PowerEdge|HPE ProLiant|Zebra \/ Honeywell/.test(equipmentText), "vendor/model lists should remain omitted");
  await captureStage(page, "vi-equipment-summary-desktop-1440.png");
  report.checks.push({ locale: "vi", state: "compact equipment summary", status: "passed", categories: 4 });

  const autoContext = await browser.newContext({ viewport: { width: 1440, height: 1200 }, reducedMotion: "no-preference" });
  const autoPage = await autoContext.newPage();
  autoPage.on("pageerror", (error) => report.errors.page.push(error.message));
  autoPage.on("console", recordConsoleError);
  await autoPage.goto(baseUrl + "/vi#software", { waitUntil: "domcontentloaded", timeout: 30000 });
  await autoPage.getByRole("tab", { name: "Sản xuất", exact: true }).waitFor({ state: "visible" });
  await alignSection(autoPage, "software");
  await autoPage.waitForFunction(() => document.querySelector("[data-software-ecosystem]")?.getAttribute("data-autoplay-state") === "active");
  await selectIndustry(autoPage, "Sản xuất");
  const autoRoot = autoPage.locator("[data-software-ecosystem]");
  assert.equal(await autoRoot.getAttribute("data-active-industry"), "manufacturing", "the automatic sequence should begin at tab one");
  assert.equal(await autoPage.locator("[data-software-ecosystem]").getAttribute("data-active-stage"), "0");
  await autoPage.waitForTimeout(4600);
  assert.equal(await autoRoot.getAttribute("data-active-stage"), "0", "a manual industry click should hold the current step for five seconds");
  await autoPage.waitForFunction(() => {
    const root = document.querySelector("[data-software-ecosystem]");
    return root?.getAttribute("data-active-industry") === "manufacturing" && root?.getAttribute("data-active-stage") === "1";
  }, null, { timeout: 1600 });
  const sequenceAfterFirstStep = [
    ["manufacturing", "2"], ["manufacturing", "3"], ["manufacturing", "4"],
    ["construction", "0"], ["construction", "1"],
    ["logistics", "0"], ["logistics", "1"], ["logistics", "2"], ["logistics", "3"], ["logistics", "4"],
    ["manufacturing", "0"],
  ];
  for (const [expectedIndustry, expectedStage] of sequenceAfterFirstStep) {
    await autoPage.waitForFunction(({ industry, stage }) => {
      const root = document.querySelector("[data-software-ecosystem]");
      return root?.getAttribute("data-active-industry") === industry && root?.getAttribute("data-active-stage") === stage;
    }, { industry: expectedIndustry, stage: expectedStage }, { timeout: 2600 });
  }
  report.checks.push({ locale: "vi", state: "continuous 12-stage autoplay", status: "passed", intervalMs: 1500, manualPauseMs: 5000, cycle: sequenceAfterFirstStep });

  await autoPage.evaluate(() => {
    Object.defineProperty(document, "visibilityState", { configurable: true, value: "hidden" });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await autoPage.waitForTimeout(100);
  assert.equal(await autoPage.locator("[data-software-ecosystem]").getAttribute("data-autoplay-state"), "hidden-tab", "hidden page should pause the stage clock");
  const hiddenStage = await autoPage.locator("[data-software-ecosystem]").getAttribute("data-active-stage");
  await autoPage.waitForTimeout(3200);
  assert.equal(await autoPage.locator("[data-software-ecosystem]").getAttribute("data-active-stage"), hiddenStage, "hidden page should not advance stages");
  await autoPage.evaluate(() => {
    Object.defineProperty(document, "visibilityState", { configurable: true, value: "visible" });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await autoPage.waitForTimeout(100);
  assert.equal(await autoPage.locator("[data-software-ecosystem]").getAttribute("data-autoplay-state"), "active");
  await alignSection(autoPage, "contact");
  await autoPage.waitForTimeout(200);
  const offscreenStage = await autoPage.locator("[data-software-ecosystem]").getAttribute("data-active-stage");
  assert.equal(await autoPage.locator("[data-software-ecosystem]").getAttribute("data-autoplay-state"), "offscreen");
  await autoPage.waitForTimeout(3200);
  assert.equal(await autoPage.locator("[data-software-ecosystem]").getAttribute("data-active-stage"), offscreenStage, "offscreen section should pause autoplay");
  report.checks.push({ locale: "vi", state: "autoplay lifecycle", status: "passed", intervalMs: 1500, manualPauseMs: 5000, hiddenTab: "paused", offscreen: "paused" });
  await autoContext.close();

  const reducedContext = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  const reducedPage = await reducedContext.newPage();
  await reducedPage.goto(baseUrl + "/vi#software", { waitUntil: "domcontentloaded", timeout: 30000 });
  await reducedPage.getByRole("tab", { name: "Kho vận & Logistics", exact: true }).waitFor({ state: "visible" });
  await reducedPage.getByRole("tab", { name: "Kho vận & Logistics", exact: true }).click();
  await alignSection(reducedPage, "software");
  await reducedPage.waitForFunction(() => document.querySelector("[data-software-ecosystem]")?.getAttribute("data-autoplay-state") === "reduced-motion");
  assert.equal(await reducedPage.locator("[data-software-ecosystem]").getAttribute("data-autoplay-state"), "reduced-motion", "reduced motion should disable automatic progression");
  await reducedPage.waitForTimeout(7200);
  assert.equal(await reducedPage.locator("[data-software-ecosystem]").getAttribute("data-active-stage"), "0", "reduced-motion stage should remain stable");
  const reducedIconPart = reducedPage.locator('[data-stage-icon-active="true"] [data-icon-part="box"]');
  const reducedTransformBefore = await reducedIconPart.evaluate((part) => getComputedStyle(part).transform);
  await reducedPage.waitForTimeout(500);
  assert.equal(await reducedIconPart.evaluate((part) => getComputedStyle(part).transform), reducedTransformBefore, "reduced-motion users should not receive the repeating SVG loop");
  await captureStage(reducedPage, "vi-logistics-reduced-motion-1440.png");
  await reducedPage.goto(baseUrl + "/vi#nd-ai-solutions", { waitUntil: "domcontentloaded", timeout: 30000 });
  await alignSection(reducedPage, "nd-ai-solutions");
  const reducedAIPacket = reducedPage.locator("[data-ai-flow-packet]");
  assert.equal(await reducedAIPacket.evaluate((packet) => getComputedStyle(packet).visibility), "hidden", "reduced-motion AI diagram should not run a packet path animation");
  const reducedFeatured = reducedPage.locator('[data-package-featured="true"]');
  const reducedBeam = reducedFeatured.locator("[data-package-border-beam]");
  const reducedBeamOffset = await reducedBeam.evaluate((beam) => getComputedStyle(beam).strokeDashoffset);
  const reducedPackagePacket = reducedFeatured.locator("[data-package-incoming]");
  assert.equal(await reducedPackagePacket.evaluate((packet) => getComputedStyle(packet).visibility), "hidden", "reduced-motion pricing cards should not run SVG packets");
  await reducedPage.waitForTimeout(500);
  assert.equal(await reducedBeam.evaluate((beam) => getComputedStyle(beam).strokeDashoffset), reducedBeamOffset, "reduced-motion pricing cards should keep a static border");
  const reducedPulse = reducedPage.locator('[data-ai-active-pulse="vision"]');
  const reducedPulseTransform = await reducedPulse.evaluate((pulse) => getComputedStyle(pulse).transform);
  await reducedPage.waitForTimeout(500);
  assert.equal(await reducedPulse.evaluate((pulse) => getComputedStyle(pulse).transform), reducedPulseTransform, "reduced-motion capability selection should not pulse continuously");
  await captureStage(reducedPage, "vi-embedded-ai-reduced-motion-1440.png");
  report.checks.push({ locale: "vi", state: "reduced motion", status: "passed", autoplay: "disabled", userSelection: "preserved", aiPacket: "hidden" });
  await reducedContext.close();

  assert.deepEqual(report.errors.page, [], "browser should have no uncaught page errors");
  assert.deepEqual(report.errors.console, [], "browser should have no console errors");
  await writeFile(path.join(evidenceDir, "browser-report.json"), JSON.stringify(report, null, 2) + "\n");
  console.log("Software ecosystem checks passed: " + report.checks.length + " behavior checks, " + report.responsive.length + " responsive viewports. Evidence: " + evidenceDir);
} catch (error) {
  report.failure = error instanceof Error ? error.stack : String(error);
  await writeFile(path.join(evidenceDir, "browser-report.json"), JSON.stringify(report, null, 2) + "\n");
  throw error;
} finally {
  await browser.close();
}
