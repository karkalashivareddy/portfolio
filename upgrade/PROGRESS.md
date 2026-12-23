# Living Mountain implementation progress

Updated: 2026-12-23

## Current phase

End-to-end portfolio motion and artwork pass. The user expanded the initial hero request to the full site and added Katia Smet, Baptiste Bouault, and Eightythree Design as motion and quality references. Their latest direction is to inspect real scroll behavior and detailed art/motion at desktop and mobile sizes.

## Implemented

- Shared `Scene` engine: visibility gating, pointer depth, global pause, hidden-tab handling, and reduced-motion support.
- Shared motion provider and visible motion control; mobile menu has 48 px rows, Escape handling, focus trap, focus restoration, and staggered entry.
- Home identity hero and unique paintings for home notebook/contact, LifeLink, LogInsight, and CloudResilience.
- New distinct watercolour scene plates for the projects bridge, contact dawn, About, Journey, skills map/spring, Learning/grove, Coding, GitHub, and 404.
- Section and page-specific painted motifs and interaction work across the 10 case-study routes, project filters, coding record, GitHub listing, Quick Review, footer, and personal routes.
- Recorded and watched home scroll walkthroughs at 1440x900 and 390x844. Saved under `.local-review/final-recordings/`.
- Captured a 36-entry route matrix (18 public routes at desktop and mobile) from the current production build. All routes returned the expected status (200, with the intentional unknown route returning 404), had no browser page errors, broken images, or horizontal overflow at 1440/390.
- Verified mobile menu focus/escape behavior and 48 px destination rows, manual pause/resume, and system reduced-motion state in Chromium.

## Reference direction applied

- Katia Smet: clear editorial project sequencing and distinct project presentation.
- Baptiste Bouault: explicit motion control, layered explanation, visible proof and case-study paths.
- Eightythree Design: section-by-section scroll narrative with named destinations and a readable non-WebGL path.

These are pacing and interaction references only; no third-party code, imagery, layout, or copy was reused.

## Verification evidence

- Current production build: `.next-review-final`, served locally at `http://127.0.0.1:3032` during review.
- Home recordings: `.local-review/final-recordings/home-scroll-desktop-1440x900.webm` and `.local-review/final-recordings/home-scroll-mobile-390x844.webm`.
- Full responsive route report and screenshots: `.local-review/living-mountain-final/routes-report.json` and `.local-review/living-mountain-final/`.
- Interaction report: terminal output from `.local-review/living-mountain-final/interactions.cjs`; result: Escape restores focus, 10 rows are 48 px, pause/resume switch state, reduced motion starts paused.
- `npm run lint`, `npm run typecheck`, and production build passed after the implementation changes in the current review checkpoint.
- Earlier full Playwright run reached all 85 tests: 53 pass markers, 30 failure markers, and 2 live-upstream checks skipped; the runner hung during shutdown without its final summary. The landmark-count defect was fixed, and its targeted assertion now passes. The full suite still needs a clean run; several previous failures used retired canvas and art-exhibit selectors.

## Open requirements and limitations

## Integrated correction checkpoint — 2026-12-23

