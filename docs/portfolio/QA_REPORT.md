# Production QA report

Date: 2026-12-17. Branch: `codex/invisible-engineer-portfolio`. Repository: `C:\Users\karka\portfolio`. Local production preview: `http://localhost:3211/`. No public deployment, merge, or push was performed.

## Latest verification

| Gate | Result | Evidence |
|---|---|---|
| `npm run lint` | PASS, exit 0 | ESLint after contrast/tap-target and scene-keyframe corrections. |
| `npm run typecheck` | PASS, exit 0 | `tsc --noEmit`. |
| `npm run build` | PASS, exit 0 | Next.js 16.5.3 production build; all 31 routes generated/compiled. |
| `npm run test:e2e` | PASS, 46 passed, 2 skipped, 0 failed | Chromium, 48 enumerated. Final rerun includes scene scroll/reverse checks, all eight chapters, BFS/Forge, history, reduced motion, responsive widths and case-study routes. Two live Codolio/GitHub checks are opt-in and skipped. |
| axe-core 4.13.0 | PASS, zero violations | 6 routes × desktop 1440×900 and mobile 390×844: `/`, `/quick-review`, `/projects`, CAPS case study, `/coding`, `/contact`. Axe reported 36–45 rule passes per route; manual WCAG review is still needed. |
| `npm audit --audit-level=low` | PASS, exit 0 | Full dependency tree: 0 reported vulnerabilities. |
| `git diff --check` | PASS | Only line-ending normalization notices; no whitespace errors. |
| Production renderer | PASS | Chromium reports `three-webgl`, scene `ready`, 17–41 draw calls, 26,356–55,376 triangles, no page/console errors in the capture run. Camera/object/keyframe values change across normalized progress and reverse scrolling is covered by E2E. |
| Browser captures | PASS, captured and visually inspected | Final production desktop/mobile progress 0/25/50/75/100; eight desktop and eight mobile chapter anchors; forward/reverse WebM. Renderer ready, changing camera/object state, 17–41 draw calls, 26,356–55,376 triangles, no capture errors. See `docs/design/full-journey/captures/` and `docs/portfolio/review/index.html`. |

## Independent visual critique and corrections

Poincare inspected actual production screenshots and sampled the walkthrough. Earlier issues included desktop rail/model overlap, hero/title and Origin text/model collisions, a mobile Beyond model over contact actions, and exhibit repetition. Corrections shifted/scaled the opening and Origin model, moved mobile Beyond below the contact actions, and moved desktop chapter navigation to a compact bottom strip. The latest independent review confirmed the strip clears the sculpture and copy in the opening and Origin, with no mobile regression. The core intentionally crops at the right viewport edge. User visual approval remains outstanding.

The current visuals are substantially beyond the earlier static version: full-bleed original procedural geometry, a persistent WebGL scene, PBR materials, synchronized camera/object transforms, responsive framing, readable HTML content, real route links and an eight-chapter sequence. However, this is still a procedural open-loop model rather than a polished artist-authored production asset; exhibit scenes remain primarily source-informed 2D diagrams and editorial composition. Do not describe the result as equivalent to the selected studio references or as user-approved.

## Accessibility scope and limits

The automated scan found and fixed insufficient contrast and undersized links in the listed routes and viewports. This is an automated subset, not a WCAG 2.2 AA conformance claim. Manual screen-reader testing, full keyboard/focus audit, zoom/reflow beyond the E2E checks, Firefox/WebKit, physical mobile device, WebGL context-loss hardware checks and motion perception review are not complete.

## Security, content and release limitations

`npm audit` is clear and existing protected admin/API functionality was retained, but no complete authorization, CSRF/origin, webhook-signature, abuse/rate-limit or secrets-penetration matrix was run in this pass. The two live upstream contract tests are skipped. No approved resume PDF or complete credential evidence set was found; the print-friendly Quick Review is the available résumé alternative. No unauthenticated public deployment has been verified.

## Release status

**PARTIAL / local review candidate, awaiting user visual approval.** The implementation, production build, automated regression suite and selected accessibility scan pass. The immersive route misses Lighthouse performance targets and has a large Three.js main-thread cost; manual accessibility/security/device testing, bespoke project exhibit assets and public deployment verification remain open. See `PERFORMANCE.md`, `STATE.md` and `RELEASE_CHECKLIST.md` for exact next work.

## 2026-12-18 continuation audit

After compact-screen scroll/layout changes, Architect sensor-slit geometry, global CSS dead-selector pruning, and a Coding mobile contrast correction, the latest `npm run lint`, `npm run typecheck`, and `npm run build` each exited 0 (34 routes). The current post-prune full production Playwright run immediately before the final CSS-module-only contrast correction completed **65 passed, 2 opt-in live upstream checks skipped, 0 failed**. A 13-route × 2-viewport axe-core 4.13.0 scan after the correction found **0 violations**; this remains an automated subset, not WCAG conformance.

The browser route sweep saved `.local-review/2026-12-18-route-pass/routes.json`: 13 routes at 1440×900 and 390×844 returned 200, had one main landmark, no horizontal document overflow and no captured page errors. These are first-viewport captures, not visual approval. McClintock and Bernoulli reviews refer to earlier screenshots; Bernoulli did not inspect the latest avatar or motion.

One current post-prune Lighthouse mobile-home run was usable: score 91, LCP 2,437ms, TBT 86ms, CLS 0. The second produced null score/TBT and third hit a DevTools protocol timeout during full-page screenshot capture. No valid median/worst, desktop or Quick Review results are available for the current CSS state. Performance is not passed; see the continuation entry in `PERFORMANCE.md`.
