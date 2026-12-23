import { expect, test } from "@playwright/test";
import { RECORDED_CODOLIO, useCodolioState, watchForErrors } from "./fixtures";

test.describe("coding freshness and evidence", () => {
  test("API retrieval time is distinct from unknown platform update dates", async ({ page }) => {
    await useCodolioState({ ageMs: 20 * 1000 });
    await page.goto("/coding");
    const status = page.locator("[data-record-status]");
    await expect(status).toHaveAttribute("data-record-status", "live");
    await expect(status).toHaveAttribute("data-retrieved-day", /^\d{4}-\d{2}-\d{2}$/);
    await expect(status).toHaveAttribute("data-fetched-at", /Z$/);
    await expect(status).toContainText("Retrieved from Codolio");
    await expect(status).toContainText("platform dates unknown");
    await expect(page.getByRole("heading", { name: "Practice, recorded." })).toBeVisible();
    await expect(page.locator(".coding-hero-number")).toHaveCount(0);
  });

  test("cached response age never claims that platform records are current", async ({ page }) => {
    await useCodolioState({ ageMs: 5 * 60 * 1000 });
    await page.goto("/coding");
    await expect(page.locator("[data-record-status]")).toHaveAttribute("data-record-status", "recent");
    await expect(page.locator("[data-record-status]")).toContainText("Retrieved from Codolio");
    await expect(page.locator("[data-record-status]")).toContainText("platform dates unknown");

    await useCodolioState({ ageMs: 90 * 60 * 1000 });
    await page.goto("/coding");
    await expect(page.locator("[data-record-status]")).toHaveAttribute("data-record-status", "synced");
    await expect(page.locator("[data-record-status]")).toContainText("Retrieved from Codolio");
  });

  test("stale cached API records are visibly stale and retain their source date", async ({ page }) => {
    await useCodolioState({ ageMs: 3 * 24 * 60 * 60 * 1000, error: "Codolio API returned 503" });
    await page.goto("/coding");
    const status = page.locator("[data-record-status]");
    await expect(status).toHaveAttribute("data-record-status", "stale");
    await expect(status).toContainText("Cached Codolio response");
    await expect(status).toContainText("platform dates unknown");
    await expect(status).toHaveAttribute("data-source-as-of", RECORDED_CODOLIO.aggregate.asOf);
    await expect(page.getByRole("heading", { name: "CodeChef", exact: true })).toBeVisible();
  });

  test("committed fallback is labelled stale instead of synchronized", async ({ page }) => {
    await useCodolioState({ ageMs: 12 * 24 * 60 * 60 * 1000, origin: "snapshot", error: "Codolio API unavailable" });
    await page.goto("/coding");
    const status = page.locator("[data-record-status]");
    await expect(status).toHaveAttribute("data-record-status", "very-stale");
    await expect(status).toContainText("Stored Codolio fallback");
    await expect(status).toContainText("dated 2026-10-06");
    await expect(status).not.toContainText("Retrieved from Codolio");
  });

  test("platform rows show individual records without combined totals or decorative charts", async ({ page }) => {
    await useCodolioState({ ageMs: 5 * 60 * 1000 });
    const errors = watchForErrors(page);
    await page.goto("/coding");
    for (const platform of RECORDED_CODOLIO.platforms) {
      const heading = platform.platform === "geeksforgeeks"
        ? "GeeksforGeeks"
        : platform.platform === "hackerrank"
          ? "HackerRank"
          : platform.platform === "codeforces"
            ? "Codeforces"
            : platform.platform;
      await expect(page.getByRole("heading", { level: 3, name: heading, exact: true })).toBeVisible();
    }
    await expect(page.getByText(/Difficulty counts: Easy 192 · Medium 87 · Hard 16/)).toBeVisible();
    await expect(page.locator("svg[viewBox='0 0 1000 245']")).toHaveCount(0);
    await expect(page.getByText(/No combined unique total/)).toBeVisible();
    expect(errors, `unexpected browser errors:\n${errors.join("\n")}`).toEqual([]);
  });

  test("platform selector isolates a verified record and restores the full view", async ({ page }) => {
    await useCodolioState({ ageMs: 5 * 60 * 1000 });
    await page.goto("/coding");
    const records = page.getByRole("region", { name: "Practice, recorded." });
    const leetcode = records.getByRole("button", { name: "LeetCode" });
    await leetcode.click();
    await expect(leetcode).toHaveAttribute("aria-pressed", "true");
    await expect(records.getByRole("heading", { level: 3, name: "LeetCode" })).toBeVisible();
    await expect(records.getByRole("heading", { level: 3, name: "CodeChef" })).toHaveCount(0);
    await records.getByRole("button", { name: "All profiles" }).click();
    await expect(records.getByRole("heading", { level: 3, name: "CodeChef" })).toBeVisible();
  });
});
