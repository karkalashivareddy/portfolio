import { expect, test } from "@playwright/test";
import { useCodolioState } from "./fixtures";

test.beforeEach(async () => {
  await useCodolioState({ ageMs: 5 * 60 * 1000 });
});

test("home renders the live Architect and follows native scroll through eight chapters", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const root = page.locator(".invisible-engineer");
  const art = page.locator(".ie-hero-image");
  await expect(root).toHaveAttribute("data-art-tier", "realtime-three");
  await expect.poll(() => art.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
  const canvas = page.locator("canvas[data-world-renderer='three-webgl']");
  await expect(canvas).toHaveAttribute("data-ready", "true", { timeout: 60_000 });
  // The loaded image is a fallback. Once the realtime scene is ready it must
  // be removed so two complete silhouettes never show through one another.
  await expect(art).toBeHidden();
  await expect(page.getByRole("heading", { level: 1, name: /Shiva\s+Reddy/i })).toBeVisible();
  await expect(page.locator("#awakening .ie-overline")).toContainText("KARKALA SHIVA REDDY");
  await expect(page.locator("#awakening .ie-hero-role")).toContainText("KL University");
  await expect(page.getByRole("link", { name: /quick review/i }).first()).toBeVisible();
  const opening = await root.evaluate((element) => getComputedStyle(element).getPropertyValue("--ie-journey-progress"));

  for (const chapter of ["origin", "logic", "invisible-world", "forge", "exhibition", "evolution", "beyond", "awakening"]) {
    await page.evaluate((id) => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }), chapter);
    await expect(root).toHaveAttribute("data-active-chapter", chapter);
  }
  await page.locator("#forge").scrollIntoViewIfNeeded();
  const finish = await root.evaluate((element) => getComputedStyle(element).getPropertyValue("--ie-journey-progress"));
  expect(finish).not.toBe(opening);
  expect(errors).toEqual([]);
});

test("the BFS exhibit advances, reports its traversal, and resets", async ({ page }) => {
  await page.goto("/");
  await page.locator("#logic").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Visit next node" }).click();
  await expect(page.getByRole("img", { name: /Graph traversal order: A$/ })).toBeVisible();
  await page.getByRole("button", { name: "Visit next node" }).click();
  await expect(page.getByRole("img", { name: /Graph traversal order: A, then B$/ })).toBeVisible();
  await page.getByRole("button", { name: "Reset graph traversal" }).click();
  await expect(page.getByRole("img", { name: "Graph traversal order: not started" })).toBeVisible();
});

test("BFS edges and node centers share one responsive coordinate plane", async ({ page }) => {
  const expected = [[210, 22], [105, 76], [315, 76], [55, 130], [205, 130], [260, 130]];
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");
    const geometry = await page.locator(".ie-graph").evaluate((graph) => {
      const box = graph.getBoundingClientRect();
      const svg = graph.querySelector("svg");
      return {
        preserve: svg?.getAttribute("preserveAspectRatio"),
        nodes: Array.from(graph.querySelectorAll(":scope > span")).map((node) => {
          const rect = node.getBoundingClientRect();
          return [(rect.left + rect.width / 2 - box.left) / box.width, (rect.top + rect.height / 2 - box.top) / box.height];
        }),
      };
    });
    expect(geometry.preserve, `aspect policy at ${width}px`).toBe("none");
    expected.forEach(([x, y], index) => {
      expect(geometry.nodes[index]?.[0], `node ${index} x at ${width}px`).toBeCloseTo(x / 420, 2);
      expect(geometry.nodes[index]?.[1], `node ${index} y at ${width}px`).toBeCloseTo(y / 150, 2);
    });
  }
});

test("the source-specific architecture explorer updates a readable layer trace", async ({ page }) => {
  await page.goto("/");
  await page.locator("#invisible-world").scrollIntoViewIfNeeded();
  const rules = page.getByRole("button", { name: "Rules" });
  await rules.click();
  await expect(rules).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#ie-layer-detail")).toContainText("fork, execvp and waitpid");
  const runtime = page.getByRole("button", { name: "Runtime" });
  await runtime.click();
  await expect(page.locator("#ie-layer-detail")).toContainText("one tracked Linux child");
  await expect(page.locator("#ie-layer-detail")).toContainText("not a sandbox");
});

