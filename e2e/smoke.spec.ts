import { expect, test } from "@playwright/test";
import { useCodolioState, useGithubState, watchForErrors } from "./fixtures";

/**
 * Browser smoke suite against the production build.
 *
 * Scope is deliberately narrow: confirm that `next start` serves every route,
 * that navigation and the command palette work, that each flagship case study
 * resolves, and that an ordinary visit produces no uncaught browser errors or
 * hydration mismatches. Selectors are roles, links and stable `data-*` hooks.
 *
 * Data-dependent routes are served through the documented fixture seam rather
 * than the network, so the suite is deterministic and does not consume the
 * unauthenticated GitHub rate limit.
 */

test.beforeEach(async () => {
  await useCodolioState({ ageMs: 5 * 60 * 1000 });
  await useGithubState({ ageMs: 5 * 60 * 1000 });
});

test.describe("home", () => {
  test("renders the identity, eight chapters and source-linked flagship work", async ({ page }) => {
    const errors = watchForErrors(page);
    await page.goto("/");

    await expect(page.getByRole("main")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
    await expect(page.locator("#exhibition")).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    await expect(page.locator('meta[property="og:url"]')).toHaveCount(0);

    // The chapter index reserves 00 for the immediate, ungated awakening.
    for (const id of ["awakening", "origin", "logic", "invisible-world", "forge", "exhibition", "evolution", "beyond"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }

    expect(errors, `unexpected browser errors:\n${errors.join("\n")}`).toEqual([]);
  });

  test("the evolution chapter shows the source snapshot and freshness", async ({ page }) => {
    await page.goto("/");
    const evolution = page.locator("#evolution");
    await expect(evolution).toBeVisible();
    await expect(evolution.locator(".ie-coding-proof strong")).toContainText("Oct 6, 2026");
    await expect(evolution.locator(".ie-coding-proof")).toContainText("Codolio snapshot");
    await expect(evolution.locator(".ie-coding-proof small")).toContainText("stale");
    await expect(evolution.locator(".ie-coding-proof")).not.toContainText("2,745");
  });

  test("the exhibition links the flagship to its canonical case study and repository", async ({ page }) => {
    await page.goto("/");
    const work = page.locator("#exhibition");
    const first = work.locator("article").first();
    await expect(first.getByRole("heading", { name: /LifeLink/i })).toBeVisible();
    await expect(first.getByRole("link", { name: /Case study/i })).toHaveAttribute("href", "/projects/lifelink-blood-network");
    await expect(first.getByRole("link", { name: /Source code/i })).toHaveAttribute("href", "https://github.com/karkalashivareddy/Advanced-Object-Oriented-Programming-Project");
  });

  test("the BFS and forge interactions produce readable, resettable states", async ({ page }) => {
    await page.goto("/");
    const next = page.getByRole("button", { name: /visit next node/i });
    const arrow = String.fromCodePoint(0x2192);
    for (const expected of ["A", `A  ${arrow}  B`, `A  ${arrow}  B  ${arrow}  C`, `A  ${arrow}  B  ${arrow}  C  ${arrow}  D`, `A  ${arrow}  B  ${arrow}  C  ${arrow}  D  ${arrow}  E`, `A  ${arrow}  B  ${arrow}  C  ${arrow}  D  ${arrow}  E  ${arrow}  F`]) {
      await next.click();
      await expect(page.locator(".ie-trace b")).toHaveText(expected);
    }
    await page.getByRole("button", { name: "Reset graph traversal" }).click();
    await expect(page.locator(".ie-trace b")).toHaveText("Ready at A");
    await page.getByRole("button", { name: "Run concurrent requests" }).click();
    await expect(page.locator(".ie-stock-state")).toContainText(`rejected ${String.fromCodePoint(0x00b7)} no stock`);
    await page.getByRole("button", { name: "Retry request A" }).click();
    await expect(page.getByText(/Same request key returns the stored response/)).toBeVisible();
    await page.getByRole("button", { name: "Reset stock simulation" }).click();
    await expect(page.locator(".ie-stock-state")).toContainText("waiting");
  });
  test("chapter links support direct hashes, history and reduced motion", async ({ page }) => {
    await page.goto("/");
    const index = page.getByRole("navigation", { name: "Chapter index" });
    await index.getByRole("link", { name: "02 Logic" }).click();
    await expect(page).toHaveURL(/#logic$/);
    await expect(page.locator("#logic")).toBeInViewport();
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(page.locator(".ie-hero-image")).toHaveCSS("transform", "none");
    await page.locator("#forge").scrollIntoViewIfNeeded();
    await expect(page.locator(".invisible-engineer")).toHaveAttribute("data-active-chapter", "forge");
    const chapterIndex = page.getByRole("navigation", { name: "Chapter index" });
    await page.evaluate(() => window.scrollBy({ top: 320, behavior: "instant" }));
    await expect(chapterIndex).toHaveAttribute("data-visible", "false");
    const reopenIndex = page.getByRole("button", { name: "CHAPTERS" });
    await expect(reopenIndex).toBeVisible();
    await reopenIndex.click();
    await expect(chapterIndex).toHaveAttribute("data-visible", "true");

    await page.setViewportSize({ width: 390, height: 844 });
    const mobileIndex = page.getByRole("navigation", { name: "Chapter index" });
    await page.getByRole("button", { name: "CHAPTERS" }).click();
    await expect(mobileIndex.getByRole("link", { name: "02 Logic" })).toBeVisible();
    await mobileIndex.getByRole("link", { name: "02 Logic" }).click();
    await expect(page).toHaveURL(/#logic$/);
  });
});

test.describe("navigation", () => {
  test("primary nav reaches every top-level route", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });

    for (const [label, path] of [
      ["Projects", "/projects"],
      ["Coding", "/coding"],
      ["GitHub", "/github"],
      ["About", "/about"],
      ["Contact", "/contact"],
    ] as const) {
      await nav.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.getByRole("main")).toHaveCount(1);
      // The current page is marked for assistive tech, not only styled.
      await expect(nav.getByRole("link", { name: label, exact: true })).toHaveAttribute(
        "aria-current",
        "page"
      );
    }
  });

  test("the command palette opens, filters and closes on Escape", async ({ page }) => {
    await page.goto("/");
    const trigger = page.getByRole("button", { name: /search/i }).first();
    await expect(trigger).toBeVisible();

    await trigger.click();
    const dialog = page.getByRole("dialog").first();
    await expect(dialog).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("the mobile menu exposes the same routes", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Open site menu" }).click();
    const menu = page.getByRole("navigation", { name: "Site destinations" });
    await expect(menu.getByRole("link", { name: "Projects", exact: true })).toBeVisible();
    await menu.getByRole("link", { name: "Projects", exact: true }).click();
    await expect(page).toHaveURL(/\/projects$/);
  });
});

test.describe("projects", () => {
  const FLAGSHIPS = [
    { slug: "lifelink-blood-network", name: /LifeLink/i },
    { slug: "loginsight-analyzer", name: /LogInsight/i },
    { slug: "cloudresilience-commerce", name: /CloudResilience/i },
    { slug: "llm-quality-monitoring-silent-regression", name: /LLMQ|LLM Quality Monitoring/i },
    { slug: "pharmastock-medicine-stock-management", name: /PharmaStock/i },
    { slug: "forgesense-industrial-intelligence", name: /ForgeSense/i },
    { slug: "command-argument-passing-system", name: /CAPS|Command Argument Passing System/i },
  ];

  test("the index advertises the flagship it actually opens", async ({ page }) => {
    await page.goto("/projects");

    // The archive opening, exhibit artwork, case study and source must all
    // identify the same verified flagship project.
    await expect(page.getByRole("heading", { level: 1, name: /LifeLink/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /Open case study/i })).toHaveAttribute("href", "/projects/lifelink-blood-network");
    await expect(page.getByRole("link", { name: /Source repository/i }).first()).toHaveAttribute("href", "https://github.com/karkalashivareddy/Advanced-Object-Oriented-Programming-Project");

    for (const project of FLAGSHIPS) {
      await expect(page.getByRole("link", { name: project.name }).first()).toBeVisible();
    }
  });

  for (const project of FLAGSHIPS) {
    test(`${project.slug} case study loads`, async ({ page }) => {
      const errors = watchForErrors(page);
      const response = await page.goto(`/projects/${project.slug}`);
      expect(response?.status(), `${project.slug} should exist`).toBe(200);

      await expect(page.getByRole("main")).toHaveCount(1);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await expect(page.getByRole("heading", { level: 2 }).first()).toBeVisible();

      // External links open safely and are labelled, not icon-only.
      const repository = page.getByRole("link", { name: "Repository" });
      await expect(repository).toHaveAttribute("href", /^https:\/\/github\.com\/karkalashivareddy\//);
      await expect(repository).toHaveAttribute("target", "_blank");
      await expect(repository).toHaveAttribute("rel", /noopener/);

      expect(errors, `unexpected browser errors on ${project.slug}:\n${errors.join("\n")}`).toEqual([]);
    });
  }

  test("an unknown slug returns a 404", async ({ page }) => {
    const response = await page.goto("/projects/this-project-does-not-exist");
    expect(response?.status()).toBe(404);
  });
});

test.describe("content routes", () => {
  test("coding page shows dated individual platform records without a combined headline", async ({ page }) => {
    await page.goto("/coding");
    await expect(page.getByRole("heading", { name: "Practice, recorded." })).toBeVisible();
    await expect(page.locator("[data-record-status]")).toHaveAttribute("data-retrieved-day", /2026-12-20/);
    await expect(page.locator("[data-record-status]")).toHaveAttribute("data-source-as-of", "2026-10-06");
    await expect(page.locator(".coding-hero-number")).toHaveCount(0);
    await expect(page.getByText(/Counts may overlap across platforms/)).toBeVisible();
  });

  test("github archive renders repositories from its snapshot", async ({ page }) => {
    const errors = watchForErrors(page);
    await page.goto("/github");

    await expect(page.getByRole("heading", { name: /Systems\s+in public/i })).toBeVisible();
    await expect(page.locator("[data-sync-status]").first()).toBeVisible();
    // The visual map is data-derived and links directly to each source repository.
    const constellation = page.getByRole("group", { name: /Public repositories grouped by GitHub primary language/i });
    await expect(constellation).toBeVisible();
    await expect(constellation.getByRole("link", { name: /Command-Argument-Passing-System/ })).toBeVisible();
    const caps = page.getByRole("list", { name: "Public GitHub repositories" })
      .getByRole("listitem")
      .filter({ has: page.getByRole("link", { name: /Command-Argument-Passing-System/ }) });
    await expect(caps).toContainText("TypeScript");
    await expect(caps.getByRole("link", { name: /Command-Argument-Passing-System/ })).toBeVisible();
    // Counts are derived from the snapshot, not stored separately.
      await expect(page.locator(".github-archive-count")).toHaveText("3");
    expect(errors, `unexpected browser errors:\n${errors.join("\n")}`).toEqual([]);
  });

  test("mobile keeps the repository map and exposes the readable source list", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/github");

    // Narrow screens expose a dedicated, readable source list.
    const list = page.locator("[data-mobile-repository-list]");
    await expect(list).toBeVisible();
    await expect(page.getByRole("group", { name: /Public repositories grouped by GitHub primary language/i })).toBeVisible();
    await expect(list.getByRole("link", { name: /Command-Argument-Passing-System/ })).toBeVisible();
    const heroBody = page.locator('[class*="heroBody"]');
    const layout = await heroBody.evaluate((element) => ({
      columns: getComputedStyle(element).gridTemplateColumns.trim().split(/\s+/).length,
      copy: element.children[0]?.getBoundingClientRect().toJSON(),
    }));
    expect(layout.columns).toBe(1);
    expect(layout.copy?.x).toBeLessThan(24);
    expect(layout.copy?.width).toBeGreaterThan(330);
    await page.setViewportSize({ width: 320, height: 568 });
    await expect(page.getByRole("heading", { level: 1, name: /Systems/ })).toBeVisible();
    await expect(heroBody).toHaveCSS("grid-template-columns", /320px|284px/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  });

  test("mobile coding records stay readable without a chart or horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/coding");
    await expect(page.getByRole("heading", { name: "CodeChef", exact: true })).toBeVisible();
    await expect(page.locator("svg[viewBox='0 0 1000 245']")).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  });

  test("about page renders", async ({ page }) => {
    await page.goto("/about");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.getByRole("main")).toHaveCount(1);
  });

  test("quick review exposes the profile, source links and honest print state", async ({ page }) => {
    const response = await page.goto("/quick-review");
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { name: /Karkala\s+Shiva Reddy\.?/ })).toBeVisible();
    await expect(page.getByRole("button", { name: "Print / Save as PDF" })).toBeVisible();
    await expect(page.getByText(/Use Print \/ Save to export this verified profile\./i)).toBeVisible();
    await expect(page.getByRole("link", { name: "View source" }).first()).toHaveAttribute("href", /^https:\/\/github\.com\/karkalashivareddy\//);
  });

  test("robots and sitemap do not publish an unverified host", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.ok()).toBeTruthy();
    expect(await robots.text()).not.toContain("Host:");
    expect(await robots.text()).not.toContain("sitemap.xml");
    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.ok()).toBeTruthy();
    expect(await sitemap.text()).not.toContain("shivareddy.dev");
  });

  test("contact page exposes the email and social links", async ({ page }) => {
    await page.goto("/contact");
    // Scoped to the page body: the primary nav also has a link labelled GitHub,
    // and this assertion is about the outbound profile links.
    await expect(
      page.locator('main a[href^="https://github.com/karkalashivareddy"]')
    ).toHaveCount(1);
    await expect(
      page.locator('main a[href^="https://www.linkedin.com/"]')
    ).toHaveCount(1);
  });

  test("every remaining route returns 200 with one h1", async ({ page }) => {
    for (const path of ["/systems", "/journey", "/learning", "/visual-lab"]) {
      const response = await page.goto(path);
      expect(response?.status(), `${path} should exist`).toBe(200);
      await expect(page.getByRole("heading", { level: 1 }), `${path} needs an h1`).toHaveCount(1);
    }
  });
});

