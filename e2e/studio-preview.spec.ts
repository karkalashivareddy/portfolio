import { expect, test } from "@playwright/test";

test("studio preview renders the core and scrubs its camera and assembly in both directions", async ({ page }) => {
  await page.goto("/studio-preview");
  const canvas = page.locator("canvas[data-renderer='three-webgl']");
  await expect(canvas).toHaveAttribute("data-ready", "true");
  await expect(page.getByRole("heading", { name: /the invisible engineer/i })).toBeVisible();
  await expect(canvas).toHaveAttribute("data-draw-calls", /[1-9]/);
  await expect(canvas).toHaveAttribute("data-triangles", /[1-9]/);
  const initialCamera = await canvas.getAttribute("data-camera");
  const initialRotation = await canvas.getAttribute("data-rotation");

  await page.evaluate(() => window.scrollTo({ top: (document.documentElement.scrollHeight - innerHeight) * 0.75, behavior: "instant" }));
  await expect.poll(async () => Number(await canvas.getAttribute("data-progress")), { timeout: 5000 }).toBeGreaterThan(0.74);
  await expect.poll(async () => Number(await canvas.getAttribute("data-progress")), { timeout: 5000 }).toBeLessThan(0.76);
  const advancedCamera = await canvas.getAttribute("data-camera");
  const advancedRotation = await canvas.getAttribute("data-rotation");
  expect(advancedCamera).not.toBe(initialCamera);
  expect(advancedRotation).not.toBe(initialRotation);
  await expect(page.locator("[data-studio-experience]")).toHaveAttribute("data-chapter", "architecture");

  await page.evaluate(() => window.scrollTo({ top: (document.documentElement.scrollHeight - innerHeight) * 0.25, behavior: "instant" }));
  await expect.poll(async () => Number(await canvas.getAttribute("data-progress")), { timeout: 5000 }).toBeGreaterThan(0.24);
  await expect.poll(async () => Number(await canvas.getAttribute("data-progress")), { timeout: 5000 }).toBeLessThan(0.26);
  const reversedRotation = await canvas.getAttribute("data-rotation");
  expect(reversedRotation).not.toBe(advancedRotation);
  await expect(page.locator("[data-studio-experience]")).toHaveAttribute("data-chapter", "origin");
  await expect(page.getByRole("link", { name: /quick review/i })).toBeVisible();
});
