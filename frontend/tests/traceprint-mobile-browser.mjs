import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const baseUrl = process.env.TRACEPRINT_MOBILE_URL ?? "http://127.0.0.1:3461";
const evidenceDir = path.resolve(process.env.TRACEPRINT_EVIDENCE_DIR ?? "../docs/homepage-2026-refresh/evidence/traceprint-mobile");
const screenshotsDir = path.join(evidenceDir, "screenshots");
await mkdir(screenshotsDir, { recursive: true });

const report = {
  baseUrl,
  generatedAt: new Date().toISOString(),
  browser: "Chromium",
  checks: [],
  viewports: [],
  errors: { page: [], console: [], external: [] },
};

const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
report.browser = `Chromium ${browser.version()}`;

function watchPage(page) {
  page.on("pageerror", (error) => report.errors.page.push(error.message));
  page.on("console", (message) => {
    if (message.type() !== "error") return;
    const text = message.text();
    if (text.includes("ERR_NETWORK_CHANGED") || text.includes("ChatSocket") || text.includes("useChatSocket") || text.includes("wss://neurosus.com/socket.io") || text.includes("static.cloudflareinsights.com")) {
      report.errors.external.push(text);
    } else {
      report.errors.console.push(text);
    }
  });
}

async function navigateToSection(page, locale = "vi") {
  const response = await page.goto(`${baseUrl}/${locale}`, { waitUntil: "domcontentloaded", timeout: 30000 });
  assert.equal(response?.status(), 200, `${locale} homepage should load`);
  await page.locator("[data-traceprint-mobile]").waitFor({ state: "attached" });
  await page.waitForTimeout(1400);
  await page.evaluate(() => document.fonts.ready);
  if (await page.locator("[data-traceprint-viewport]").getAttribute("data-enhanced") === "true") {
    await page.waitForFunction(() => getComputedStyle(document.querySelector("#traceprint")).contentVisibility === "visible", null, { timeout: 5000 });
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  for (let attempt = 0; attempt < 80; attempt += 1) {
    const sceneTop = await page.locator("[data-traceprint-viewport]").evaluate((scene) => scene.getBoundingClientRect().top);
    if (sceneTop <= 100) break;
    await page.mouse.wheel(0, Math.max(100, Math.min(480, sceneTop - 140)));
    await page.waitForTimeout(40);
  }
  await page.waitForTimeout(300);
}

async function selectStage(page, index) {
  const button = page.locator(`[data-traceprint-nav-index="${index}"]`);
  await button.click();
  await page.waitForFunction((target) => {
    return document.querySelector('[data-traceprint-card][data-traceprint-active="true"]')?.getAttribute("data-traceprint-stage-index") === String(target);
  }, index, { timeout: 7000 });
  await page.waitForFunction(() => getComputedStyle(document.querySelector("[data-traceprint-viewport]")).position === "sticky", null, { timeout: 5000 });
  await page.waitForFunction((target) => {
    const active = document.querySelector('[data-traceprint-card][data-traceprint-active="true"]');
    return active?.getAttribute("data-traceprint-stage-index") === String(target) && Number(getComputedStyle(active).opacity) >= 0.98;
  }, index, { timeout: 7000 });
  await page.waitForTimeout(520);
}

try {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "no-preference" });
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  watchPage(page);
  await navigateToSection(page, "vi");
  await selectStage(page, 0);

  const mobileExperience = page.locator("[data-traceprint-mobile]");
  const mobileViewport = page.locator("[data-traceprint-viewport]");
  const cards = page.locator("[data-traceprint-card]");
  assert.equal(await cards.count(), 5, "mobile workflow should render five distinct image cards");
  assert.equal(await mobileExperience.isVisible(), true, "mobile experience should be visible below 660px");
  assert.equal(await mobileViewport.getAttribute("data-enhanced"), "true", "mobile scene should enhance to a pinned scroll experience");
  assert.equal(await page.locator(".traceprint-desktop").isVisible(), false, "desktop workflow should not be shown on mobile");
  await page.waitForFunction(() => [...document.querySelectorAll("[data-traceprint-card] img")].filter((image) => image.complete && image.naturalWidth > 0).length >= 1, null, { timeout: 15000 });
  const controls = await page.evaluate(() => {
    const scene = document.querySelector("[data-traceprint-viewport]");
    const sceneRect = scene?.getBoundingClientRect();
    const centers = [...document.querySelectorAll("[data-traceprint-nav-index]")].map((button) => {
      const rect = button.getBoundingClientRect();
      return rect.left + rect.width / 2;
    });
    return {
      headerCount: document.querySelectorAll("[data-traceprint-viewport] .topline").length,
      wrapperBorderTop: scene && getComputedStyle(scene).borderTopWidth,
      wrapperBorderRight: scene && getComputedStyle(scene).borderRightWidth,
      sceneCenter: sceneRect && sceneRect.left + sceneRect.width / 2,
      buttonCenters: centers,
      liveLabelExists: Boolean(document.querySelector("[data-traceprint-current][aria-live='polite']")),
    };
  });
  assert.equal(controls.headerCount, 0, "mobile viewport should not repeat the TracePrint/01-of-05 header");
  assert.equal(controls.wrapperBorderTop, "0px", "the outer viewport border should be removed");
  assert.equal(controls.wrapperBorderRight, "0px", "the outer viewport border should be removed on every side");
  assert.ok(Math.abs((controls.buttonCenters[0] + controls.buttonCenters.at(-1)) / 2 - controls.sceneCenter) <= 1, "step numbers should be centered under the card");
  assert.ok(controls.buttonCenters.slice(1).every((center, index) => Math.abs(center - controls.buttonCenters[index] - 38) <= 1), "step numbers should use a compact 8px gap");
  assert.equal(controls.liveLabelExists, true, "the active stage remains announced to assistive technology");
  report.checks.push({ interaction: "outer header removal and centered step-number buttons", status: "passed", geometry: controls });
  const deck = await page.evaluate(() => [...document.querySelectorAll("[data-traceprint-card]")].map((card) => {
    const transform = new DOMMatrixReadOnly(getComputedStyle(card).transform);
    return {
      index: Number(card.getAttribute("data-traceprint-stage-index")),
      opacity: Number(getComputedStyle(card).opacity),
      rotation: Math.atan2(transform.b, transform.a) * (180 / Math.PI),
      center: card.getBoundingClientRect().left + card.getBoundingClientRect().width / 2,
    };
  }));
  assert.equal(deck.length, 5, "the initial deck should include all five cards");
  assert.ok(deck.every((card) => card.opacity >= 0.4), "the initial stack should reveal each card edge");
  assert.ok(deck[1].rotation > 3 && deck[2].rotation < -3 && deck[3].rotation > 3 && deck[4].rotation < -3, "stacked cards should alternate a left/right zic-zac tilt");
  assert.ok(deck[1].center > deck[0].center && deck[2].center < deck[0].center, "neighboring deck layers should offset to alternating sides");
  report.checks.push({ interaction: "alternating 5-card deck", status: "passed", cards: deck });
  await page.screenshot({ path: path.join(screenshotsDir, "vi-stage-01.png"), fullPage: false });

  const desktopPaths = [
    "/industries/traceprint-line.webp",
    "/images/traceprint/rfid-encode.webp",
    "/images/traceprint/laser-datamatrix.webp",
    "/industries/ot-integration.webp",
    "/images/traceprint/trace-verification.webp",
  ];
  const titles = ["Barcode & QR Label", "RFID Print & Encode", "Laser DataMatrix", "OT Hardware Connector", "Verify & Trace Log"];
  const stageScrollY = [];
  for (let index = 0; index < 5; index += 1) {
    await selectStage(page, index);
    stageScrollY[index] = await page.evaluate(() => window.scrollY);
    const active = page.locator('[data-traceprint-card][data-traceprint-active="true"]');
    assert.equal(await active.getAttribute("data-traceprint-stage-index"), String(index), `stage ${index + 1} should become active`);
    assert.equal(await active.locator("h3").innerText(), titles[index], `stage ${index + 1} should show its matching card title`);
    assert.equal(await active.locator("img").getAttribute("src").then((src) => decodeURIComponent(src ?? "").includes(desktopPaths[index])), true, `stage ${index + 1} should use its assigned image`);
    const geometry = await page.evaluate(() => {
      const scene = document.querySelector("[data-traceprint-viewport]");
      const activeCard = document.querySelector('[data-traceprint-card][data-traceprint-active="true"]');
      const sceneRect = scene?.getBoundingClientRect();
      const cardRect = activeCard?.getBoundingClientRect();
      const image = activeCard?.querySelector("img");
      const body = activeCard?.querySelector("p");
      return {
        viewportWidth: window.innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        scene: sceneRect && { top: sceneRect.top, bottom: sceneRect.bottom, height: sceneRect.height },
        card: cardRect && { left: cardRect.left, right: cardRect.right, top: cardRect.top, bottom: cardRect.bottom, width: cardRect.width, height: cardRect.height },
        imageLoaded: Boolean(image?.complete && image.naturalWidth > 0),
        descriptionVisible: Boolean(body && body.getBoundingClientRect().height > 0),
        activeCount: document.querySelectorAll('[data-traceprint-card][data-traceprint-active="true"]').length,
        contactRailClear: (() => {
          const contact = document.querySelector(".floating-contact-mobile .fixed")?.getBoundingClientRect();
          const copy = body?.getBoundingClientRect();
          const buttons = [...document.querySelectorAll("[data-traceprint-nav-index]")].map((button) => button.getBoundingClientRect());
          const overlaps = (a, b) => a && b && a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
          return !contact || (!overlaps(contact, copy) && buttons.every((button) => !overlaps(contact, button)));
        })(),
      };
    });
    assert.equal(geometry.documentWidth, geometry.viewportWidth, `stage ${index + 1} should not create horizontal page overflow`);
    assert.equal(geometry.activeCount, 1, `stage ${index + 1} should have one active card`);
    assert.ok(geometry.card && geometry.card.left >= -1 && geometry.card.right <= 391, `stage ${index + 1} card should remain inside the 390px viewport`);
    assert.ok(geometry.scene && geometry.scene.top >= 78 && geometry.scene.bottom <= 845, `stage ${index + 1} scene should remain pinned below the site header`);
    assert.equal(geometry.imageLoaded, true, `stage ${index + 1} image should load`);
    assert.equal(geometry.descriptionVisible, true, `stage ${index + 1} description should remain visible`);
    assert.equal(geometry.contactRailClear, true, `stage ${index + 1} text and step controls should stay clear of the floating contact rail`);
    report.checks.push({ locale: "vi", stage: index + 1, title: await active.locator("h3").innerText(), image: desktopPaths[index], geometry, status: "passed" });
    await page.screenshot({ path: path.join(screenshotsDir, `vi-stage-0${index + 1}.png`), fullPage: false });
  }

  const runway = await page.evaluate(() => {
    const runwayElement = document.querySelector("[data-traceprint-runway]");
    const scene = document.querySelector("[data-traceprint-viewport]");
    return {
      scrollDistance: Number(runwayElement?.getAttribute("data-traceprint-scroll-distance")),
      holdDistance: Number(runwayElement?.getAttribute("data-traceprint-scroll-distance")) - Math.round(window.innerHeight * 3.2),
      runwayHeight: runwayElement?.getBoundingClientRect().height ?? 0,
      sceneHeight: scene?.getBoundingClientRect().height ?? 0,
      position: scene ? getComputedStyle(scene).position : "missing",
      pinSpacerCount: document.querySelectorAll(".pin-spacer-traceprint-mobile-scroll").length,
    };
  });
  assert.equal(runway.position, "sticky", "the card viewport should use section-bounded sticky positioning");
  assert.ok(Math.abs(runway.runwayHeight - runway.sceneHeight - runway.scrollDistance) <= 1, "the section runway should contain exactly one viewport plus its scroll distance");
  assert.ok(Math.abs(runway.holdDistance - Math.round(844 * 0.65)) <= 1, "the runway should include a 0.65-viewport final-card hold after the four transitions");
  assert.equal(runway.pinSpacerCount, 0, "the TracePrint sequence should not create an auto-growing ScrollTrigger pin spacer");
  report.checks.push({ interaction: "section-owned sticky runway and final hold", status: "passed", geometry: runway });

  const holdTargetY = await page.evaluate((startY) => {
    const runwayElement = document.querySelector("[data-traceprint-runway]");
    const holdDistance = Number(runwayElement?.getAttribute("data-traceprint-scroll-distance")) - Math.round(window.innerHeight * 3.2);
    return startY + Math.round(holdDistance * 0.25);
  }, stageScrollY[4]);
  await page.evaluate((y) => window.scrollTo(0, y), holdTargetY);
  await page.waitForTimeout(520);
  const holdGeometry = await page.evaluate(() => {
    const scene = document.querySelector("[data-traceprint-viewport]");
    const stage = document.querySelector('[data-traceprint-card][data-traceprint-active="true"]');
    const sceneRect = scene?.getBoundingClientRect();
    const cardRect = stage?.getBoundingClientRect();
    return {
      scrollY: Math.round(window.scrollY),
      activeIndex: stage?.getAttribute("data-traceprint-stage-index"),
      scene: sceneRect && { top: sceneRect.top, bottom: sceneRect.bottom, position: getComputedStyle(scene).position },
      card: cardRect && { top: cardRect.top, bottom: cardRect.bottom, opacity: Number(getComputedStyle(stage).opacity) },
      section: document.querySelector("#traceprint")?.getBoundingClientRect().toJSON(),
    };
  });
  assert.equal(holdGeometry.activeIndex, "4", "card five should remain the active card throughout its final hold");
  assert.equal(holdGeometry.scene?.position, "sticky", "the final card hold should stay in sticky mode");
  assert.ok(Math.abs((holdGeometry.scene?.top ?? 0) - 88) <= 2, "the final card should stay pinned below the site header during the hold");
  assert.ok((holdGeometry.card?.opacity ?? 0) >= 0.98, "card five should remain fully visible throughout the hold");
  report.checks.push({ interaction: "card five remains pinned through final hold", status: "passed", geometry: holdGeometry });
  await page.screenshot({ path: path.join(screenshotsDir, "vi-stage-05-hold.png"), fullPage: false });

  const releaseTargetY = await page.evaluate(() => {
    const runwayElement = document.querySelector("[data-traceprint-runway]");
    const totalDistance = Number(runwayElement?.getAttribute("data-traceprint-scroll-distance"));
    const runwayTop = (runwayElement?.getBoundingClientRect().top ?? 0) + window.scrollY;
    return runwayTop - 88 + totalDistance;
  });
  await page.evaluate((y) => window.scrollTo(0, y), releaseTargetY);
  await page.waitForTimeout(500);
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(360);
  const releaseGeometry = await page.evaluate(() => {
    const sceneRect = document.querySelector("[data-traceprint-viewport]")?.getBoundingClientRect();
    const sectionRect = document.querySelector("#traceprint")?.getBoundingClientRect();
    const nextRect = document.querySelector("#nd-ai-solutions")?.getBoundingClientRect();
    return {
      scrollY: Math.round(window.scrollY),
      scene: sceneRect && { top: sceneRect.top, bottom: sceneRect.bottom },
      section: sectionRect && { top: sectionRect.top, bottom: sectionRect.bottom },
      nextSection: nextRect && { top: nextRect.top, bottom: nextRect.bottom },
      activeIndex: document.querySelector('[data-traceprint-card][data-traceprint-active="true"]')?.getAttribute("data-traceprint-stage-index"),
    };
  });
  assert.equal(releaseGeometry.activeIndex, "4", "leaving the runway should retain the completed fifth-step identity");
  assert.ok((releaseGeometry.scene?.top ?? 0) < 88, "the scene should leave with its own section after the runway ends");
  assert.ok((releaseGeometry.nextSection?.top ?? 0) >= (releaseGeometry.scene?.bottom ?? 0) - 1, "TracePrint should not overlap the following AI section during its bounded exit");
  report.checks.push({ interaction: "section-bounded release before following section", status: "passed", geometry: releaseGeometry });
  await page.screenshot({ path: path.join(screenshotsDir, "vi-section-release.png"), fullPage: false });

  const transitionStart = stageScrollY[1];
  const transitionEnd = stageScrollY[2];
  await page.evaluate(({ start, end }) => new Promise((resolve) => {
    let startedAt = 0;
    const animateScroll = (now) => {
      if (!startedAt) startedAt = now;
      const progress = Math.min((now - startedAt) / 460, 0.35);
      window.scrollTo(0, start + (end - start) * progress);
      if (progress < 0.35) requestAnimationFrame(animateScroll);
      else resolve();
    };
    requestAnimationFrame(animateScroll);
  }), { start: transitionStart, end: transitionEnd });
  await page.waitForTimeout(60);
  const transition = await page.evaluate(() => {
    const cards = [...document.querySelectorAll("[data-traceprint-card]")];
    const visible = cards.filter((card) => Number(getComputedStyle(card).opacity) > 0.08);
    const visibleCards = visible.map((card) => {
      const computed = getComputedStyle(card);
      const matrix = new DOMMatrixReadOnly(getComputedStyle(card).transform);
      return {
        index: Number(card.getAttribute("data-traceprint-stage-index")),
        opacity: Number(computed.opacity),
        left: card.getBoundingClientRect().left,
        rotation: Math.atan2(matrix.b, matrix.a) * (180 / Math.PI),
      };
    });
    const scene = document.querySelector("[data-traceprint-viewport]").getBoundingClientRect();
    return {
      viewportWidth: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      scene: { top: scene.top, bottom: scene.bottom },
      visibleCardIndexes: visibleCards.map((card) => card.index),
      visibleCards,
      activeIndex: Number(document.querySelector('[data-traceprint-card][data-traceprint-active="true"]')?.getAttribute("data-traceprint-stage-index")),
      activeTitle: document.querySelector('[data-traceprint-card][data-traceprint-active="true"] h3')?.textContent,
      currentLabel: document.querySelector("[data-traceprint-current]")?.textContent,
    };
  });
  assert.equal(transition.documentWidth, transition.viewportWidth, "card rotation should not create horizontal page overflow");
  assert.ok(transition.visibleCardIndexes.length >= 2, "the transition should visibly show the outgoing and incoming image cards together");
  assert.ok(transition.visibleCards.some((card) => card.index === 1 && card.rotation < -0.5 && card.opacity < 0.98), "the outgoing image card should be visibly moving left and rotating during its handoff");
  assert.ok(transition.visibleCards.some((card) => card.index === 2 && card.opacity > 0.08), "the next image card should enter during the outgoing card's motion");
  assert.equal(transition.activeIndex, 2, "the foreground card should own the active step during handoff");
  assert.match(transition.currentLabel, /Laser DataMatrix/, "the live stage label should match the foreground card during handoff");
  await page.screenshot({ path: path.join(screenshotsDir, "vi-transition-02-03.png"), fullPage: false });
  report.checks.push({ interaction: "mid-scroll card handoff", status: "passed", geometry: transition });

  await selectStage(page, 1);
  await selectStage(page, 4);
  await selectStage(page, 0);
  assert.equal(await page.locator('[data-traceprint-card][data-traceprint-active="true"]').getAttribute("data-traceprint-stage-index"), "0", "backward scroll navigation should return to stage one");
  report.checks.push({ interaction: "forward selection, reverse selection and return to origin", status: "passed" });

  for (const width of [320, 360, 390, 430, 659]) {
    await page.setViewportSize({ width, height: width === 320 ? 568 : 844 });
    await page.waitForTimeout(350);
    await selectStage(page, 0);
    const metrics = await page.evaluate(() => {
      const root = document.querySelector("[data-traceprint-mobile]");
      const scene = document.querySelector("[data-traceprint-viewport]");
      const activeCard = document.querySelector('[data-traceprint-card][data-traceprint-active="true"]');
      const rect = activeCard?.getBoundingClientRect();
      const sceneRect = scene?.getBoundingClientRect();
      return {
        width: window.innerWidth,
        height: window.innerHeight,
        documentWidth: document.documentElement.scrollWidth,
        mobileVisible: Boolean(root && getComputedStyle(root).display !== "none"),
        enhanced: scene?.getAttribute("data-enhanced"),
        card: rect && { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom, height: rect.height },
        scene: sceneRect && { top: sceneRect.top, bottom: sceneRect.bottom, height: sceneRect.height },
      };
    });
    assert.equal(metrics.documentWidth, width, `page should not overflow horizontally at ${width}px`);
    assert.equal(metrics.mobileVisible, true, `mobile experience should be visible at ${width}px`);
    assert.equal(metrics.enhanced, "true", `pinned version should remain active at ${width}px`);
    assert.ok(metrics.card && metrics.card.left >= -1 && metrics.card.right <= width + 1, `card should fit at ${width}px`);
    assert.ok(metrics.scene && metrics.scene.top >= 78 && metrics.scene.bottom <= metrics.height + 1, `pinned viewport should fit below the header at ${width}px`);
    assert.ok(metrics.scene && metrics.height - metrics.scene.bottom <= (metrics.height < 700 ? 110 : 140), `mobile layout should reduce the unused lower viewport area at ${width}px`);
    if (width === 320 || width === 390 || width === 659) await page.screenshot({ path: path.join(screenshotsDir, `vi-layout-${width}.png`), fullPage: false });
    report.viewports.push(metrics);
  }

  await navigateToSection(page, "en");
  assert.equal(await page.locator("[data-traceprint-card]").count(), 5, "English workflow should retain all five cards");
  await selectStage(page, 2);
  assert.match(await page.locator('[data-traceprint-card][data-traceprint-active="true"] h3').innerText(), /Laser DataMatrix/);
  await page.screenshot({ path: path.join(screenshotsDir, "en-stage-03.png"), fullPage: false });
  report.checks.push({ locale: "en", interaction: "stage navigation and localized title", status: "passed" });

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.waitForTimeout(350);
  await page.waitForFunction(() => {
    const image = document.querySelector(".traceprint-desktop img");
    return Boolean(image?.complete && image.naturalWidth > 0);
  }, null, { timeout: 15000 });
  const desktop = await page.evaluate(() => {
    const mobile = document.querySelector("[data-traceprint-mobile]");
    const panel = document.querySelector(".traceprint-desktop");
    return {
      width: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      mobileDisplay: mobile ? getComputedStyle(mobile).display : "missing",
      desktopDisplay: panel ? getComputedStyle(panel).display : "missing",
      desktopBounds: panel?.getBoundingClientRect().toJSON() ?? null,
    };
  });
  assert.equal(desktop.documentWidth, 1440, "desktop should not overflow");
  assert.equal(desktop.mobileDisplay, "none", "mobile experience should remain hidden on desktop");
  assert.notEqual(desktop.desktopDisplay, "none", "existing desktop panel should remain visible");
  await page.goto(`${baseUrl}/vi#traceprint`, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(1200);
  await page.evaluate(() => {
    const section = document.querySelector("#traceprint");
    if (!section) return;
    const previousBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, section.getBoundingClientRect().top + window.scrollY - 96);
    document.documentElement.style.scrollBehavior = previousBehavior;
  });
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(screenshotsDir, "vi-desktop-1440.png"), fullPage: false });
  report.viewports.push(desktop);
  report.checks.push({ interaction: "desktop layout preserved at 1440px", status: "passed" });

  for (const width of [660, 820, 1024, 1060, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => {
      const section = document.querySelector("#traceprint");
      if (!section) return;
      section.style.contentVisibility = "visible";
      const previousBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = "auto";
      window.scrollTo(0, section.getBoundingClientRect().top + window.scrollY - 96);
      document.documentElement.style.scrollBehavior = previousBehavior;
    });
    await page.waitForTimeout(300);
    const metrics = await page.evaluate(() => ({
      width: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      mobileDisplay: getComputedStyle(document.querySelector("[data-traceprint-mobile]")).display,
      desktopDisplay: getComputedStyle(document.querySelector(".traceprint-desktop")).display,
    }));
    assert.equal(metrics.documentWidth, width, `desktop/tablet page should not overflow at ${width}px`);
    assert.equal(metrics.mobileDisplay, "none", `mobile stack should not change the tablet/desktop view at ${width}px`);
    assert.notEqual(metrics.desktopDisplay, "none", `existing TracePrint layout should remain visible at ${width}px`);
    report.viewports.push(metrics);
    if (width === 660 || width === 820) await page.screenshot({ path: path.join(screenshotsDir, `layout-${width}.png`), fullPage: false });
  }

  await context.close();

  const reducedContext = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const reducedPage = await reducedContext.newPage();
  watchPage(reducedPage);
  await navigateToSection(reducedPage, "vi");
  const fallback = await reducedPage.evaluate(() => ({
    enhanced: document.querySelector("[data-traceprint-viewport]")?.getAttribute("data-enhanced"),
    cards: [...document.querySelectorAll("[data-traceprint-card]")].map((card) => ({ display: getComputedStyle(card).display, position: getComputedStyle(card).position, height: card.getBoundingClientRect().height })),
  }));
  assert.equal(fallback.enhanced, "false", "reduced motion should use the static fallback");
  assert.equal(fallback.cards.length, 5, "static fallback should retain every process step");
  assert.ok(fallback.cards.every((card) => card.display !== "none" && card.position !== "absolute" && card.height > 0), "all reduced-motion cards should remain in document flow");
  report.checks.push({ interaction: "reduced-motion static fallback", status: "passed", fallback });
  await reducedContext.close();

  assert.deepEqual(report.errors.page, [], "browser should not produce page errors");
  assert.deepEqual(report.errors.console, [], "browser should not produce application console errors");
} catch (error) {
  report.failure = error instanceof Error ? error.stack : String(error);
  throw error;
} finally {
  await writeFile(path.join(evidenceDir, "browser-report.json"), `${JSON.stringify(report, null, 2)}\n`);
  await browser.close();
}

console.log(JSON.stringify({ checks: report.checks.length, viewports: report.viewports.length, errors: report.errors, evidenceDir }, null, 2));
