import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const baseUrl = process.env.SITE_TYPOGRAPHY_URL ?? "http://127.0.0.1:3427";
const evidenceDir = path.resolve(
  process.cwd(),
  "../docs/homepage-2026-refresh/evidence/typography",
);
await mkdir(evidenceDir, { recursive: true });

const routes = [
  "",
  "/about",
  "/blog",
  "/blog/future-of-computer-vision-in-hse",
  "/case-studies",
  "/pricing",
  "/solutions",
  "/solutions/visionguard",
  "/technology",
];
const fullWidths = [1920, 1440, 1280, 1024, 820, 768, 720, 430, 390, 360, 320];
const report = {
  baseUrl,
  browser: "Chromium",
  routes: [],
  responsive: [],
  interactions: [],
  errors: { page: [], console: [], networkChurn: [], knownChat: [] },
  failedRequests: [],
};

const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
report.browser = `Chromium ${browser.version()}`;

try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  page.on("pageerror", (error) => report.errors.page.push(error.message));
  page.on("console", (message) => {
    if (message.type() !== "error") return;
    const text = message.text();
    if (text.includes("wss://neurosus.com/socket.io") || text.includes("[useChatSocket]")) {
      report.errors.knownChat.push(text);
    } else if (text.includes("ERR_NETWORK_CHANGED")) {
      report.errors.networkChurn.push({ text, source: message.location().url });
    } else {
      report.errors.console.push(text);
    }
  });
  page.on("requestfailed", (request) => {
    report.failedRequests.push({ url: request.url(), error: request.failure()?.errorText ?? "unknown" });
  });

  for (const locale of ["vi", "en"]) {
    for (const route of routes) {
      for (const width of [1440, 390]) {
        await page.setViewportSize({ width, height: width < 600 ? 844 : 900 });
        let response;
        for (let attempt = 0; attempt < 3; attempt += 1) {
          try {
            response = await page.goto(`${baseUrl}/${locale}${route}`, {
              waitUntil: "domcontentloaded",
              timeout: 30000,
            });
            break;
          } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            if (attempt === 2 || !/ERR_NETWORK_CHANGED|ERR_CONNECTION_RESET/.test(message)) throw error;
            await page.waitForTimeout(250 * (attempt + 1));
          }
        }
        await page.evaluate(() => document.fonts.ready);
        await page.waitForTimeout(100);

        const snapshot = await page.evaluate(() => {
          const visible = (element) => {
            const style = getComputedStyle(element);
            const rect = element.getBoundingClientRect();
            return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
          };
          const textElements = Array.from(document.querySelectorAll("h1,h2,h3,h4,h5,h6,p,li,label,button,a"))
            .filter((element) => visible(element) && (element.textContent?.trim().length ?? 0) > 2)
            .map((element) => Number.parseFloat(getComputedStyle(element).fontSize));
          const sorted = textElements.toSorted((a, b) => a - b);
          const q = (fraction) => sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * fraction))] ?? null;
          const heading = Array.from(document.querySelectorAll("h1"))
            .find(visible);
          const nav = document.querySelector("nav[aria-label='Homepage sections'],nav[aria-label='Mục trên trang chủ']");
          const navText = nav?.querySelector("a,button");
          return {
            url: location.pathname,
            title: document.title,
            viewportWidth: innerWidth,
            documentWidth: document.documentElement.scrollWidth,
            visibleTextElements: sorted.length,
            fontPx: {
              p10: q(0.1),
              median: q(0.5),
              p90: q(0.9),
              under14: sorted.filter((value) => value < 14).length,
              atMost12: sorted.filter((value) => value <= 12.1).length,
            },
            headingPx: heading ? Number.parseFloat(getComputedStyle(heading).fontSize) : null,
            navPx: navText ? Number.parseFloat(getComputedStyle(navText).fontSize) : null,
            hasMain: Boolean(document.querySelector("main")),
            hasBodyText: (document.body.innerText.trim().length > 100),
          };
        });

        assert.equal(response?.status(), 200, `${locale}${route} returned ${response?.status()}`);
        assert.equal(snapshot.hasMain, true, `${locale}${route} should render main content`);
        assert.equal(snapshot.hasBodyText, true, `${locale}${route} should render visible content`);
        assert.ok(snapshot.documentWidth <= width + 1, `${locale}${route} overflows at ${width}px: ${snapshot.documentWidth}`);
        assert.ok(snapshot.visibleTextElements > 8, `${locale}${route} did not produce enough visible text samples`);
        if (route === "" && width === 1440) {
          assert.ok(snapshot.headingPx >= 40, `homepage desktop title should be at least 40px: ${snapshot.headingPx}`);
          assert.equal(snapshot.navPx, 14, `homepage desktop navigation should be 14px: ${snapshot.navPx}`);
          await page.screenshot({ path: path.join(evidenceDir, `${locale}-homepage-desktop-1440.png`), fullPage: false });
        }
        if (route === "" && width === 390) {
          assert.ok(snapshot.headingPx >= 28, `homepage mobile title should remain readable: ${snapshot.headingPx}`);
          await page.screenshot({ path: path.join(evidenceDir, `${locale}-homepage-mobile-390.png`), fullPage: false });
        }
        report.routes.push({ locale, route, width, status: response.status(), ...snapshot });
      }
    }
  }

  for (const width of [1440, 1024]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForTimeout(1200);
    const suffix = width >= 1280 ? "wide" : "compact";
    const menuId = `factory-solutions-${suffix}-menu`;
    const trigger = page.locator(`button[aria-controls="${menuId}"]`);
    const menu = page.locator(`#${menuId}`);
    await trigger.hover();
    await menu.waitFor({ state: "visible" });
    await trigger.click();
    await menu.waitFor({ state: "visible" });
    const options = await page.locator(`#${menuId} a`).count();
    assert.ok(options > 0, `factory dropdown must show options at ${width}px`);
    const menuState = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      viewportWidth: innerWidth,
      navigationFontPx: Number.parseFloat(getComputedStyle(document.querySelector("nav[aria-label='Mục trên trang chủ'] a")).fontSize),
    }));
    assert.ok(menuState.documentWidth <= width + 1, `open menu must not overflow at ${width}px`);
    assert.equal(menuState.navigationFontPx, 14, `navigation must remain 14px at ${width}px`);
    await page.keyboard.press("Escape");
    await menu.waitFor({ state: "hidden" });
    await trigger.focus();
    await page.keyboard.press("Enter");
    await menu.waitFor({ state: "visible" });
    await page.keyboard.press("Escape");
    await menu.waitFor({ state: "hidden" });
    report.interactions.push({ width, menuId, options, ...menuState, hover: true, clickAfterHover: true, keyboardOpen: true, escapeDismissed: true });
  }

  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: width < 600 ? 844 : 900 });
    await page.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; });
    await page.locator("#sfactory").scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);
    await page.evaluate(() => window.scrollBy(0, -200));
    await page.waitForTimeout(300);
    await page.screenshot({
      path: path.join(evidenceDir, `vi-sfactory-${width}.png`),
      fullPage: false,
    });
  }

  for (const width of fullWidths) {
    await page.setViewportSize({ width, height: width <= 600 ? 844 : 900 });
    const response = await page.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.evaluate(() => document.fonts.ready);
    const state = await page.evaluate(() => ({
      viewportWidth: innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      overflowNodes: Array.from(document.querySelectorAll("body *"))
        .filter((element) => {
          const rect = element.getBoundingClientRect();
          return rect.width > 0 && (rect.left < -1 || rect.right > innerWidth + 1);
        })
        .slice(0, 8)
        .map((element) => ({ tag: element.tagName, id: element.id, className: typeof element.className === "string" ? element.className.slice(0, 100) : "" })),
      headingPx: (() => {
        const heading = document.querySelector("h1");
        return heading ? Number.parseFloat(getComputedStyle(heading).fontSize) : null;
      })(),
    }));
    assert.equal(response?.status(), 200, `homepage returned ${response?.status()} at ${width}px`);
    assert.ok(state.documentWidth <= width + 1, `homepage overflows at ${width}px: ${JSON.stringify(state)}`);
    report.responsive.push({ width, ...state });
  }

  const reducedContext = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const reducedPage = await reducedContext.newPage();
  reducedPage.setDefaultTimeout(12000);
  reducedPage.on("pageerror", (error) => report.errors.page.push(error.message));
  for (const width of [1920, 1440, 1024, 820, 390, 320]) {
    await reducedPage.setViewportSize({ width, height: width <= 600 ? 844 : 900 });
    const response = await reducedPage.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded", timeout: 30000 });
    await reducedPage.waitForFunction(
      () => document.querySelector("[data-cinematic-story]")?.getAttribute("data-cinematic-static") === "true",
      null,
      { timeout: 5000 },
    );
    await reducedPage.evaluate(() => document.fonts.ready);
    const state = await reducedPage.evaluate(() => ({
      viewportWidth: innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      reducedMotion: matchMedia("(prefers-reduced-motion: reduce)").matches,
      staticStory: document.querySelector("[data-cinematic-story]")?.getAttribute("data-cinematic-static") === "true",
    }));
    assert.equal(response?.status(), 200, `reduced-motion homepage returned ${response?.status()} at ${width}px`);
    assert.ok(state.reducedMotion && state.staticStory, "reduced motion must use the static story state");
    assert.ok(state.documentWidth <= width + 1, `reduced-motion homepage overflows at ${width}px: ${JSON.stringify(state)}`);
    report.responsive.push({ width, reducedMotion: true, ...state });
  }
  await reducedContext.close();

  assert.deepEqual(report.errors.page, [], "no browser page errors expected");
  await writeFile(path.join(evidenceDir, "browser-report.json"), `${JSON.stringify(report, null, 2)}\n`);
  console.log(JSON.stringify({
    browser: report.browser,
    routeChecks: report.routes.length,
    responsiveWidths: report.responsive.map((item) => item.width),
    menuChecks: report.interactions.length,
    pageErrors: report.errors.page.length,
    appConsoleErrors: report.errors.console.length,
    networkChurnErrors: report.errors.networkChurn.length,
    knownChatErrors: report.errors.knownChat.length,
    failedRequests: report.failedRequests.length,
    evidenceDir,
  }, null, 2));
} catch (error) {
  report.failure = error instanceof Error ? error.stack : String(error);
  await writeFile(path.join(evidenceDir, "browser-report.json"), `${JSON.stringify(report, null, 2)}\n`);
  throw error;
} finally {
  await browser.close();
}
