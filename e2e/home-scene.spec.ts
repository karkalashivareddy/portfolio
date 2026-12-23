import { expect, test } from "@playwright/test";

test("home serves the editorial hero and responsive original artwork without loading WebGL", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  for (const [width, height] of [[1440, 900], [768, 900], [390, 844], [320, 760]]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: /Karkala\s+Shiva Reddy/ })).toBeVisible();
    await expect(page.getByRole("link", { name: "Selected work" }).first()).toBeVisible();
    const landscape = page.locator('.hybrid-home canvas[role="img"]');
    await expect(landscape).toHaveCount(1);
    await expect(landscape).toHaveAttribute("aria-label", /Cobalt landscape/);
    const layout = await page.evaluate(() => ({
      viewport: innerWidth,
      document: document.documentElement.scrollWidth,
      artwork: [...document.querySelectorAll(".hybrid-home img")].some((image) => {
        const rect = image.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0;
      }),
    }));
    expect(layout.document, `home overflow at ${width}px`).toBeLessThanOrEqual(layout.viewport);
    expect(layout.artwork).toBeTruthy();
  }
  expect(errors).toEqual([]);
});

test("quick review action and project anchor use native navigation", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Selected work" }).first().click();
  await expect(page).toHaveURL(/#selected-work$/);
  await expect(page.locator("#selected-work")).toBeInViewport();
  await page.getByRole("link", { name: "Quick review" }).first().click();
  await expect(page).toHaveURL(/\/quick-review$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("living tree pauses and resumes on desktop and mobile, with reduced motion disabled", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  await page.goto("/");
  const control = page.locator('.hybrid-home canvas[role="img"]').locator("xpath=ancestor::figure").getByRole("button");
  await expect(control).toHaveText("Pause tree motion");
  await control.click();
  await expect(control).toHaveAttribute("aria-pressed", "true");
  await expect(control).toHaveText("Play tree motion");
  await expect(page.locator('.hybrid-home svg[class*="atmosphere"]').first()).toHaveAttribute("data-paused", "true");
  await control.click();
  await expect(control).toHaveAttribute("aria-pressed", "false");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload();
  const mobileControl = page.locator('.hybrid-home canvas[role="img"]').locator("xpath=ancestor::figure").getByRole("button");
  await mobileControl.click();
  await expect(mobileControl).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('.hybrid-home svg[class*="atmosphere"]').first()).toHaveAttribute("data-paused", "true");
  await context.close();

  const reduced = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  await reduced.goto("/");
  const reducedControl = reduced.locator('.hybrid-home canvas[role="img"]').locator("xpath=ancestor::figure").getByRole("button");
  await expect(reducedControl).toBeDisabled();
  await expect(reducedControl).toHaveAttribute("aria-label", /reduced motion/);
  await reduced.close();
});

test("home scroll choreography is reversible and keeps semantic content readable", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.addStyleTag({ content: "html { scroll-behavior: auto !important; }" });
  const root = page.locator(".hybrid-home");
  await expect(root).toHaveAttribute("data-motion-ready", "true");

  const sample = async (progress: number) => {
    await page.evaluate((p) => scrollTo(0, p * innerHeight * 0.64), progress);
    await page.waitForFunction((expected) => {
      const folio = document.querySelector('.hybrid-home div[class*="folio"]');
      const current = Number.parseFloat(folio ? getComputedStyle(folio).getPropertyValue("--folio-progress") : "NaN");
      return Number.isFinite(current) && Math.abs(current - expected) < 0.001;
    }, progress);
    return page.evaluate(() => ({
      folio: Number(getComputedStyle(document.querySelector('.hybrid-home div[class*="folio"]')!).getPropertyValue("--folio-progress")),
      hero: Number(document.querySelector('.hybrid-home canvas[role="img"]')?.getAttribute("data-scroll-progress") ?? "NaN"),
      trail: Number.parseFloat(getComputedStyle(document.querySelector('.hybrid-home [class*="trailBridge"] path')!).strokeDashoffset),
      opacity: getComputedStyle(document.querySelector('.hybrid-home [class*="projectFeature"]')!).opacity,
    }));
  };

  const forward = [];
  for (const progress of [0, .25, .5, .75, 1]) forward.push(await sample(progress));
  expect(forward.map((state) => state.folio)).toEqual([0, .25, .5, .75, 1]);
  expect(forward[0].hero).toBeLessThan(forward[1].hero);
  expect(forward[1].hero).toBeLessThan(forward[2].hero);
  expect(forward[2].hero).toBeLessThan(forward[3].hero);
  expect(forward[3].hero).toBeLessThan(forward[4].hero);
  expect(forward[0].trail).toBeGreaterThan(forward[4].trail);
  expect(forward.every((state) => state.opacity === "1")).toBeTruthy();

  const reverse = [];
  for (const progress of [1, .75, .5, .25, 0]) reverse.push(await sample(progress));
  expect(reverse.map((state) => state.folio)).toEqual([1, .75, .5, .25, 0]);
  expect(reverse[0].hero).toBeGreaterThan(reverse[1].hero);
  expect(reverse[1].hero).toBeGreaterThan(reverse[2].hero);
  expect(reverse[2].hero).toBeGreaterThan(reverse[3].hero);
  expect(reverse[3].hero).toBeGreaterThan(reverse[4].hero);
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await page.evaluate(() => scrollTo(0, 0));
  await expect(page.getByRole("heading", { name: /LifeLink/ })).toBeVisible();
});

test("browser back restores the prior home position immediately", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await page.evaluate(() => scrollTo(0, 700));
  await page.getByRole("link", { name: "Coding", exact: true }).click();
  await expect(page).toHaveURL(/\/coding$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await page.waitForTimeout(120);
  const y = await page.evaluate(() => scrollY);
  expect(Math.abs(y - 700)).toBeLessThan(24);
});

test("living landscape pause control is reachable on desktop and mobile, and reduced motion disables it", async ({ page }) => {
  const pauseForCanvas = () => page.locator('canvas[role="img"]').locator("xpath=ancestor::figure").getByRole("button");
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const pause = pauseForCanvas();
    await expect(pause).toBeEnabled();
    await pause.click();
    await expect(pause).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator('svg[class*="atmosphere"]')).toHaveCount(2);
    await expect.poll(() => page.locator('svg[class*="atmosphere"]').evaluateAll((items) => items.every((item) => item.getAttribute("data-paused") === "true"))).toBe(true);
    await pause.click();
    await expect(pause).toHaveAttribute("aria-pressed", "false");
    await expect.poll(() => page.locator('svg[class*="atmosphere"]').evaluateAll((items) => items.every((item) => item.getAttribute("data-paused") === "false"))).toBe(true);
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(pauseForCanvas()).toBeDisabled();
  await expect(pauseForCanvas()).toHaveText("Motion reduced");
});
