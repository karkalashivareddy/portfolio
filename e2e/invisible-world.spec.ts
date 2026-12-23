import { expect, test } from "@playwright/test";

test("the hybrid home path connects identity, work, engineering and contact", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  for (const heading of ["LifeLink", "More projects", "Code. Build. Iterate.", "About me", "Let’s connect."]) {
    await expect(page.getByRole("heading", { name: heading, exact: true })).toBeVisible();
  }
  await expect(page.locator("#selected-work")).toContainText("advisory allocation");
  await expect(page.getByRole("link", { name: "Contact me" })).toHaveAttribute("href", /^mailto:/);
  await expect(page.locator('.hybrid-home canvas[role="img"]')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test("mobile menu remains keyboard-operable and all primary calls to action remain visible", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Quick review" }).first()).toBeVisible();
  const menuButton = page.getByRole("button", { name: "Open site menu" });
  await menuButton.click();
  const destinations = page.getByRole("navigation", { name: "Site destinations" });
  await expect(destinations.getByRole("link", { name: "Work", exact: true })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open site menu" })).toBeFocused();
});

test("reduced motion leaves all content and links available", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("link", { name: "Case study", exact: true }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "Explore all projects" })).toBeVisible();
  const landscape = page.locator('.hybrid-home canvas[role="img"]');
  await expect(landscape).toHaveCount(1);
  await expect(page.locator('.hybrid-home button').filter({ hasText: "Motion reduced" })).toBeDisabled();
});
