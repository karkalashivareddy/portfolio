# Hybrid 09 + 10 implementation ledger

**Current candidate:** final8, Next.js 16.5.3 local production build, 2026-12-22.  
**Preview:** `http://localhost:4353`  
**Status:** The approved hybrid visual, artwork, route, motion and accessibility work has current implementation evidence. Homepage Lighthouse score and frame-pacing targets remain unresolved; do not call this production-complete or owner-approved.

The approved master prompt and implementation pack remain the creative authority. The current route-by-route evidence, requirements matrix, test results, performance limitations, and exact remaining work are recorded in [FINAL_ACCEPTANCE_LEDGER.md](./FINAL_ACCEPTANCE_LEDGER.md).

## Current verified work

- The home and project archive do not mount the rejected public world renderer. `/studio-preview` and `/visual-lab` return 404. Source-backed project exhibits remain available in case studies.
- Seven project-specific premium concept-art sets are generated and integrated across the home, archive, and case-study pages. Desktop covers are 1400×875; dedicated mobile covers are 700×875. The mobile home hero is 780×600 and 47,662 bytes.
- Landscape parallax, crimson trail, LifeLink folio opening, seven project media motifs, reversible scrolling, reduced-motion alternatives, route transitions, and browser-history restoration have current Chromium evidence.
- The final8 full Playwright suite passed **73 tests**; **2 live-upstream contract checks** were skipped. The suite includes responsive behavior, keyboard focus, project exhibits, animation input modes, route behavior, security regressions, and retired-route checks.
- The final7 browser matrix covered **140 route/viewport combinations** at 320–1920 px with no overflow, header overlap, or broken images. Axe reported **0 violations across 40 scans**. Quick Review print verification passed.
- Final8 `npm run lint`, `npm run typecheck`, and `npm run build` passed; Next emitted 35 routes.

## Open acceptance gates

- Final8 Lighthouse medians: home desktop **68**, home mobile **67**, Quick Review **100**. Homepage targets are ≥90 desktop and ≥85 mobile. LCP is 0.81 s desktop and 2.14 s mobile; CLS is 0. The score failure is dominated by highly variable TBT and long tasks; final7/8 local traces include tasks marked “Unattributable” from about 0.6 s to 3.4 s.
- The final8 headless scroll probe measured desktop p95 72.2 ms and mobile p95 37.8 ms. These do not establish physical-device frame performance.
- Firefox, WebKit, physical-device, full manual WCAG/screen-reader, and public deployment checks have not been run.

## Immediate continuation

Profile the homepage on a controlled machine and separate host scheduling pauses from application long tasks; reduce attributable work before claiming the performance gates. Then repeat comparable Lighthouse and frame tests, and run cross-browser/manual assistive-technology checks. Keep final8 running at the local preview while that work continues.