test("CodeChef history labels its rating scale and draws when its chart enters view", async ({ page }) => {
  await page.goto("/coding");
  const chart = page.locator("section[aria-labelledby='trajectory-title'] figure");
  await expect(chart).toHaveAttribute("data-motion-ready", "true");
  await chart.scrollIntoViewIfNeeded();
  await expect(chart).toHaveAttribute("data-motion-active", "true");
  await expect(chart.locator("[aria-hidden='true'] span").nth(0)).toHaveText("1,500");
  await expect(chart.locator("[aria-hidden='true'] span").nth(3)).toHaveText("600");
  await expect(chart.locator("figcaption")).toContainText("CodeChef contest rating · points");
  await expect(chart.locator("svg polyline")).toHaveAttribute("pathLength", "1");
});

test.describe("responsive layout", () => {
  const VIEWPORTS = [
    { name: "narrow mobile", width: 320, height: 740 },
    { name: "mobile", width: 390, height: 844 },
    { name: "tablet", width: 768, height: 1024 },
    { name: "small desktop", width: 1024, height: 900 },
    { name: "desktop", width: 1440, height: 900 },
    { name: "wide desktop", width: 1920, height: 1080 },
  ];

  /**
   * The user-visible defect is a horizontal scrollbar, so that is what is
   * asserted. Measuring every element's box instead produced false positives:
   * decorative glow layers are intentionally wider than the viewport and are
   * clipped by an ancestor, so flagging them says nothing about the layout.
   */
  async function horizontalOverflow(page: import("@playwright/test").Page, path: string) {
    await page.goto(path);
    return page.evaluate(() => ({
      document: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      body: document.body.scrollWidth - document.documentElement.clientWidth,
    }));
  }

  for (const viewport of VIEWPORTS) {
    test(`no horizontal overflow on the projects index at ${viewport.name}`, async ({ page }) => {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      const result = await horizontalOverflow(page, "/projects");
      expect(result.document, `horizontal overflow at ${viewport.name}`).toBeLessThanOrEqual(1);
      expect(result.body, `body overflow at ${viewport.name}`).toBeLessThanOrEqual(1);
    });
  }

  test("case study stays readable on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/projects/command-argument-passing-system");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const result = await horizontalOverflow(page, "/projects/command-argument-passing-system");
    expect(result.document, "horizontal overflow on mobile case study").toBeLessThanOrEqual(1);
  });

  test("coding, home and quick review stay readable at mobile widths", async ({ page }) => {
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 844 });
      for (const path of ["/coding", "/", "/quick-review"]) {
      const result = await horizontalOverflow(page, path);
        expect(result.document, `horizontal overflow at ${width}px on ${path}`).toBeLessThanOrEqual(1);
      }
    }
  });
});

