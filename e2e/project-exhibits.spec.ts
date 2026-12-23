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
const artworkBackdrops = new Set([
  "lifelink-blood-network",
  "loginsight-analyzer",
  "cloudresilience-commerce",
  "llm-quality-monitoring-silent-regression",
  "pharmastock-medicine-stock-management",
  "forgesense-industrial-intelligence",
  "command-argument-passing-system",
]);

for (const [slug, label] of exhibits) {
  test(`${label} case study exposes its authored artwork and advances inspectable states`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(`/projects/${slug}`);
    const exhibit = page.locator(`[data-project-exhibit="${slug}"]`);
    if (artworkBackdrops.has(slug)) {
      await expect(exhibit.locator(".project-exhibit-poster")).toBeVisible();
      const image = exhibit.locator("[data-project-artwork] img");
      await expect(image).toBeVisible();
      const imagePath = slug === "command-argument-passing-system"
        ? `${slug}-desktop-v3.webp`
        : slug === "llm-quality-monitoring-silent-regression"
          ? `${slug}-desktop-v3.webp`
          : `${slug}-desktop.webp`;
      await expect.poll(() => image.evaluate((node) => new URL((node as HTMLImageElement).currentSrc || node.getAttribute("src") || "", location.href).searchParams.get("url"))).toBe(`/assets/portfolio/hybrid-09-10/projects/${imagePath}`);
      await expect(exhibit.locator(".project-exhibit-canvas")).toHaveCSS("display", "none");
      const openingCrop = await image.evaluate((node) => getComputedStyle(node).transform);
      await exhibit.getByRole("button", { name: new RegExp(`Advance ${label}.*exhibit state`) }).click();
      await expect(exhibit).toHaveAttribute("data-stage", "1");
      await expect.poll(() => image.evaluate((node) => getComputedStyle(node).transform)).not.toBe(openingCrop);
      await exhibit.getByRole("button", { name: new RegExp(`Advance ${label}.*exhibit state`) }).click();
      await expect(exhibit).toHaveAttribute("data-stage", "2");
      await exhibit.getByRole("button", { name: /Reset study: .* exhibit/ }).click();
      await expect(exhibit).toHaveAttribute("data-stage", "0");
      await expect(exhibit.getByRole("status")).toContainText("Concept illustration");
      expect(errors).toEqual([]);
      return;
    }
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

test("hospital case study uses its original ward artwork", async ({ page }) => {
  await page.goto("/projects/hospital-bed-management-system");
  const image = page.locator('[data-project-artwork="hospital-bed-management-system"] img');
  await expect(image).toBeVisible();
  await expect.poll(() => image.evaluate((node) => new URL((node as HTMLImageElement).currentSrc || node.getAttribute("src") || "", location.href).searchParams.get("url"))).toBe("/assets/projects/editorial/hospital-beds.webp");
});

test("home keeps the LifeLink illustration and copy in one responsive folio", async ({ page }) => {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const folio = page.locator("#selected-work");
    await expect(folio.getByRole("heading", { name: "LifeLink" })).toBeVisible();
    await expect(folio.getByRole("link", { name: "Case study", exact: true })).toBeVisible();
    await expect(page.locator('.hybrid-home canvas[role="img"]')).toHaveCount(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  }
});

test("home LifeLink workflow inspects documented boundaries and advances by keyboard", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const workflow = page.getByRole("region", { name: "Inspect the documented workflow" });
  await expect(workflow.getByRole("heading", { name: "Inspect the documented workflow" })).toBeVisible();
  const reservation = workflow.getByRole("button", { name: /Reservations/ });
  await reservation.focus();
  await page.keyboard.press("Enter");
  await expect(reservation).toHaveAttribute("aria-pressed", "true");
  await expect(workflow.getByRole("heading", { name: "Reservations" })).toBeVisible();
  await expect(workflow.getByText("Reservation state", { exact: true })).toBeVisible();
  await expect(workflow.getByText("The interface does not establish access; backend checks remain authoritative.")).toBeVisible();
  await workflow.getByRole("button", { name: "Next stage" }).click();
  await expect(workflow.getByRole("heading", { name: "Dispatch" })).toBeVisible();
  await workflow.getByRole("button", { name: "Previous stage" }).click();
  await expect(workflow.getByRole("heading", { name: "Reservations" })).toBeVisible();
  await workflow.getByRole("button", { name: "Reset view" }).click();
  await expect(reservation).toHaveAttribute("aria-pressed", "false");
  await expect(workflow.getByText("Select a stage to inspect its documented state and boundary.")).toBeVisible();
});

test("LogInsight evidence exhibit keeps catalogue subsets and input boundaries distinct", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/projects/loginsight-analyzer");
  const exhibit = page.getByRole("region", { name: "Follow the evidence boundary" });
  await expect(exhibit.getByRole("button", { name: /Inputs/ })).toHaveAttribute("aria-current", "step");
  await expect(exhibit.getByText("No external live source", { exact: true })).toBeVisible();
  await exhibit.getByRole("button", { name: /Catalogue/ }).click();
  await expect(exhibit.getByText("42 catalogue entries", { exact: true })).toBeVisible();
  await expect(exhibit.getByText("36 reachable", { exact: true })).toBeVisible();
  await expect(exhibit.getByText("35 dispatch keys", { exact: true })).toBeVisible();
  await expect(exhibit.getByText("13 trace-instrumented", { exact: true })).toBeVisible();
  await exhibit.getByRole("button", { name: /Trace and replay/ }).click();
  await expect(exhibit.getByText("This exhibit does not fabricate an algorithm run.")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test("CloudResilience architecture inspector distinguishes state, delivery and deployment limits", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects/cloudresilience-commerce");
  const exhibit = page.getByRole("region", { name: "Inspect the state and delivery boundaries" });
  const rabbit = exhibit.getByRole("button", { name: /RabbitMQ/ });
  await rabbit.click();
  await expect(rabbit).toHaveAttribute("aria-pressed", "true");
  await expect(exhibit.getByText(/at-least-once delivery/)).toBeVisible();
  await expect(exhibit.getByText("Commit and message delivery are separate guarantees")).toBeVisible();
  await expect(exhibit.getByText("Outbox delivery is not exactly-once; recovery objectives are unmeasured.")).toBeVisible();
  await exhibit.getByRole("button", { name: /Redis sessions/ }).click();
  await expect(exhibit.getByText("Session storage only")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test("LLMQ exhibit exposes documented evaluation stages without showing a fabricated run", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects/llm-quality-monitoring-silent-regression");
  const exhibit = page.getByRole("region", { name: "Quality needs evidence at each step." });
  const pairedPath = exhibit.locator('[aria-label^="Schematic"]');
  await expect(pairedPath).toHaveAttribute("data-stage", "setup");
  await expect(exhibit.getByRole("button", { name: /Set up a comparison/ })).toHaveAttribute("aria-pressed", "true");
  await exhibit.getByRole("button", { name: /Observe the run/ }).click();
  await expect(exhibit.getByRole("heading", { name: "Observe the run" })).toBeVisible();
  await expect(exhibit.getByText(/does not start a provider request/)).toBeVisible();
  await exhibit.getByRole("button", { name: /Read paired evidence/ }).click();
  await expect(exhibit.getByText(/paired bootstrap intervals/)).toBeVisible();
  await expect(pairedPath).toHaveAttribute("data-stage", "compare");
  await exhibit.getByRole("button", { name: /Make a bounded decision/ }).click();
  await expect(exhibit.getByText(/Webhook delivery is not implemented/)).toBeVisible();
  await exhibit.getByRole("button", { name: "Reset view" }).click();
  await expect(exhibit.getByRole("heading", { name: "Set up a comparison" })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test("CAPS, PharmaStock and ForgeSense expose distinct documented engineering boundaries", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects/command-argument-passing-system");
  const caps = page.getByRole("region", { name: "Make the process observable." });
  await caps.getByRole("button", { name: /Structured argv/ }).click();
  await expect(caps.getByText(/no shell is used/)).toBeVisible();
  await caps.getByRole("button", { name: /C process lifecycle/ }).click();
  await expect(caps.getByRole("heading", { name: "C process lifecycle" })).toBeVisible();
  await expect(caps.getByText(/actual child lifecycle is observed/)).toBeVisible();
  await expect(caps.getByText(/does not start a process/)).toBeVisible();

  await page.goto("/projects/pharmastock-medicine-stock-management");
  const stock = page.getByRole("region", { name: "A stock change is a ledger change." });
  await stock.getByRole("button", { name: /Purchase/ }).click();
  await expect(stock.getByRole("heading", { name: "Record incoming stock" })).toBeVisible();
  await expect(stock.getByText(/direct quantity writes over HTTP are refused/)).toBeVisible();
  await expect(stock.getByText(/share the transaction/)).toBeVisible();

  await page.goto("/projects/forgesense-industrial-intelligence");
  const forge = page.getByRole("region", { name: "Follow the signal’s provenance." });
  await forge.getByRole("button", { name: /Operations API/ }).click();
  await expect(forge.getByRole("heading", { name: "Operations API" })).toBeVisible();
  await expect(forge.getByText(/does not call the project backend/)).toBeVisible();
  await expect(forge.getByText(/held-out synthetic metrics/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
});

test("seven project covers reveal their source-informed motion paths on hover and keyboard focus", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/projects");
  const slugs = [
    "lifelink-blood-network",
    "loginsight-analyzer",
    "cloudresilience-commerce",
    "llm-quality-monitoring-silent-regression",
    "command-argument-passing-system",
    "pharmastock-medicine-stock-management",
    "forgesense-industrial-intelligence",
  ];
  for (const slug of slugs) {
    const art = page.locator(`[data-project-artwork="${slug}"]`).first();
    const path = art.locator('[class*="motionPath"]');
    await art.scrollIntoViewIfNeeded();
    // Let the scroll-driven media settle before placing the pointer; otherwise
    // its final 14px reveal can move out from under an already placed cursor.
    await page.waitForTimeout(420);
    await expect(path).toHaveAttribute("d", /.+/);
    await art.hover();
    await expect.poll(() => path.evaluate((element) => Number.parseFloat(getComputedStyle(element).strokeDashoffset))).toBeLessThan(0.01);
    await page.mouse.move(2, 2);
  }
  await page.goto("/");
  const firstArtworkLink = page.locator('[class*="featureScene"]').first();
  await firstArtworkLink.focus();
  const focusedPath = firstArtworkLink.locator('[data-project-artwork] [class*="motionPath"]');
  await expect.poll(() => focusedPath.evaluate((element) => Number.parseFloat(getComputedStyle(element).strokeDashoffset))).toBeLessThan(0.01);
});

test("archive uses static project artwork and does not start 3D renderers", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Explore all projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.getByRole("heading", { name: /Systems made inspectable/i })).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: /LifeLink/i }).first()).toBeVisible();
});

test("case study exhibits use their labeled poster under reduced motion", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/projects/lifelink-blood-network");
  const exhibit = page.locator('[data-project-exhibit="lifelink-blood-network"]');
  await expect(exhibit).toHaveAttribute("data-ready", "true");
  await expect(exhibit.locator(".project-exhibit-poster")).toBeVisible();
  await expect(exhibit.getByRole("status")).toContainText("Concept illustration");
  await context.close();
});

test("replacement project art remains a single layer during rapid stage changes", async ({ page }) => {
  await page.goto("/projects/llm-quality-monitoring-silent-regression");
  const exhibit = page.locator('[data-project-exhibit="llm-quality-monitoring-silent-regression"]');
  await expect(exhibit).toHaveAttribute("data-ready", "true");
  const image = exhibit.locator("[data-project-artwork] img");
  const canvas = exhibit.locator("canvas[data-project-exhibit-canvas]");
  await expect(image).toBeVisible();
  await expect(canvas).toHaveCSS("display", "none");
  const advance = exhibit.getByRole("button", { name: /Advance .* exhibit state/ });
  await advance.click();
  await advance.click();
  await advance.click();
  await expect(exhibit).toHaveAttribute("data-stage", "0");
  await expect(image).toBeVisible();
  await expect(canvas).toHaveCSS("display", "none");
  await expect(exhibit.getByRole("status")).toContainText("Not product UI");
});

test("compact project pages preserve their artwork without starting a WebGL loop", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects/lifelink-blood-network");
  const exhibit = page.locator('[data-project-exhibit="lifelink-blood-network"]');
  const canvas = exhibit.locator("canvas[data-project-exhibit-canvas]");
  await expect(exhibit.locator(".project-exhibit-poster")).toBeVisible();
  await expect(canvas).toHaveAttribute("data-renderer", "artwork-inspection-view");
  await expect(exhibit).toHaveAttribute("data-ready", "true");
  await expect(exhibit.getByRole("status")).toContainText("Concept illustration");
  await expect(exhibit.getByRole("button", { name: /Advance .* exhibit state/ })).toHaveCount(1);
  await exhibit.getByRole("button", { name: /Advance .* exhibit state/ }).click();
  await expect(exhibit).toHaveAttribute("data-stage", "1");
});
