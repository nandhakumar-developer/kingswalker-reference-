import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { DatabaseSync } from "node:sqlite";

const routes = ["/", "/services", "/about", "/contact"];
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920];

for (const route of routes) {
  test(`responsive rendering and accessibility at ${route}`, async ({ page }, info) => {
    const errors: string[] = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
    await page.goto(route);
    await page.reload();
    await expect(page.locator("main h1")).toHaveCount(1);
    if (route === "/contact") await expect(page.getByRole("button", { name: "Submit Business Enquiry" })).toBeVisible();
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      await expect(async () => {
        const layout = await page.evaluate(() => ({ scroll: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth,
        outside: [...document.querySelectorAll("body *")].filter(e => e.getBoundingClientRect().right > document.documentElement.clientWidth + 1).slice(0, 8).map(e => [e.tagName, e.className.toString()]) }));
        expect(layout.scroll, `width ${width} — ${JSON.stringify(layout.outside)}`).toBeLessThanOrEqual(layout.viewport);
      }).toPass({ timeout: 3000 });
      if (width === 390 || width === 1440) {
        await page.evaluate(async () => {
          const images = Array.from(document.images);
          images.forEach(img => { img.loading = "eager"; });
          await document.fonts.ready;
          for (const img of images) {
            img.scrollIntoView({ behavior: "instant", block: "center" });
            await img.decode().catch(() => undefined);
          }
          window.scrollTo({ top: 0, behavior: "instant" });
        });
        await expect.poll(() => page.evaluate(() => Array.from(document.images).filter(img => !img.complete || img.naturalWidth === 0).map(img => img.currentSrc || img.src))).toEqual([]);
        await page.screenshot({ path: info.outputPath(`${width}.png`), fullPage: true });
        const report = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        expect(report.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(n => n.target) }))).toEqual([]);
      }
    }
    expect(errors).toEqual([]);
  });
}

test("hero video, service selector, navigation, section index and FAQ", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const video = page.locator(".hero video");
  await expect(video).toHaveJSProperty("paused", true);
  await expect(page.locator(".hero-media button")).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(video).toHaveJSProperty("paused", false);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(video).toHaveJSProperty("paused", true);
  const switcher = page.locator(".service-switcher");
  await switcher.getByRole("button", { name: /Fresh & Frozen/ }).focus();
  await expect(page.locator("#division-preview h3")).toContainText("Fresh & Frozen Food");
  const menu = page.getByRole("button", { name: "Business divisions" });
  await menu.click();
  await expect(page.locator("#mega-menu")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await menu.click();
  await page.locator("#mega-menu").getByRole("link", { name: /Liquor Import/ }).click();
  await expect(page).toHaveURL(/services#liquor$/);
  await expect(page.getByRole("navigation", { name: "Service sections" }).getByRole("link", { name: /International Trade/ })).toHaveAttribute("aria-current", "location");
  await page.getByText("Can I enquire about several divisions at once?").click();
  await expect(page.getByText(/Select Multiple Services/)).toBeVisible();
  await page.getByRole("link", { name: "Business Trade Enquiry" }).click();
  await expect(page.locator("#service")).toHaveValue("liquor");
  await page.setViewportSize({ width: 390, height: 844 });
  const mobile = page.getByRole("button", { name: "Open navigation" });
  await mobile.click();
  const dialog = page.getByRole("dialog", { name: "Mobile navigation" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(mobile).toBeFocused();
  await mobile.click();
  await dialog.getByText("Business divisions").click();
  await dialog.getByRole("link", { name: "Water Supply" }).click();
  await expect(page).toHaveURL(/services#water$/);
  await expect(dialog).toBeHidden();
});

const sample = { name: "Website QA", company: "Example Test Company", email: "qa@example.com", phone: "+12025550123", country: "United States", service: "water", type: "Product Supply", requirements: "This synthetic enquiry verifies durable submission storage.", consent: true };

test("browser validation, failed delivery state, and successful private storage", async ({ page }) => {
  await page.goto("/contact?service=water");
  const submit = page.getByRole("button", { name: "Submit Business Enquiry" });
  await submit.click();
  await expect(page.locator("#error-name")).toBeVisible();
  await expect(page.locator("#name")).toBeFocused();
  for (const key of ["name", "company", "email", "phone", "country", "requirements"] as const) {
    await page.locator(`#${key}`).fill(sample[key]);
  }
  await expect(page.locator("#service")).toHaveValue("water");
  await page.locator("#type").selectOption(sample.type);
  await page.locator("#consent").check();
  await page.route("**/api/enquiries", async route => {
    await route.fulfill({ status: 503, json: { message: "We could not save your enquiry. Please try again." } });
  }, { times: 1 });
  await submit.click();
  await expect(page.getByText("We could not save your enquiry. Please try again.")).toBeVisible();
  const response = page.waitForResponse(r => r.url().endsWith("/api/enquiries"));
  await submit.click();
  const saved = await response;
  expect(saved.status(), await saved.text()).toBe(201);
  const { id } = await saved.json();
  await expect(page.getByRole("heading", { name: "Enquiry received." })).toBeVisible();
  await expect(page.getByText(`Reference ${id}`)).toBeVisible();
  const db = new DatabaseSync(process.env.KW_TEST_DB!, { readOnly: true });
  const row = db.prepare("SELECT payload FROM enquiries WHERE id = ?").get(id);
  expect(JSON.parse(String(row?.payload))).toEqual(sample);
  db.close();
});

test("API rejects invalid data and spam, deduplicates and limits requests", async ({ request }) => {
  const invalid = await request.post("/api/enquiries", { data: {} });
  expect(invalid.status()).toBe(422);
  expect((await invalid.json()).errors.consent).toBeTruthy();
  expect((await request.post("/api/enquiries", { data: { ...sample, website: "spam" } })).status()).toBe(400);
  expect((await request.post("/api/enquiries", { data: sample, headers: { Origin: "https://example.com" } })).status()).toBe(403);
  const payload = { ...sample, requirements: "This second synthetic enquiry verifies atomic deduplication." };
  const results = await Promise.all([request.post("/api/enquiries", { data: payload }), request.post("/api/enquiries", { data: payload })]);
  expect(results.map(r => r.status()).sort()).toEqual([200, 201]);
  expect((await results[0].json()).id).toBe((await results[1].json()).id);
  let status = 0;
  for (let i = 0; i < 13 && status !== 429; i++) {
    status = (await request.post("/api/enquiries", { data: sample })).status();
  }
  expect(status).toBe(429);
});