test.describe("accessibility basics", () => {
  test("every route exposes exactly one main landmark and one h1", async ({ page }) => {
    for (const path of [
      "/",
      "/projects",
      "/projects/command-argument-passing-system",
      "/coding",
      "/github",
      "/about",
      "/contact",
      "/quick-review",
    ]) {
      await page.goto(path);
      await expect(page.getByRole("main"), `${path} needs one main landmark`).toHaveCount(1);
      await expect(page.getByRole("heading", { level: 1 }), `${path} needs one h1`).toHaveCount(1);
    }
  });

  test("images declare alt text", async ({ page }) => {
    await page.goto("/");
    const missing = await page.evaluate(() =>
      Array.from(document.images)
        .filter((image) => !image.hasAttribute("alt"))
        .map((image) => image.getAttribute("src") ?? "(no src)")
    );
    expect(missing, "images without an alt attribute").toEqual([]);
  });

  test("mobile Forge copy contrasts with its light panel and the brand name matches its visible text", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const note = page.locator("#forge .ie-forge-note");
    await expect(note).toHaveCSS("background-color", "rgb(237, 232, 222)");
    await expect(note.locator("p").first()).toHaveCSS("color", "rgb(52, 51, 47)");
    await expect(page.getByRole("link", { name: "Shiva Reddy B.TECH CS home" })).toHaveCount(1);
  });

  test("the skip link is the first thing keyboard focus reaches", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const focused = await page.evaluate(() => {
      const el = document.activeElement;
      return { tag: el?.tagName ?? "", text: (el?.textContent ?? "").trim(), href: el?.getAttribute("href") };
    });
    expect(focused.tag).toBe("A");
    expect(focused.href).toBe("#main");
    expect(focused.text).toMatch(/skip/i);
  });

  test("hydration completes without warnings on data-driven routes", async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (message) => {
      const text = message.text();
      if (/hydrat|did not match|Minified React error #(418|423|425)/i.test(text)) problems.push(text);
    });
    page.on("pageerror", (error) => {
      if (/hydrat|Minified React error #(418|423|425)/i.test(error.message)) problems.push(error.message);
    });

    for (const path of ["/", "/coding", "/github"]) {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
    }
    expect(problems, `hydration problems:\n${problems.join("\n")}`).toEqual([]);
  });
});

