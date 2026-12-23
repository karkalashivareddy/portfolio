> **Active direction update — 2026-12-22:** the approved Hybrid 09 + 10 contract and current Final17 evidence supersede older visual and acceptance rows below. The current ledger is docs/design/hybrid-09-10/FINAL_ACCEPTANCE_LEDGER.md; older VERIFIED rows are historical, not proof of current release readiness.

## Final16 acceptance update (2026-12-22)

| Requirement | Final16 result | Evidence / remaining limitation |
|---|---|---|
| Hybrid visual identity and responsive routes | Verified in Chromium, Firefox and WebKit at checked desktop/mobile widths; 320 px public routes also pass overflow checks | `.local-review/shiva-living-refinement-pack/verification-final16/`; owner visual approval remains separate |
| Living tree, canopy and leaves | **Not accepted** | Generated cutout doubled/mismatched branches; original composite retained. Haze/parallax remain; canopy and leaf motion are still missing |
| Full production regression | 73 passed, 2 upstream checks skipped | Final16 Playwright E2E run |
| Automated accessibility | 23 axe scans, 0 violations | Manual screen-reader and physical-device checks remain |
| Quick Review print | A4 PDF generated | Physical printer output not checked |
| Performance: desktop | Median score 99, LCP 0.80 s, TBT 68 ms, CLS 0 | Three Final16 Lighthouse runs |
| Performance: mobile | **Not accepted**: median score 79; TBT 769 ms | LCP 2.15 s, CLS 0. Fresh trace contains 114 ms Layout/458 dirty objects and several unattributed RunTasks; no safe targeted fix identified yet |
| Motion walkthrough evidence | Forward/reverse walkthrough videos recorded; p95 synthetic RAF 16.7–16.8 ms in the earlier controlled A/B | Stationary clips are 16.12–16.84 s but show a static canopy with haze, not the requested living tree |

## Final17 acceptance update (2026-12-22)

| Requirement | Final17 result | Evidence / remaining limitation |
|---|---|---|
| Preserve approved Hybrid visual/layout | Verified; no page redesign. Desktop/mobile full-page captures visually reviewed. | `.local-review/shiva-living-refinement-pack/verification-final17/captures/` |
| Source-matched living environment | Partial fallback: three tiny cobalt source-derived leaf clusters drift; original desktop/mobile landscape, trunk and major branches are untouched. | Browser checks at 1440/390; 18-second stationary recordings; pause/offscreen/reduced-motion stop. Attached canopy branches remain static, so the full canopy requirement is open. |
| Performance: desktop | **Not accepted:** median 37, worst 36; LCP median 3.869 s, worst 3.873 s; TBT median 1,800 ms, worst 2,440 ms; CLS 0. | Three sequential Final17 Lighthouse reports. Same-day Final16 also collapsed to score 42, indicating strong host variability; the failing Final17 scores still stand. |
| Performance: mobile | **Not accepted:** median 71, worst 69; LCP median 2.152 s, worst 2.189 s; TBT median 1,608 ms, worst 1,951 ms; CLS 0. | Three sequential Final17 Lighthouse reports. Blocking leaf downloads measured 71 / 2.145 s / 1.523 s / 0, so leaves do not explain the TBT gap. |
| DevTools profiling | Initial layout and shared framework work identified; unattributed work remains. | `devtools-mobile.trace.json`: Layout 128.8 ms/470 objects, UpdateLayoutTree 29.9 ms, EvaluateScript 68 ms. Lighthouse long-task attribution includes route document, React/Next chunks and a large unattributed portion. |
| Production regression | 73 passed, 2 live-upstream checks skipped. Build, lint and typecheck passed. | Final17 rebuilt candidate, full Playwright E2E suite. |
| Interactive motion and errors | Verified at desktop/mobile Chromium; pause/resume, offscreen suspension and reduced motion work; zero page/console errors. | `verification-final17/captures/` includes final full-page screenshots and stationary recordings. |
| Cross-browser / assistive technology | Final16 Firefox/WebKit route checks remain historical; no new Final17 Firefox/WebKit or manual screen-reader pass. | Recheck browser matrix and manual assistive technology after the performance and creative gates are resolved. |
