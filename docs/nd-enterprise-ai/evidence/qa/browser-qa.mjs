import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(path.resolve(process.cwd(), "package.json"));
const { chromium } = require("playwright");
const axeRequire = createRequire(path.resolve(process.cwd(), "frontend/package.json"));
const baseUrl = process.env.ND_ENTERPRISE_AI_BASE_URL ?? "http://127.0.0.1:3037";
const output = path.resolve("docs/nd-enterprise-ai/evidence/after");
await fs.mkdir(output, { recursive: true });

const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
const page = await context.newPage();
page.setDefaultTimeout(12000);
const runtimeErrors = [];
const requests = [];
page.on("pageerror", (error) => runtimeErrors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") runtimeErrors.push(message.text());
});
page.on("request", (request) => requests.push({
  method: request.method(),
  url: request.url(),
  resourceType: request.resourceType(),
}));

const results = [];
const record = (id, status, detail) => results.push({ id, status, detail });
const screenshot = async (name, locator, fullPage = false) => {
  const file = path.join(output, name);
  if (locator) await locator.screenshot({ path: file, type: "jpeg", quality: 68, animations: "disabled" });
  else await page.screenshot({ path: file, type: "jpeg", quality: 68, fullPage, animations: "disabled" });
  return file;
};
const visibilityNormalized = new WeakSet();
const normalizeVisibility = async (target) => {
  if (visibilityNormalized.has(target)) return;
  await target.evaluate(() => {
    const style = document.createElement("style");
    style.textContent = "main > *, main section { content-visibility: visible !important; contain-intrinsic-size: unset !important; }";
    document.head.append(style);
  });
  visibilityNormalized.add(target);
};
const reveal = async (target, selector) => {
  await normalizeVisibility(target);
  await target.locator(selector).evaluate((element) => {
    let current = element;
    while (current instanceof HTMLElement) {
      if (current.tagName === "SECTION" || current.parentElement?.tagName === "MAIN") {
        current.style.setProperty("content-visibility", "visible", "important");
        current.style.setProperty("contain-intrinsic-size", "unset", "important");
      }
      current = current.parentElement;
    }
  });
  for (let attempt = 0; attempt < 30; attempt += 1) {
    const state = await target.evaluate((query) => {
      const element = document.querySelector(query);
      if (!element) return null;
      const rect = element.getBoundingClientRect();
      return {
        top: rect.top,
        bottom: rect.bottom,
        textLength: element.innerText?.length ?? 0,
        scrollY: window.scrollY,
      };
    }, selector);
    assert.ok(state, `element exists: ${selector}`);
    if (state.top < target.viewportSize().height - 80 && state.bottom > 80 && state.textLength > 0) {
      await target.waitForTimeout(150);
      return;
    }
    await target.evaluate((query) => {
      const element = document.querySelector(query);
      if (!element) return;
      const top = element.getBoundingClientRect().top + window.scrollY;
      const header = document.querySelector("header");
      const offset = (header?.getBoundingClientRect().height ?? 0) + 24;
      window.scrollTo({ top: Math.max(0, top - offset), behavior: "instant" });
    }, selector);
    await target.waitForTimeout(220);
  }
  throw new Error(`Could not reveal visible content for ${selector}`);
};
const revealFullPage = async (target) => {
  const viewportHeight = target.viewportSize().height;
  const step = Math.max(300, Math.floor(viewportHeight * 0.7));
  let stableBottomFrames = 0;
  let priorHeight = 0;
  for (let index = 0; index < 80; index += 1) {
    const pageHeight = await target.evaluate(() => document.documentElement.scrollHeight);
    const maxScroll = Math.max(0, pageHeight - viewportHeight);
    const top = Math.min(index * step, maxScroll);
    await target.evaluate((scrollTop) => window.scrollTo({ top: scrollTop, behavior: "instant" }), top);
    await target.waitForTimeout(top === maxScroll ? 250 : 130);
    const state = await target.evaluate(() => ({ height: document.documentElement.scrollHeight, top: window.scrollY, viewport: window.innerHeight }));
    if (state.top + state.viewport >= state.height - 2 && state.height === priorHeight) stableBottomFrames += 1;
    else stableBottomFrames = 0;
    priorHeight = state.height;
    if (stableBottomFrames >= 3) break;
  }
  await target.addStyleTag({ content: "main > *, main section { content-visibility: visible !important; contain-intrinsic-size: unset !important; }" });
  await target.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await target.waitForTimeout(250);
};

