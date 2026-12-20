import { expect, test } from "@playwright/test";

test("home creates a live Three.js instrument and scroll changes its camera and assembly", async ({ page }) => {
  await page.goto("/");
  const canvas = page.locator("canvas[data-world-renderer=\"three-webgl\"]");
  await expect(canvas).toHaveAttribute("data-ready", "true", { timeout: 60_000 });
  await expect(canvas).toHaveAttribute("data-renderer", "three-webgl");
  await expect(page.locator("#awakening .ie-hero-art")).toBeHidden();
  await expect(canvas).toHaveCSS("opacity", "1");
  await expect(canvas).toHaveAttribute("data-draw-calls", /[1-9]/);
  const arrival = await canvas.evaluate((node) => ({ camera: node.dataset.camera, object: node.dataset.object, spread: node.dataset.shellSeparation }));

  await page.locator("#invisible-world").evaluate((node) => node.scrollIntoView({ block: "start", behavior: "instant" }));
  await expect.poll(async () => Number(await canvas.getAttribute("data-progress")), { timeout: 5_000 }).toBeGreaterThan(.4);
  await expect(page.locator("#invisible-world")).toHaveAttribute("data-motion-entered", "true");
  const system = await canvas.evaluate((node) => ({ camera: node.dataset.camera, object: node.dataset.object, spread: node.dataset.shellSeparation }));
  expect(system.camera).not.toBe(arrival.camera);
  expect(system.object).not.toBe(arrival.object);
  expect(system.spread).not.toBe(arrival.spread);

  await page.locator("#awakening").evaluate((node) => node.scrollIntoView({ block: "start", behavior: "instant" }));
  await expect.poll(async () => Number(await canvas.getAttribute("data-progress")), { timeout: 5_000 }).toBeLessThan(.01);
});

test("lost home WebGL context reveals a clear static fallback state", async ({ page }) => {
  await page.goto("/");
  const canvas = page.locator("canvas[data-world-renderer=\"three-webgl\"]");
  await expect(canvas).toHaveAttribute("data-ready", "true", { timeout: 60_000 });
  await canvas.evaluate((node) => node.dispatchEvent(new Event("webglcontextlost", { cancelable: true })));
  await expect(page.locator(".invisible-engineer")).toHaveAttribute("data-scene-status", "fallback");
  await expect(page.locator(".ie-scene-fallback")).toContainText("Realtime graphics are unavailable");
  await expect(page.locator("#awakening .ie-art-caption")).toContainText("STATIC CONCEPT STUDY");
});

test("small hover feedback is quick and disappears under reduced motion", async ({ browser }) => {
  const normal = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await normal.goto("/");
  const action = normal.getByRole("link", { name: /Explore selected work/i });
  await action.hover();
  await expect.poll(() => action.evaluate((element) => getComputedStyle(element).transform)).not.toBe("none");
  await normal.close();

  const reducedContext = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  const reduced = await reducedContext.newPage();
  await reduced.goto("/");
  const reducedAction = reduced.getByRole("link", { name: /Explore selected work/i });
  await reducedAction.hover();
  await expect.poll(() => reducedAction.evaluate((element) => getComputedStyle(element).transitionDuration)).toBe("0s");
  await reducedContext.close();
});