/**
 * Contract check against the real upstream APIs.
 *
 * Opt-in because it depends on a third party and, for GitHub, on the
 * unauthenticated rate limit: `E2E_LIVE=1 npm run test:e2e`.
 */
test.describe("live upstream contract", () => {
  test.skip(
    process.env.E2E_LIVE !== "1",
    "set E2E_LIVE=1 to call the public APIs; skipped by default"
  );

  test("Codolio still answers with the shape the loader reads", async ({ request }) => {
    const response = await request.get("https://api.codolio.com/profile?userKey=2520030105");
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.status?.success).toBe(true);
    const profiles = body.data?.platformProfiles?.platformProfiles ?? [];
    expect(profiles.length).toBeGreaterThan(0);
    for (const profile of profiles) {
      expect(typeof profile.platform).toBe("string");
    }
  });

  test("GitHub still answers with the fields the archive renders", async ({ request }) => {
    const response = await request.get(
      "https://api.github.com/users/karkalashivareddy/repos?per_page=30&sort=pushed",
      { headers: { Accept: "application/vnd.github+json", "User-Agent": "portfolio" } }
    );
    expect(response.status()).toBe(200);
    const repos = await response.json();
    expect(Array.isArray(repos)).toBe(true);
    expect(repos.length).toBeGreaterThan(0);
    for (const repo of repos) {
      expect(repo.name).toBeTruthy();
      expect(repo.html_url).toContain("github.com");
    }
  });
});
