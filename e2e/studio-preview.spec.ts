import { expect, test } from "@playwright/test";

test("retired studio preview is not mounted as a public portfolio experience", async ({ page }) => {
  const response = await page.goto("/studio-preview");
  expect(response?.status()).toBe(404);
  await expect(page.locator("canvas")).toHaveCount(0);
});