test("the contention demonstration runs and resets without touching a project service", async ({ page }) => {
  await page.goto("/");
  await page.locator("#forge").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Run concurrent requests" }).click();
  await expect(page.locator(".ie-stock-state")).toContainText("accepted");
  await expect(page.locator(".ie-stock-state")).toContainText("rejected");
  await page.getByRole("button", { name: "Retry request A" }).click();
  await expect(page.locator("#forge .ie-demo")).toContainText("does not decrement stock a second time");
  await page.getByRole("button", { name: "Reset stock simulation" }).click();
  await expect(page.locator(".ie-stock-state")).toContainText("STOCK BEFORE");
});

test("homepage project exhibits defer their interactive bundle until the gallery approaches", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const deferred = page.locator("[data-lazy-world-exhibit]").first();
  await expect(deferred).toHaveAttribute("data-state", "deferred");
  await page.locator("#exhibition .ie-exhibit-art").first().scrollIntoViewIfNeeded();
  await expect(deferred).toHaveAttribute("data-state", "active");
  const exhibit = page.locator('[data-project-exhibit="lifelink-blood-network"]');
  await expect(exhibit).toBeVisible();
  await expect(exhibit).toHaveAttribute("data-ready", "true", { timeout: 20_000 });
});

test("mobile runs the live instrument and keeps the journey readable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const root = page.locator(".invisible-engineer");
  await expect(root).toHaveAttribute("data-art-tier", "realtime-three");
  await expect(page.locator("canvas[data-world-renderer='three-webgl']")).toHaveAttribute("data-ready", "true");
  await expect(page.locator("#awakening .ie-hero-art")).toBeHidden();
  await expect(page.locator("#awakening h1")).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Chapter index" }).getByRole("link", { name: "07 Beyond" })).toBeVisible();
  await expect(page.locator("#origin .ie-origin-rule")).toContainText("ORIGINAL 3D CONCEPT");
  await expect(page.locator("#origin .ie-origin-object")).toContainText("NOT PROJECT SOFTWARE");
  await page.locator("#forge").scrollIntoViewIfNeeded();
  await expect(root).toHaveAttribute("data-active-chapter", "forge");
});

test("tall desktop hero keeps identity near the top while the Architect stays fully staged", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/");
  const title = await page.locator("#awakening h1").boundingBox();
  expect(title?.y ?? 1000).toBeLessThan(260);
});

test("reduced motion keeps all semantic content and disables the scroll parallax", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const root = page.locator(".invisible-engineer");
  await expect(root).toHaveAttribute("data-motion-paused", "true");
  await expect(root).toHaveAttribute("data-art-tier", "static-poster");
  await expect(page.locator("canvas[data-world-renderer='three-webgl']")).toHaveAttribute("data-ready", "false");
  await expect(page.locator("#awakening .ie-hero-art")).toBeVisible();
  await expect(page.locator(".ie-hero-image")).toHaveCSS("transform", "none");
  await expect(page.locator("#logic")).toContainText("Breadth first search");
  await expect(page.getByRole("navigation", { name: "Chapter index" }).getByRole("link", { name: "07 Beyond" })).toBeVisible();
});

test("pause motion freezes parallax while native chapter navigation continues", async ({ page }) => {
  await page.goto("/");
  const root = page.locator(".invisible-engineer");
  const pause = page.getByRole("button", { name: "PAUSE MOTION" });
  await pause.click();
  await expect(root).toHaveAttribute("data-motion-paused", "true");
  const frozen = await root.evaluate((element) => getComputedStyle(element).getPropertyValue("--ie-hero-drift"));
  await page.locator("#evolution").scrollIntoViewIfNeeded();
  await expect(root).toHaveAttribute("data-active-chapter", "evolution");
  await expect(page.getByRole("button", { name: "RESUME MOTION" })).toHaveAttribute("aria-pressed", "true");
  expect(await root.evaluate((element) => getComputedStyle(element).getPropertyValue("--ie-hero-drift"))).toBe(frozen);
});

test("home and recruiter page reflow without horizontal overflow", async ({ page }) => {
  for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 500 ? 800 : 900 });
    await page.goto("/");
    await expect(page.locator("canvas[data-world-renderer='three-webgl']")).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `home width ${width}`).toBeLessThanOrEqual(0);
    await page.goto("/quick-review");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `quick review width ${width}`).toBeLessThanOrEqual(0);
  }
});