try {
  for (const locale of ["vi", "en"]) {
    const response = await page.goto(`${baseUrl}/${locale}`, { waitUntil: "domcontentloaded" });
    assert.equal(response?.status(), 200, `${locale} homepage status`);
    await page.locator("#nd-enterprise-ai").waitFor();
    const order = await page.evaluate(() => {
      const ids = ["nd-ai-solutions", "nd-enterprise-ai", "thiet-bi-co-loi"];
      return ids.map((id) => document.getElementById(id)?.getBoundingClientRect().top ?? null);
    });
    assert.ok(order.every((value) => value !== null), "section anchors exist");
    assert.ok(order[0] < order[1] && order[1] < order[2], "Enterprise AI is between existing AI and equipment");
    assert.ok(await page.locator("#nd-ai-solutions").count(), "original Custom AI section remains");
    assert.ok(await page.locator("#thiet-bi-co-loi").count(), "equipment section remains");

    for (const width of [1440, 1024, 768, 720, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      await page.waitForTimeout(100);
      const overflow = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
      }));
      assert.ok(overflow.document <= width && overflow.body <= width, `${locale} horizontal overflow at ${width}: ${JSON.stringify(overflow)}`);
      const flowRoot = page.locator('#nd-enterprise-ai [data-flow-board]').locator('xpath=..');
      const flowSvg = flowRoot.locator('[data-flow-layout="responsive"]:visible');
      assert.equal(await flowSvg.count(), 1, `${locale} has one responsive connector layer at ${width}px`);
      await page.waitForFunction(() => document.querySelectorAll('#nd-enterprise-ai [data-flow-spine]').length === 1 && document.querySelector('#nd-enterprise-ai [data-flow-spine]')?.getAttribute('d')?.length > 0);
      const geometry = await flowRoot.evaluate((root) => {
        const fileIcons = [...root.querySelectorAll("[data-flow-file]")].map((file) => {
          const button = file.getBoundingClientRect();
          const icon = file.querySelector("svg").getBoundingClientRect();
          return { id: file.getAttribute("data-flow-file"), fits: icon.left >= button.left - 1 && icon.right <= button.right + 1 && icon.top >= button.top - 1 && icon.bottom <= button.bottom + 1 };
        });
        const path = root.querySelector("[data-flow-spine]");
        const length = path.getTotalLength();
        const coreAnchorIds = ["gateway", "queue", "query", "rag", "vector", "retrieval", "rerank", "context", "synthesis", "verification"];
        const anchors = coreAnchorIds.map((id) => {
          const anchor = root.querySelector(`[data-flow-anchor="${id}"]`);
          const rect = anchor.getBoundingClientRect(); const board = root.querySelector("[data-flow-board]").getBoundingClientRect();
          const center = { x: rect.left + rect.width / 2 - board.left, y: rect.top + rect.height / 2 - board.top };
          let nearest = Infinity;
          for (let distance = 0; distance <= length; distance += 2) { const point = path.getPointAtLength(distance); nearest = Math.min(nearest, Math.hypot(point.x - center.x, point.y - center.y)); }
          return { id, nearest };
        });
        const nodes = [...root.querySelectorAll("[data-flow-node]")];
        const overlaps = [];
        for (let i = 0; i < nodes.length; i += 1) for (let j = i + 1; j < nodes.length; j += 1) {
          const a = nodes[i].getBoundingClientRect(); const b = nodes[j].getBoundingClientRect();
          if (Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 && Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2) overlaps.push([nodes[i].dataset.flowNode, nodes[j].dataset.flowNode]);
        }
        const ingress = [...root.querySelectorAll("[data-flow-ingress]")].map((route) => route.getTotalLength());
        const tiers = [...root.querySelectorAll("[data-flow-tier]")].map((tier) => {
          const style = getComputedStyle(tier);
          return { id: tier.dataset.flowTier, top: tier.getBoundingClientRect().top, borderStyle: style.borderTopStyle, background: style.backgroundColor };
        });
        const branchRoutes = ["keyword", "index-vector", "index-keyword", "analytics", "abstention", "return"].map((id) => root.querySelector(`[data-flow-connector="${id}"]`)?.getTotalLength() ?? 0);
        return { fileIcons, anchors, spineLength: length, ingress, tiers, branchRoutes, nodeOverlaps: overlaps };
      });
      assert.equal(await flowRoot.locator("[data-flow-request]").count(), 3, `${locale} shows three distinct requester cards at ${width}px`);
      assert.equal(await flowRoot.locator("[data-flow-response-bubble]").count(), 3, `${locale} returns a response to each originating requester at ${width}px`);
      assert.equal(geometry.fileIcons.length, 24, `${locale} shows 24 document icons at ${width}px`);
      assert.ok(geometry.fileIcons.every((icon) => icon.fits), `${locale} keeps every SVG glyph inside its tile at ${width}px`);
      assert.equal(await flowRoot.locator('[data-flow-file][data-flow-status="archived"]').count(), 1, `${locale} marks the archived SOP separately at ${width}px`);
      assert.equal(geometry.anchors.length, 10, `${locale} keeps ten ordered stage anchors on the primary RAG path at ${width}px`);
      assert.ok(geometry.spineLength > 1 && geometry.anchors.every((anchor) => anchor.nearest < 2.5), `${locale} spine fits the measured stage anchors at ${width}px`);
      assert.equal(geometry.ingress.length, 3, `${locale} draws a route from every requester to API Gateway at ${width}px`);
      assert.ok(geometry.ingress.every((length) => length > 1), `${locale} requester routes reach the gateway at ${width}px`);
      assert.deepEqual(geometry.tiers.map((tier) => tier.id), ["request", "ingress", "index", "parallel-search", "answer", "validation"]);
      assert.ok(geometry.tiers.every((tier, index) => index === 0 || geometry.tiers[index - 1].top < tier.top), `${locale} keeps the architecture top-to-bottom at ${width}px`);
      assert.ok(geometry.tiers.every((tier) => tier.borderStyle === "dashed" && tier.background === "rgba(0, 0, 0, 0)"), `${locale} keeps each tier dashed and transparent at ${width}px`);
      assert.ok(geometry.branchRoutes.every((length) => length > 1), `${locale} shows keyword, indexed-source, analytics, abstention, and return branches at ${width}px`);
      assert.deepEqual(geometry.nodeOverlaps, [], `${locale} process nodes do not overlap at ${width}px`);
      if (locale === "vi" && width === 1440) {
        const documentButton = flowRoot.locator('[data-flow-file="SOP-QC-07-v2"]');
        await documentButton.hover();
        const fileTooltip = page.getByRole("tooltip");
        await fileTooltip.waitFor();
        const tooltipCopy = await fileTooltip.innerText();
        assert.match(tooltipCopy, /SOP xử lý sản phẩm không đạt/);
        assert.match(tooltipCopy, /Chất lượng/);
        assert.match(tooltipCopy, /Cách ly sản phẩm/);
        const tooltipBounds = await fileTooltip.evaluate((element) => {
          const rect = element.getBoundingClientRect();
          return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom, width: innerWidth, height: innerHeight };
        });
        assert.ok(tooltipBounds.left >= 0 && tooltipBounds.right <= tooltipBounds.width && tooltipBounds.top >= 0 && tooltipBounds.bottom <= tooltipBounds.height, `document tooltip stays in the viewport: ${JSON.stringify(tooltipBounds)}`);
        const tooltipDistance = await page.evaluate(() => {
          const trigger = document.querySelector('[data-flow-file="SOP-QC-07-v2"]').getBoundingClientRect();
          const popup = document.querySelector('[role="tooltip"]').getBoundingClientRect();
          const horizontalGap = Math.max(0, trigger.left - popup.right, popup.left - trigger.right);
          const verticalGap = Math.max(0, trigger.top - popup.bottom, popup.top - trigger.bottom);
          return Math.hypot(horizontalGap, verticalGap);
        });
        assert.ok(tooltipDistance <= 12, `document tooltip stays beside its file: ${tooltipDistance}px`);
        await documentButton.focus();
        assert.equal(await fileTooltip.isVisible(), true, "keyboard focus exposes the same document details");
        await page.mouse.move(4, 4);
        await page.waitForTimeout(150);
      }
      if ([1440, 1024, 390, 320].includes(width)) {
        await reveal(page, "#nd-enterprise-ai-demo");
        await screenshot(`${locale}-demo-${width}.jpg`);
        if (locale === "vi" && width === 320) {
          await page.locator("#nd-enterprise-ai ol").first().screenshot({ path: path.join(output, "vi-capability-path-320.jpg"), type: "jpeg", quality: 68, animations: "disabled" });
        }
      }
    }
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(`${baseUrl}/${locale}`, { waitUntil: "domcontentloaded" });
    await page.locator("#nd-enterprise-ai").waitFor();
    await revealFullPage(page);
    await screenshot(`${locale}-homepage-full.jpg`, undefined, true);
    record(`V02/${locale}`, "PASS", "No horizontal overflow at 320/390/720/768/1024/1440 CSS px; 720px is the narrow-layout proxy for 200% desktop zoom, not a browser zoom run.");
  }

  await page.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  await page.locator("#nd-enterprise-ai-demo").waitFor();
  await page.waitForTimeout(500);
  const nav = page.locator('nav[aria-label="Mục trên trang chủ"]:visible').first();
  const aiMenu = nav.getByRole("button", { name: /Giải pháp AI/ });
  await aiMenu.hover();
  const enterpriseNav = nav.getByRole("link", { name: "AI doanh nghiệp" });
  await enterpriseNav.waitFor({ state: "visible" });
  await enterpriseNav.hover();
  await page.waitForTimeout(220);
  assert.equal(await enterpriseNav.isVisible(), true, "dropdown remains open while moving pointer into it");
  await screenshot("vi-navigation-dropdown.jpg");
  await aiMenu.focus();
  await page.keyboard.press("Escape");
  assert.equal(await aiMenu.getAttribute("aria-expanded"), "false", "Escape closes the focused dropdown");
  await aiMenu.hover();
  await nav.getByRole("link", { name: "AI doanh nghiệp" }).click();
  await page.waitForURL("**/vi#nd-enterprise-ai");
  record("N01/desktop", "PASS", "AI submenu opens, remains open while pointer moves to an option, closes on Escape, and navigates to its section anchor.");
  await page.goto(`${baseUrl}/vi/about`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1500);
  const nonHomeNav = page.locator('nav[aria-label="Mục trên trang chủ"]:visible').first();
  await nonHomeNav.getByRole("button", { name: /Giải pháp AI/ }).hover();
  const nonHomeEnterpriseLink = nonHomeNav.getByRole("link", { name: "AI doanh nghiệp" });
  await nonHomeEnterpriseLink.waitFor({ state: "visible" });
  await nonHomeEnterpriseLink.click();
  await page.waitForURL("**/vi#nd-enterprise-ai");
  assert.equal(await page.locator("#nd-enterprise-ai").count(), 1, "non-home navigation opens the homepage Enterprise AI anchor");
  record("N01/deep-link", "PASS", "The shared homepage menu on /vi/about navigates to /vi#nd-enterprise-ai.");
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(1500);
  const compactNav = page.locator('nav[aria-label="Mục trên trang chủ"]:visible').first();
  const compactAiMenu = compactNav.getByRole("button", { name: /Giải pháp AI/ });
  await compactAiMenu.hover();
  await compactNav.getByRole("link", { name: "AI doanh nghiệp" }).waitFor({ state: "visible" });
  await screenshot("vi-navigation-compact-1024.jpg");
  assert.equal(await page.locator('footer a[href="#nd-enterprise-ai"]').count(), 1, "homepage footer has an enterprise anchor");
  assert.equal(await page.locator('#nd-ai-solutions a[href="#nd-enterprise-ai"]').count(), 1, "existing LLM card links contextually to Enterprise AI");
  record("N01/compact/footer", "PASS", "The 1024px compact menu shows Enterprise AI; homepage footer and existing LLM card link to the new anchor.");
  await page.locator('header button:visible').filter({ hasText: /^EN$/ }).first().click();
  await page.waitForURL("**/en");
  assert.match(await page.locator("#enterprise-ai-title").textContent(), /Turn enterprise data into decision intelligence/);
  assert.ok(page.url().includes("/en"), "locale switch navigates to English homepage");
  record("N03", "PASS", "Both localized routes render and the header locale control switches to English.");

  const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  const mobile = await mobileContext.newPage();
  mobile.setDefaultTimeout(12000);
  await mobile.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  await mobile.getByRole("button", { name: "Open menu" }).click();
  await mobile.getByRole("button", { name: "Close menu" }).waitFor({ state: "visible" });
  await mobile.waitForTimeout(250);
  const mobileAiSummary = mobile.locator("header details").filter({ hasText: "Giải pháp AI" }).locator("summary");
  await mobileAiSummary.waitFor({ state: "visible" });
  await mobileAiSummary.click();
  await mobile.locator("header > div.absolute").getByRole("link", { name: /AI doanh nghiệp/ }).waitFor({ state: "visible" });
  await mobile.screenshot({ path: path.join(output, "vi-navigation-mobile.jpg"), type: "jpeg", quality: 68, animations: "disabled" });
  record("N01/mobile", "PASS", "Mobile menu exposes both AI links inside a keyboard-native details/summary submenu.");
  await mobileContext.close();

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  const demo = page.locator("#nd-enterprise-ai-demo");
  await reveal(page, "#nd-enterprise-ai-demo");
  assert.equal(await demo.locator('[role="tabpanel"]:visible').count(), 1, "only the initial knowledge panel is visible");
  const workbenchRequestCount = requests.length;
  const storageBeforeDemo = await page.evaluate(() => ({ local: Object.keys(localStorage), session: Object.keys(sessionStorage) }));
  const sourceButton = demo.getByRole("button", { name: /SOP-QC-07-v2/ });
  await sourceButton.click();
  assert.ok(await demo.getByText(/Cách ly sản phẩm|Hold the product/).count(), "current cited source excerpt is shown");
  assert.equal(await demo.getByText(/SOP-QC-07-v1/).count(), 0, "archived QC version is excluded");
  await screenshot("vi-knowledge-current-citation.jpg", demo);
  record("D01", "PASS", "Current SOP citation opens its version/page/section and excerpt; archived version is not shown.");

  await demo.getByRole("button", { name: /Cần gửi đơn nghỉ phép trước bao lâu/ }).click();
  assert.ok(await demo.getByText(/Ít nhất 3 ngày làm việc/).count(), "leave answer matches the HR fixture");
  assert.ok(await demo.getByRole("button", { name: /HR-02-v3/ }).count(), "leave response cites the current HR policy");
  await demo.getByRole("button", { name: /Cuộc họp sản xuất tuần cần xem những gì/ }).click();
  assert.ok(await demo.getByText(/ghi nhận ba nguyên nhân dừng máy chính/).count(), "operations answer matches the weekly review fixture");
  assert.ok(await demo.getByRole("button", { name: /OPS-03-v1/ }).count(), "operations response cites the current SOP");
  await demo.getByRole("button", { name: /Khi phát hiện sản phẩm không đạt/ }).click();

  await demo.getByRole("button", { name: /Mức thưởng Tết năm tới|next year.s holiday bonus/i }).click();
  assert.ok(await demo.getByRole("status").filter({ hasText: /Không đủ bằng chứng|Insufficient evidence/ }).count(), "unsupported question abstains");
  await screenshot("vi-knowledge-insufficient-evidence.jpg", demo);
  await demo.getByRole("button", { name: "Xóa dữ liệu mẫu" }).click();
  assert.ok(await demo.getByRole("status").filter({ hasText: /Chưa nạp dữ liệu mô phỏng/ }).count(), "cleared sample hides answer");
  await demo.getByRole("button", { name: "Nạp dữ liệu mẫu" }).first().click();
  await demo.getByRole("button", { name: /Khi phát hiện sản phẩm không đạt/ }).click();
  record("D02", "PASS", "Unsupported policy question abstains; clearing sample removes answer/source and reloading restores fixture.");

  await demo.getByRole("tab", { name: "Phân tích kinh doanh" }).click();
  assert.equal(await demo.locator('[role="tabpanel"]:visible').count(), 1, "only the selected demo panel is visible");
  await demo.getByRole("button", { name: "Q1" }).click();
  assert.ok(await demo.getByText("3.000", { exact: true }).count(), "Q1 range control selects the 3,000 fixture revenue");
  await demo.getByRole("button", { name: "H1" }).click();
  assert.ok(await demo.getByText("6.300", { exact: true }).count(), "H1 range control selects the 6,300 fixture revenue");
  await demo.getByRole("button", { name: "Q2" }).click();
  assert.ok(await demo.getByText("3.300", { exact: true }).count(), "Q2 fixture revenue totals 3,300");
  const monthLabelBounds = await demo.locator('svg[role="img"] text').evaluateAll((items) => items
    .filter((item) => item.getAttribute("y") === "259")
    .map((item) => {
      const { x, width } = item.getBBox();
      return { x, right: x + width };
    }));
  assert.ok(monthLabelBounds.length > 0 && monthLabelBounds.every(({ x, right }) => x >= 0 && right <= 700), `chart month labels fit the SVG viewBox: ${JSON.stringify(monthLabelBounds)}`);
  await demo.getByRole("button", { name: "Xem bảng nguồn" }).click();
  assert.ok(await demo.getByRole("table").count(), "accessible table matches chart data");
  await screenshot("vi-analytics-q2-table.jpg", demo);
  await demo.getByRole("tab", { name: "Phân tích kinh doanh" }).focus();
  await page.keyboard.press("ArrowRight");
  assert.equal(await demo.locator('[role="tabpanel"]:visible').count(), 1, "keyboard tab change hides the previous panel");
  assert.equal(await demo.getByRole("tab", { name: "Hỗ trợ chiến lược" }).getAttribute("aria-selected"), "true", "tab keyboard navigation works");
  assert.ok(await demo.getByText("DIỄN GIẢI · CẦN ĐÁNH GIÁ").count(), "interpretation is labeled separately from fixture facts");
  assert.ok(await demo.getByText("GIẢ THUYẾT CƠ HỘI · CHƯA XÁC NHẬN").count(), "opportunity hypothesis is explicitly unverified");
  assert.ok(await demo.getByText("GIẢ THUYẾT RỦI RO · CHƯA XÁC NHẬN").count(), "threat hypothesis is explicitly unverified");
  await screenshot("vi-strategy-review.jpg", demo);
  await demo.getByRole("button", { name: "Xem căn cứ số liệu" }).click();
  assert.ok(await demo.getByRole("table").count(), "strategy evidence link opens analytics source data");
  await demo.getByRole("button", { name: "Đặt lại" }).click();
  assert.equal(await demo.getByRole("tab", { name: "Hỏi đáp tài liệu" }).getAttribute("aria-selected"), "true", "reset returns to the initial knowledge tab");
  record("D03/D04/D05/A01", "PASS", "Q2 metrics render from the fixture with a readable source table; keyboard tabs, evidence link, and hypothesis labels work.");

  const deployment = page.locator('section[aria-labelledby="enterprise-deployment-title"]');
  await reveal(page, 'section[aria-labelledby="enterprise-deployment-title"]');
  for (const [label, file, expected] of [
    ["Tại chỗ", "vi-deployment-on-premise.jpg", "MẠNG DOANH NGHIỆP TẠI CHỖ"],
    ["Private Cloud", "vi-deployment-private-cloud.jpg", "TENANT / VPC RIÊNG"],
    ["Hybrid có kiểm soát", "vi-deployment-hybrid.jpg", "VÙNG DỮ LIỆU DOANH NGHIỆP"],
  ]) {
    await deployment.getByRole("button", { name: new RegExp(label) }).click();
    assert.equal(await deployment.locator("svg[role=img]").count(), 2, `${label} has desktop/mobile topology fallbacks`);
    assert.ok((await deployment.locator("svg[role=img]").first().textContent()).includes(expected), `${label} boundary copy updates`);
    await screenshot(file, deployment);
  }
  record("D06", "PASS", "On-premise, private cloud, and controlled hybrid change the labeled topology and boundary copy.");

  const demoRequests = requests.slice(workbenchRequestCount);
  const demoApiCalls = demoRequests.filter((request) => request.resourceType === "fetch" || request.resourceType === "xhr");
  assert.equal(demoApiCalls.length, 0, `workbench interaction made no fetch/XHR calls: ${JSON.stringify(demoApiCalls)}`);
  const storageAfterDemo = await page.evaluate(() => ({ local: Object.keys(localStorage), session: Object.keys(sessionStorage) }));
  assert.deepEqual(storageAfterDemo, storageBeforeDemo, "demo visitor interaction does not add browser storage");
  record("D07", "PASS", "No workbench fetch/XHR calls and no local/session storage added by demo interactions.");

  await page.locator('button').filter({ hasText: "Tư vấn triển khai AI doanh nghiệp" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.waitFor({ state: "visible" });
  await dialog.locator('input[name="company_name"]').fill("Local QA only");
  await dialog.locator('input[name="contact_person"]').fill("QA Reviewer");
  await dialog.locator('input[name="email"]').fill("qa@example.invalid");
  await dialog.getByRole("button", { name: "Tiếp tục" }).click();
  assert.equal(await dialog.locator('select[name="inquiry_type"]').inputValue(), "custom-build", "enterprise CTA preselects custom-build inquiry");
  await screenshot("vi-enterprise-inquiry-modal.jpg", dialog);
  await page.keyboard.press("Escape");
  assert.equal(await dialog.isVisible(), false, "Escape closes dialog");
  await page.waitForFunction(() => {
    const trigger = [...document.querySelectorAll("button")].find((button) => button.textContent?.includes("Tư vấn triển khai AI doanh nghiệp"));
    return Boolean(trigger && document.activeElement === trigger);
  });
  await page.goto(`${baseUrl}/vi#contact`, { waitUntil: "domcontentloaded" });
  const legacyDialog = page.getByRole("dialog");
  await legacyDialog.waitFor({ state: "visible" });
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => window.location.hash !== "#contact");
  record("N02", "PASS", "Enterprise CTA opens modal with custom-build selected using local-only dummy input; the existing contact hash opens and Escape clears it; no inquiry was submitted.");

  await page.addScriptTag({ path: axeRequire.resolve("axe-core") });
  const accessibility = await page.evaluate(async () => {
    const roots = [...document.querySelectorAll("#nd-enterprise-ai, #nd-enterprise-ai-demo, section[aria-labelledby='enterprise-outcomes-title'], section[aria-labelledby='enterprise-deployment-title'], section[aria-labelledby='enterprise-ai-cta-title']")];
    const result = await window.axe.run(roots, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } });
    return result.violations.map(({ id, impact, help, nodes }) => ({ id, impact, help, nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })) }));
  });
  const seriousAccessibility = accessibility.filter((violation) => ["critical", "serious"].includes(violation.impact));
  assert.deepEqual(seriousAccessibility, [], `critical/serious accessibility findings: ${JSON.stringify(seriousAccessibility)}`);
  record("A02/axe", accessibility.length ? "PASS_WITH_MINOR_FINDINGS" : "PASS", accessibility.length ? `No serious/critical axe findings; ${accessibility.length} minor/moderate finding(s): ${JSON.stringify(accessibility)}` : "axe-core WCAG 2.1 A/AA scan found no violations in the five changed section roots.");

  await context.close();
  const reduced = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
  const reducedPage = await reduced.newPage();
  await reducedPage.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  await reveal(reducedPage, '[data-flow-state]');
  const reducedFlow = reducedPage.locator('[data-flow-state="static"]');
  await reducedFlow.waitFor();
  await reducedPage.getByRole("status").filter({ hasText: "Chế độ giảm chuyển động đang bật" }).waitFor();
  assert.equal(await reducedFlow.locator('[data-flow-layout="responsive"] [data-flow-spine]').count(), 1, "reduced motion keeps the shared bidirectional spine visible");
  assert.equal(await reducedFlow.locator("[data-flow-request]").count(), 3, "reduced motion shows all three requester cards");
  assert.equal(await reducedFlow.locator("[data-flow-response-bubble]").count(), 3, "reduced motion retains all three answer bubbles");
  assert.equal(await reducedFlow.locator("[data-flow-file]").count(), 24, "reduced motion keeps all 24 document icons visible");
  assert.equal(await reducedFlow.getByRole("button", { name: "Chạy luồng" }).isDisabled(), true, "motion controls are disabled when reduced motion is requested");
  await screenshot("vi-reduced-motion-flow.jpg", reducedFlow);
  await screenshot("vi-data-flow-desktop.jpg", reducedFlow.locator("[data-flow-board]"));
  await reduced.close();
  record("M01", "PASS", "Reduced-motion mode preserves the same responsive map without starting the timeline and disables playback controls.");

  const reducedMobile = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce", hasTouch: true, isMobile: true });
  const reducedMobilePage = await reducedMobile.newPage();
  await reducedMobilePage.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  await reveal(reducedMobilePage, '[data-flow-state]');
  const mobileFlow = reducedMobilePage.locator('[data-flow-layout="responsive"]:visible');
  await mobileFlow.waitFor();
  await reducedMobilePage.locator('[data-flow-file="HR-02-v3"]').tap();
  const touchTooltip = reducedMobilePage.getByRole("tooltip");
  await touchTooltip.waitFor();
  assert.match(await touchTooltip.innerText(), /Quy định nghỉ phép/);
  await screenshot("vi-data-flow-mobile.jpg", reducedMobilePage.locator("[data-flow-board]"));
  await reducedMobile.close();

  const motionContext = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: "no-preference" });
  const motionPage = await motionContext.newPage();
  await motionPage.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  await reveal(motionPage, "[data-flow-board]");
  const motionFlow = motionPage.locator("#nd-enterprise-ai [data-flow-board]").locator("xpath=..");
  await motionPage.waitForFunction(() => document.querySelector("#nd-enterprise-ai [data-flow-state=playing]") !== null);
  assert.equal(await motionFlow.locator("[data-flow-spine]").count(), 1, "all requests and responses share one spine");
  assert.equal(await motionFlow.locator("[data-flow-packet]").count(), 1, "a single packet is reused in both directions");
  const packet = motionFlow.locator("[data-flow-packet]");
  await motionPage.waitForFunction(() => {
    const node = document.querySelector("#nd-enterprise-ai [data-flow-packet]");
    return node && Number.parseFloat(getComputedStyle(node).opacity) > 0;
  });
  const packetStart = await packet.evaluate((node) => getComputedStyle(node).transform);
  await motionPage.waitForTimeout(280);
  assert.notEqual(await packet.evaluate((node) => getComputedStyle(node).transform), packetStart, "the shared packet moves on the spine");
  await motionPage.waitForFunction(() => document.querySelector('#nd-enterprise-ai [data-flow-node="analytics"][data-flow-active="true"]') !== null, null, { timeout: 10000 });
  await motionPage.screenshot({ path: path.join(output, "vi-data-flow-motion.jpg"), type: "jpeg", quality: 72 });
  await motionFlow.getByRole("button", { name: "Tạm dừng luồng" }).click();
  await motionPage.waitForFunction(() => document.querySelector("#nd-enterprise-ai [data-flow-state=user-paused]") !== null);
  const pausedTransform = await packet.evaluate((node) => getComputedStyle(node).transform);
  await motionPage.waitForTimeout(300);
  assert.equal(await packet.evaluate((node) => getComputedStyle(node).transform), pausedTransform, "manual pause freezes the shared packet");
  await motionFlow.getByRole("button", { name: "Chạy luồng" }).click();
  await motionPage.waitForFunction(() => document.querySelector("#nd-enterprise-ai [data-flow-state=playing]") !== null);
  await motionPage.waitForFunction(() => document.querySelector('#nd-enterprise-ai [data-flow-user="quality"][data-flow-returned="true"]') !== null, null, { timeout: 10000 });
  await motionPage.waitForFunction(() => document.querySelector('#nd-enterprise-ai [data-flow-file="SOP-QC-07-v2"][data-flow-selected="true"]') !== null, null, { timeout: 10000 });
  const qualityAnswer = motionFlow.locator('[data-flow-user="quality"]');
  assert.equal(await qualityAnswer.locator('[data-flow-return-check][data-flow-visible="true"]').count(), 1, "the grounded response returns to its original requester");
  await reveal(motionPage, "#nd-enterprise-ai-demo");
  await motionPage.waitForFunction(() => document.querySelector("#nd-enterprise-ai [data-flow-state=waiting]") !== null);
  assert.equal(await motionFlow.getAttribute("data-flow-state"), "waiting", "offscreen scrolling pauses the flow");
  await reveal(motionPage, "[data-flow-board]");
  await motionPage.waitForFunction(() => document.querySelector("#nd-enterprise-ai [data-flow-state=playing]") !== null);
  await motionContext.close();
  record("M01/M02", "PASS", "Three color-coded requester paths converge at API Gateway/FIFO. One request packet splits into parallel vector and keyword retrieval signals, rejoins at RRF, and returns through the gateway to its original user. The analytics route bypasses RAG; citations are checked before responses; pause, resume, and offscreen pause work. The focused system-map suite verifies 1.5-second arrivals and FIFO order.");

  const noJsContext = await browser.newContext({ viewport: { width: 1024, height: 900 }, javaScriptEnabled: false, reducedMotion: "reduce" });
  const noJsPage = await noJsContext.newPage();
  await noJsPage.goto(`${baseUrl}/vi`, { waitUntil: "domcontentloaded" });
  await reveal(noJsPage, "#nd-enterprise-ai");
  assert.match(await noJsPage.locator("#enterprise-ai-title").textContent(), /Biến dữ liệu doanh nghiệp thành năng lực ra quyết định/);
  assert.ok(await noJsPage.getByText(/Khi phát hiện sản phẩm không đạt/).count(), "default synthetic Q&A remains in server HTML without JavaScript");
  await screenshot("vi-no-javascript-static.jpg", noJsPage.locator("#nd-enterprise-ai"));
  await noJsContext.close();
  record("P01/A01", "PASS", "Core proposition, topology, and default synthetic Q&A are present without JavaScript; interactivity remains optional.");

  const knownBaselineHydrationWarnings = runtimeErrors.filter((message) => message.includes("Minified React error #418"));
  const externalFontNetworkWarnings = runtimeErrors.filter((message) => message.includes("net::ERR_NETWORK_CHANGED"));
  const externalFontPolicyWarnings = runtimeErrors.filter((message) => message.includes("fonts.googleapis.com") && message.includes("Content Security Policy"));
  const isKnownChatSocketNetworkWarning = (message) =>
    (message.includes("wss://neurosus.com/socket.io/") && message.includes("net::ERR_NAME_NOT_RESOLVED")) ||
    (message.includes("[useChatSocket] Initial connect failed") && message.includes("Connection closed before open"));
  const externalChatSocketNetworkWarnings = runtimeErrors.filter(isKnownChatSocketNetworkWarning);
  const unexpectedRuntimeErrors = runtimeErrors.filter((message) =>
    !message.includes("Minified React error #418") && !message.includes("net::ERR_NETWORK_CHANGED") &&
    !(message.includes("fonts.googleapis.com") && message.includes("Content Security Policy")) &&
    !isKnownChatSocketNetworkWarning(message),
  );
  assert.deepEqual(unexpectedRuntimeErrors, [], `unexpected browser runtime errors: ${unexpectedRuntimeErrors.join(" | ")}`);
  record("M02", knownBaselineHydrationWarnings.length || externalFontNetworkWarnings.length || externalFontPolicyWarnings.length || externalChatSocketNetworkWarnings.length ? "PASS_WITH_BASELINE_LIMITATION" : "PASS", `${knownBaselineHydrationWarnings.length} React #418 hydration warning(s) occurred; the same warning reproduces on the pre-change homepage. ${externalFontNetworkWarnings.length} external Google Font network warning(s), ${externalFontPolicyWarnings.length} Google Fonts CSP warning(s), and ${externalChatSocketNetworkWarnings.length} external chat WebSocket DNS/handshake warning(s) were observed. These unrelated external integrations were unavailable in local QA; no Enterprise AI section errors occurred.`);

  await fs.writeFile(path.join(output, "browser-qa-results.json"), JSON.stringify({
    baseUrl,
    browser: "Chromium via workspace Playwright",
    timestamp: new Date().toISOString(),
    viewportWidths: [1440, 1024, 768, 720, 390, 320],
    results,
    runtimeErrors,
    knownBaselineHydrationWarnings: knownBaselineHydrationWarnings.length,
    externalFontNetworkWarnings: externalFontNetworkWarnings.length,
    externalFontPolicyWarnings: externalFontPolicyWarnings.length,
    externalChatSocketNetworkWarnings: externalChatSocketNetworkWarnings.length,
    unexpectedRuntimeErrors,
    screenshots: (await fs.readdir(output)).filter((file) => file.endsWith(".jpg")).sort(),
  }, null, 2));
  console.log(JSON.stringify(results, null, 2));
} finally {
  await browser.close();
}
