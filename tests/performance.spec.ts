import { test, expect } from "@playwright/test";

test("record local homepage paint and layout stability", async ({ page }, info) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => {
    const metrics = { lcp: 0, cls: 0 };
    Object.assign(window, { kwMetrics: metrics });
    new PerformanceObserver(list => {
      for (const event of list.getEntries()) metrics.lcp = event.startTime;
    }).observe({ type: "largest-contentful-paint", buffered: true });

    let sessionStart = 0;
    let sessionLast = 0;
    let current = 0;
    new PerformanceObserver(list => {
      for (const entry of list.getEntries()) {
        const shift = entry as PerformanceEntry & { hadRecentInput: boolean; value: number };
        if (shift.hadRecentInput) continue;
        if (!sessionStart || shift.startTime - sessionLast >= 1000 || shift.startTime - sessionStart >= 5000) {
          current = 0;
          sessionStart = shift.startTime;
        }
        current += shift.value;
        sessionLast = shift.startTime;
        metrics.cls = Math.max(metrics.cls, current);
      }
    }).observe({ type: "layout-shift", buffered: true });
  });
  await page.goto("/");
  const getMetrics = () => page.evaluate(() => (window as unknown as { kwMetrics: { lcp: number; cls: number } }).kwMetrics);
  await expect.poll(async () => (await getMetrics()).lcp).toBeGreaterThan(0);
  await page.evaluate(() => document.fonts.ready.then(() => true));
  const metrics = await getMetrics();
  console.log(`Local Chrome homepage at 390 px: LCP ${Math.round(metrics.lcp)} ms, CLS ${metrics.cls.toFixed(3)}`);
  await info.attach("homepage-performance", { body: JSON.stringify(metrics), contentType: "application/json" });
  expect(metrics.cls).toBeLessThanOrEqual(0.1);
});
