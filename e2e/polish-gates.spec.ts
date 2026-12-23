import { expect, test } from "@playwright/test";

const ROUTES = ["/", "/projects", "/projects/lifelink-blood-network", "/coding", "/github", "/about", "/journey", "/contact", "/quick-review"];

for (const route of ROUTES) {
  test(`${route}: no broken characters, one nav item active`, async ({ page }) => {
    await page.goto(route);
    const text = await page.locator("body").innerText();
    expect(text).not.toMatch(/Â|â€|Ã.|\uFFFD/);
    expect(await page.locator('header nav a[aria-current="page"]').count()).toBeLessThanOrEqual(1);
  });
}

// Mark the inner wrapper of each section with data-align.
for (const width of [1440, 1910]) {
  test(`all section wrappers share one left edge at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const edges: number[] = [];
    for (const route of ROUTES.filter((r) => r !== "/quick-review")) {
      await page.goto(route);
      expect(await page.locator("main [data-align]").count(), `${route} has no data-align`).toBeGreaterThan(0);
      edges.push(...await page.locator("main [data-align]").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().left))));
    }
    expect(Math.max(...edges) - Math.min(...edges), edges.join()).toBeLessThanOrEqual(2);
  });
}

// Put data-metric="codechef-rating" etc. on every place a number is shown.
test("the same metric shows the same value on every page", async ({ page }) => {
  const seen = new Map<string, Set<string>>();
  for (const route of ["/", "/coding", "/quick-review"]) {
    await page.goto(route);
    for (const [key, value] of await page.locator("[data-metric]").evaluateAll((els) => els.map((e) => [e.getAttribute("data-metric")!, e.textContent!.trim()]))) {
      if (!seen.has(key)) seen.set(key, new Set());
      seen.get(key)!.add(value);
    }
  }
  expect(seen.size, "add data-metric attributes").toBeGreaterThan(0);
  for (const [key, values] of seen) expect([...values], key).toHaveLength(1);
});

test("rating chart stays visible with reduced motion and supports keyboard points", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/coding");
  const chart = page.locator('figure:has(svg[aria-label="CodeChef rating by contest"])');
  const first = chart.locator("svg circle").first();
  await first.focus();
  await page.keyboard.press("Space");
  await expect(chart.locator("p").first()).toContainText("623");
  await expect(page.locator('header nav a[aria-current="page"]')).toHaveCount(1);
});
