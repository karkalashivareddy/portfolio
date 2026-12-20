import { expect, test } from "@playwright/test";

const exhibits = [
  ["lifelink-blood-network", "LifeLink"],
  ["loginsight-analyzer", "LogInsight"],
  ["cloudresilience-commerce", "CloudResilience"],
  ["llm-quality-monitoring-silent-regression", "LLMQ"],
  ["pharmastock-medicine-stock-management", "PharmaStock"],
  ["forgesense-industrial-intelligence", "ForgeSense"],
  ["command-argument-passing-system", "CAPS"],
] as const;

for (const [slug, label] of exhibits) {
  test(`${label} case study mounts its own realtime exhibit and advances inspectable states`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`/projects/${slug}`);
    const exhibit = page.locator(`[data-project-exhibit="${slug}"]`);
    await expect(exhibit).toHaveAttribute("data-ready", "true", { timeout: 20000 });
    await expect(exhibit.locator(".project-exhibit-poster")).toBeHidden();
    await expect(exhibit.locator(".project-exhibit-canvas")).toHaveCSS("opacity", "1");
    const canvas = exhibit.locator("canvas[data-project-exhibit-canvas]");
    await expect(canvas).toHaveAttribute("data-renderer", "three-webgl");
    await expect(canvas).toHaveAttribute("data-active-loop", "true");
    await expect(canvas).toHaveAttribute("data-stage", "0");
    await expect(canvas).toHaveAttribute("data-scene-state", /.+/);
    const structure = await canvas.getAttribute("data-geometry-state");
    const openingCamera = await canvas.getAttribute("data-camera-target");
    await exhibit.getByRole("button", { name: new RegExp(`Advance ${label}.*exhibit state`) }).click();
    await expect(exhibit).toHaveAttribute("data-stage", "1");
    await expect(canvas).toHaveAttribute("data-stage", "1");
    await expect(canvas).not.toHaveAttribute("data-geometry-state", structure ?? "");
    await expect(canvas).not.toHaveAttribute("data-camera-target", openingCamera ?? "");
    await expect(canvas).toHaveAttribute("data-active-signals", /[1-9]/);
    await exhibit.getByRole("button", { name: new RegExp(`Advance ${label}.*exhibit state`) }).click();
    await expect(exhibit).toHaveAttribute("data-stage", "2");
    await expect(canvas).not.toHaveAttribute("data-geometry-state", structure ?? "");
    await expect(canvas).toHaveAttribute("data-active-signals", "0");
    await exhibit.getByRole("button", { name: new RegExp(`Reset ${label}.*exhibit`) }).click();
    await expect(exhibit).toHaveAttribute("data-stage", "0");
    await expect(canvas).toHaveAttribute("data-active-signals", "0");
    expect(errors).toEqual([]);
  });
}

test("home project art stays in its own stage beside readable project copy", async ({ page }) => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const exhibits = await page.locator("#exhibition .ie-exhibit").evaluateAll((items) => items.map((item) => {
      const art = item.querySelector(".ie-exhibit-art")!.getBoundingClientRect();
      const copy = item.querySelector(".ie-exhibit-copy")!.getBoundingClientRect();
      return { separated: art.right <= copy.left || copy.right <= art.left || art.bottom <= copy.top || copy.bottom <= art.top };
    }));
    expect(exhibits.length).toBeGreaterThan(0);
    expect(exhibits.every((item) => item.separated)).toBeTruthy();
  }
});

test("fast gallery scroll cannot resurrect an exhibit that already left the viewport", async ({ page }) => {
  await page.goto("/");
  const root = page.locator(".invisible-engineer");
  await expect(root).toHaveAttribute("data-scene-status", "ready", { timeout: 60_000 });
  await page.evaluate(() => scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  await expect(root).toHaveAttribute("data-active-chapter", "beyond");
  await page.waitForTimeout(250);
  const offscreen = await page.locator(".project-exhibit-3d").evaluateAll((items) => items.map((item) => ({
    ready: item.getAttribute("data-ready"),
    renderer: item.querySelector("canvas")?.getAttribute("data-renderer"),
    rect: item.getBoundingClientRect().toJSON(),
  })));
  expect(offscreen.every((item) => item.ready === "false" && item.renderer !== "three-webgl")).toBeTruthy();
  await page.locator("#exhibition").evaluate((node) => node.scrollIntoView({ block: "start", behavior: "instant" }));
  await expect(page.locator("#exhibition .project-exhibit-3d").first()).toHaveAttribute("data-ready", "true", { timeout: 20_000 });
  await page.locator("#awakening").evaluate((node) => node.scrollIntoView({ block: "start", behavior: "instant" }));
  await expect(root.locator(".ie-live-world")).toBeVisible();
  await expect(page.locator("#awakening .ie-hero-art")).toBeHidden();
});

test("case study exhibits use their labeled poster under reduced motion", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/projects/lifelink-blood-network");
  const exhibit = page.locator('[data-project-exhibit="lifelink-blood-network"]');
  await expect(exhibit).toHaveAttribute("data-ready", "false");
  await expect(exhibit.locator(".project-exhibit-poster")).toBeVisible();
  await expect(exhibit.getByRole("status")).toContainText("Static project artwork is shown because reduced motion is enabled");
  await context.close();
});

test("a lost WebGL context pauses the exhibit and restores its interactive state", async ({ page }) => {
  await page.goto("/projects/lifelink-blood-network");
  const exhibit = page.locator('[data-project-exhibit="lifelink-blood-network"]');
  await expect(exhibit).toHaveAttribute("data-ready", "true");
  const canvas = exhibit.locator("canvas[data-project-exhibit-canvas]");
  await canvas.evaluate((element) => element.dispatchEvent(new Event("webglcontextlost", { cancelable: true })));
  await expect(canvas).toHaveAttribute("data-context", "lost");
  await expect(canvas).toHaveAttribute("data-active-loop", "false");
  await expect(exhibit.getByRole("status")).toContainText("Realtime graphics are unavailable");
  await canvas.evaluate((element) => element.dispatchEvent(new Event("webglcontextrestored")));
  await expect(canvas).toHaveAttribute("data-context", "restored");
  await expect(canvas).toHaveAttribute("data-active-loop", "true");
  await expect(exhibit.getByRole("status")).toContainText("Interactive exhibit ready");
});

test("compact project pages preserve their artwork without starting a WebGL loop", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects/lifelink-blood-network");
  const exhibit = page.locator('[data-project-exhibit="lifelink-blood-network"]');
  const canvas = exhibit.locator("canvas[data-project-exhibit-canvas]");
  await expect(exhibit.locator(".project-exhibit-poster")).toBeVisible();
  await expect(canvas).toHaveAttribute("data-renderer", "mobile-poster");
  await expect(exhibit).toHaveAttribute("data-ready", "false");
  await expect(exhibit.getByRole("status")).toContainText("compact screen");
  await expect(exhibit.getByRole("button", { name: /Advance .* exhibit state/ })).toHaveCount(0);
});
