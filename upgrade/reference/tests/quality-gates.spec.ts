import { expect, test } from "@playwright/test";

const ROUTES = ["/", "/projects", "/projects/lifelink-blood-network", "/coding", "/github", "/about",
  "/journey", "/systems", "/learning", "/contact", "/quick-review"];

for (const width of [320, 390, 768, 1440]) {
  for (const route of ROUTES) {
    test(`${route} @ ${width}: no overflow, no text under 12px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route);
      const result = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        small: [...document.querySelectorAll("body *")].filter((el) =>
          [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim()) &&
          el.getClientRects().length > 0 && parseFloat(getComputedStyle(el).fontSize) < 12)
          .map((el) => el.textContent!.trim().slice(0, 30)),
      }));
      expect(result.overflow).toBeLessThanOrEqual(0);
      expect(result.small).toEqual([]);
    });
  }
}

test("every page heading shares one left edge at 1440px", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const edges: Record<string, number> = {};
  for (const route of ROUTES.filter((r) => r !== "/quick-review")) {
    await page.goto(route);
    edges[route] = Math.round((await page.locator("h1").first().boundingBox())!.x);
  }
  const values = Object.values(edges);
  expect(Math.max(...values) - Math.min(...values), JSON.stringify(edges)).toBeLessThanOrEqual(2);
});

test("hero visibly moves, and Pause freezes it", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page.waitForTimeout(2500);
  const clip = { x: 760, y: 80, width: 660, height: 360 }; // tree crown; adjust if layout changes
  const a = await page.screenshot({ clip });
  await page.waitForTimeout(600);
  expect((await page.screenshot({ clip })).equals(a), "hero is static").toBe(false);
  await page.getByRole("button", { name: /pause/i }).click();
  await page.waitForTimeout(500);
  const b = await page.screenshot({ clip });
  await page.waitForTimeout(600);
  expect((await page.screenshot({ clip })).equals(b), "pause did not freeze the hero").toBe(true);
});

test("reduced motion downloads no canopy layer", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (r) => requests.push(r.url()));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForTimeout(1500);
  expect(requests.filter((u) => u.includes("canopy"))).toEqual([]);
});