- Removed the negative overlap between the Home proof strip and LifeLink feature. The crimson bridge now draws in the reserved gap after the proof items, and the featured card follows the shared desktop/mobile grid.
- Added a restrained view-timeline chapter entrance to page sections. Content stays visible if timelines are unsupported, motion is paused, or reduced motion is enabled. Section labels draw their ink rule as they enter.
- Tightened the shared Scene CSS cascade so offscreen ambient layers remain paused even when a later animation shorthand applies. The checked state reports a visible scene as running and an offscreen scene as paused.
- Updated the Coding painting and separate climber layer; the climber visibly ascends the stairway over 13 seconds on desktop and mobile. Reworked contest chart positions from recorded month dates while keeping platform records and date caveats.
- Refined the shared footer ridge/sapling and Quick Review reading path in this checkpoint, with print and reduced-motion behavior retained.
- Added Next.js 16's `data-scroll-behavior="smooth"` document attribute after checking the installed guidance.
- Production build `.next-review-final2` succeeded. `http://localhost:3032` now serves that build.
- Rechecked 15 public routes, including five flagship case studies, at 1440 px, 720 px, 390 px, and 320 px: all returned 200 with no browser page errors or horizontal overflow. Home and Quick Review were visually checked at 320 px. Full report: `.local-review/correction-pass/final-smoke-report.json`.
- Verified Pause stops ambient motion and chapter reveals, reduced motion removes the chapter animation, and offscreen Scene layers pause. Recorded and reviewed the final Home scroll and Coding ascent at both viewport sizes. Videos: `.local-review/correction-pass/home-desktop-scroll.webm`, `home-mobile-scroll.webm`, `coding-desktop-ascent.webm`, and `coding-mobile-ascent.webm`. Measurements and image/error checks: `recording-report.json`.
- Visually reviewed the updated Home proof-to-LifeLink gap and Coding climber at 0, 4, 8, 12, and 14 seconds on desktop and mobile. No layout shift or broken image was observed in these captures.
- Corrected Coding and GitHub nested `<main>` elements, leaving the shared layout as the only main landmark. The focused Playwright landmark test now passes for all eight listed public routes. All eight responsive E2E checks passed across 320, 390, 768, 1024, 1440, and 1920 px.
- Added six actual top-to-bottom, 10-second scroll recordings at both 1440×900 and 390×844 for Projects, About, Contact, Coding, GitHub, and LifeLink. Each report records start scroll 0, arrival at the page bottom, response 200, no browser page errors, no broken images, and no horizontal overflow. Report: `.local-review/correction-pass/route-recording-report.json`.

- User acceptance is not recorded. Do not call the portfolio complete.
- Detailed aligned transparent moving-part layers are not available for most generated watercolour plates. Current non-hero art is mostly composed of flattened paintings with CSS/SVG motion overlays. See `upgrade/ASSETS_NEEDED.md`; the supplied tree is the only fully layered scene.
- The four bespoke secondary project motifs (LLMQ gate/curves, CAPS tokens/pipe, PharmaStock FEFO batch, ForgeSense synthetic signal) are still inline SVG overlays rather than separate original painted layers.
- Per-route 10-second recordings now cover Home, Projects, About, Contact, Coding, GitHub, and LifeLink at desktop and mobile sizes. Other individual sections/routes still need motion review recordings.
- No 200% art-edge review, physical touch-device review, manual screen-reader pass, owner-laptop 60 fps trace, or current full E2E suite pass is recorded. Existing design acceptance history reports mobile performance and full living-canopy motion as open gates.
- The 320 px route sweep and 720 px CSS viewport equivalent to 1440 px at 200% zoom passed with no horizontal overflow; Home and Quick Review were visually inspected at 320 px. A 42-check Chromium, Firefox, and WebKit sweep passed across seven representative routes at 1440 px and 390 px. Full report: `.local-review/correction-pass/browser-sweep-report.json`. The local browser check strips HSTS from intercepted responses so WebKit uses the HTTP-only preview; site security headers remain unchanged.

## Next executable task

The latest complete Playwright run finished with 54 passed, 29 failed, and 2 live-upstream checks skipped. Most failures still assert retired canvases, old exhibit controls, old GitHub constellation markup, or old platform selectors; those assertions need replacement with checks for the current artwork, pause control, project interactions, searchable repository list, dated platform cards, and chart. The existing responsive and single-main landmark subsets pass. First inspect each failure trace, fix any actual interaction/accessibility regression, then update tests that only encode superseded markup and rerun the suite. The Coding chart now settles when global Pause is active, the document is hidden, or reduced motion is requested. Production build `.next-review-final4` succeeded and is served at `http://localhost:3032`. Lint and TypeScript checks passed, and the focused browser check confirmed chart animation off with the global Pause control and reduced motion.

After the suite, keep recording and reviewing the remaining chapter scrolls and capture three visible weaknesses plus fixes per chapter. Current route scroll recordings cover Home, Projects, About, Contact, Coding, GitHub, and LifeLink at desktop and mobile sizes. The 320 px layout, 720 px 200% equivalent, pause/reduced-motion checks, and 42 representative Chromium/Firefox/WebKit checks passed. Owner-laptop 60 fps, physical touch, screen-reader review, 200% art-edge inspection, a green current E2E run, and owner acceptance remain open gates.
