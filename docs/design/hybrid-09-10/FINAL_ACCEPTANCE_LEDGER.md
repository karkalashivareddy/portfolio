# Hybrid 09 + 10 — Final Acceptance Ledger

**Candidate:** final8, local production build, 2026-12-22  
**Preview:** `http://localhost:4353`  
**Decision:** Creative and functional gates are implemented and browser-checked. The homepage performance score gate remains unresolved; this is not a production-complete sign-off.

## Acceptance matrix

| Requirement | Status | Current evidence | Remaining limitation |
|---|---|---|---|
| Hybrid editorial identity across public routes | Verified visually | final7 desktop/mobile contact sheets and full route screenshots; final8 full home and LifeLink captures | Independent review found no concrete screenshot-visible defect. Owner acceptance remains separate. |
| Seven project-specific premium covers | Implemented and verified visually | `public/assets/portfolio/hybrid-09-10/projects/ARTWORK_MANIFEST.json`; desktop 1400×875 and mobile 700×875 assets; project cards and cases captured | Artwork is labeled concept artwork and is not product UI/evidence. |
| Mobile hero artwork | Optimized and verified visually | final8 source `mobile-hero-cover.webp`, 780×600, 47,662 bytes; final8 mobile screenshot retains tree, hiker, ridge and path | Cross-browser and physical-device review not run. |
| Landscape parallax and chapter progression | Implemented and visually verified | final7 `motion/folio-0.png` through `folio-100.png`; walkthrough evidence records forward/reverse progress | Desktop frame pacing remains inconsistent in headless Chromium. |
| Crimson path and LifeLink folio transition | Implemented and visually verified | `motion/folio-25.png`, `folio-50.png`, `folio-75.png`, `folio-100.png`; independent review found no jump or clipping | The visual proof is Chromium-only. |
| Project-specific media interactions | Implemented and functionally verified | final8 full Playwright suite: 73 passed, 2 live-upstream checks skipped; all seven project motifs respond to hover and keyboard focus | No physical touch-device motion review. |
| Hover, route transition and back/forward restoration | Verified functionally | E2E suite; walkthrough records 0.18 s route transition and restored scroll; no browser errors | WebKit and Firefox history behavior not checked. |
| Reduced-motion behavior | Verified functionally | E2E reduced-motion checks; route and folio transforms disabled by media preference | No assistive-technology device testing. |
| Homepage and project archive redesign | Verified visually | final8 full homepage; final7 full projects archive and route sheets | No known concrete visual defect from current review. |
| LifeLink, LogInsight, CloudResilience, LLMQ, CAPS, PharmaStock, ForgeSense cases | Verified visually and functionally | final7 desktop/mobile route captures, latest full LifeLink; E2E route and media checks | Project illustrations are concept artwork; meaningful source-backed demonstrations remain labeled as such. |
| Hospital, DSA-2 and FWD case routes | Verified visually | final7 desktop/mobile route captures and all-route browser evidence | Their content is intentionally more restrained than the seven flagship case studies. |
| Coding, GitHub, About, Journey, Learning, Systems, Contact | Verified visually and functionally | final7 desktop/mobile route sheets/full captures, responsive matrix, E2E routes | No external-device or cross-browser review. GitHub repository names and source index are readable in current desktop capture. |
| Quick Review and print layout | Verified | Print evidence: `printMatches=true`, navigation hidden, 32 actions, 1440 px content width; PDF generated | Browser print proof only; physical printer output not checked. |
| Retired scene and diagnostics | Removed from public experience | final8 `/studio-preview` and `/visual-lab` return 404; 40-test suite asserts no old homepage renderer; studio CSS/fonts and route exceptions removed | Retired source history remains in version control; no rejected world renderer is mounted publicly. |
| Responsive layout | Verified on tested widths | 140 route/viewport cases at 320, 390, 720, 768, 1280, 1440 and 1920 px; no overflow, nav overlap, or broken image | Browser engine: Chromium only. |
| Automated accessibility | Verified subset | axe-core: 40 scans, 0 violations; E2E skip-link and landmark checks pass | Not a WCAG conformance claim. Manual screen-reader, zoom and full keyboard audit remain outstanding. |
| Lint, typecheck and production build | Verified | final8 `npm run lint`, `npm run typecheck`, `npm run build` passed; 35 routes emitted | None observed. |
| Homepage performance | **Unresolved** | final8 desktop Lighthouse scores 68/67/73 (median 68); mobile 66/67/68 (median 67). Desktop LCP 0.81 s, mobile 2.14 s, CLS 0. | Contract scores (desktop ≥90, mobile ≥85) not reached. TBT varies from 638–1,173 ms desktop and 2,829–7,159 ms mobile. Reprofile on a controlled device and reduce attributable app work. |
| Scroll frame pacing | Measured; gate unresolved | final8 headless Chromium probe: 120 frames per viewport, desktop p95 72.2 ms; mobile p95 37.8 ms | Probe ran on the shared local machine and does not represent a physical device. Desktop and mobile both showed frame samples above 33 ms; verify on representative hardware. |
| Quick Review performance | Verified | final8 Lighthouse scores 100/79/100 (median 100) | One run was an environmental outlier; scores are local Chromium only. |
| Cross-browser, physical-device, and public deployment | Not verified | Local production preview only | No WebKit/Firefox, physical-device, screen-reader, or public deployment run. |

## Page-by-page status

| Page | Status | Evidence |
|---|---|---|
| Homepage | Implemented; visually verified | final8 desktop/mobile full captures; final8 walkthrough recordings |
| Project archive | Implemented; visually verified | final7 desktop/mobile full captures; E2E confirms static artwork and no 3D renderer |
| LifeLink | Implemented; visually verified | final8 desktop full capture; source-backed interactive workflow/exhibit and scope labeling |
| LogInsight | Implemented; visually verified | final7 desktop/mobile full captures; interaction tested |
| CloudResilience | Implemented; visually verified | final7 desktop/mobile full captures; interaction tested |
| LLMQ | Implemented; visually verified | final7 desktop/mobile full captures; interaction tested |
| CAPS | Implemented; visually verified | final7 desktop/mobile full captures; interaction tested |
| PharmaStock | Implemented; visually verified | final7 desktop/mobile full captures; interaction tested |
| ForgeSense | Implemented; visually verified | final7 desktop/mobile full captures; interaction tested |
| Hospital Bed Management | Implemented; visually verified | final7 desktop/mobile captures; original ward artwork test passes |
| DSA-2 Java Projects | Implemented; visually verified | final7 desktop/mobile full captures and route test |
| FWD coursework | Implemented; visually verified | final7 desktop/mobile full captures and route test |
| Coding | Implemented; visually verified | final7 desktop/mobile capture and data freshness tests |
| GitHub | Implemented; visually verified | final7 desktop/mobile full captures and repository snapshot tests |
| About | Implemented; visually verified | final7 desktop/mobile full captures and route test |
| Journey | Implemented; visually verified | final7 desktop/mobile full captures and route test |
| Learning | Implemented; visually verified | final7 desktop/mobile full captures and route test |
| Systems | Implemented; visually verified | final7 desktop/mobile full captures and route test |
| Contact | Implemented; visually verified | final7 desktop/mobile full captures and contact-link test |
| Quick Review | Implemented; print and responsive checks pass | final7 desktop/mobile captures, print evidence/PDF, final8 Lighthouse triad |

## Current evidence paths

- Final8 captures: `.local-review/hybrid-09-10/verification-current/final8/`
- Final7 full public route captures and contact sheets: `.local-review/hybrid-09-10/verification-current/desktop/`, `mobile/`, and `*-route-contact-sheet.png`
- Motion state captures: `.local-review/hybrid-09-10/verification-current/motion/`
- Desktop/mobile scrolling walkthroughs: `.local-review/hybrid-09-10/verification-current/video/home-walkthrough-desktop.webm` and `home-walkthrough-mobile.webm`
- Responsive matrix: `.local-review/hybrid-09-10/verification-current/responsive-matrix.json`
- Accessibility report: `.local-review/hybrid-09-10/verification-current/accessibility/axe-report.json`
- Print evidence and PDF: `.local-review/hybrid-09-10/verification-current/print/`
- Lighthouse reports: `.local-review/hybrid-09-10/verification-current/performance/final8-*.json`

## Next corrective work

1. Profile the homepage in a controlled browser/device to separate attributable application long tasks from host scheduling noise; keep the score gate open until three comparable desktop and mobile runs reach contract targets.
2. Recheck desktop frame pacing on a representative device and profile any long task tied to the app chunk.
3. Repeat the acceptance run in Firefox/WebKit and with a screen reader/physical mobile device before making a full accessibility and compatibility claim.

## Living refinement checkpoint — Final13 (2026-12-22)

**Preview:** `http://localhost:4362` (local optimized production build, Next.js 16.5.3). This checkpoint preserves the approved Hybrid 09 + 10 identity. It does not supersede owner acceptance or close the performance gate.

| Gate | Final13 evidence | Status / limitation |
|---|---|---|
| Refinement references | All four pack PNGs inspected individually; pack instructions and corrections applied. Actual Final13 homepage capture compared against the living-hero board and prior approved visual. | Verified visually. Reference boards remain visual direction only; incorrect board labels are not used as project facts. |
| Recorded defects | CloudResilience `PROBLEM` has separate responsive columns; coding chart is paper/cobalt; GitHub atlas title aligns with the map; canopy sits below fixed nav; engineering banner now uses the paper/cobalt panel. | Verified in Final12 full-page captures and the relevant Final13 production homepage capture. |
| Artwork | Seven distinct project illustrations remain integrated in the homepage, archive and case studies. Manifest gives 1400×875 desktop and 700×875 portrait WebP renditions; individual files are about 45–234 KB. Every illustration is labeled concept art where shown; none is represented as product UI. | Verified by screenshot inspection and E2E. Source PNG masters are retained in `docs/design/hybrid-09-10/artwork-source/`. |
| Living landscape and folio | Scroll maps directly to `--hero-progress`, a 0–16 px vertical landscape shift, folio opening, crimson-path drawing and project-card reveals. Pause control stops ambient motion; reduced motion removes movement. | Verified in Final13 `motion-evidence.json`; desktop and mobile forward/reverse walks end at scrollY 0 with no captured browser errors. Ambient treatment is a restrained moving haze, not separately animated branches/leaves. |
| Project media motifs | Seven project artwork states support pointer hover and keyboard focus; representative paths follow project meanings rather than generic UI. | E2E passed. Mobile composition is art-directed portrait artwork; touch does not depend on hover. |
| Public routes | All 12 captured routes returned HTTP 200 at 1440 and 390 px in Final12; home also checked at 320 px and reduced motion. Final13 E2E rechecked routes, nav, history restoration, case content and project exhibits. | 73 E2E passed, 2 live-upstream checks skipped. Final12 all-route screenshots remain current for unchanged route layouts; Final13 has new full desktop/mobile home captures. |
| Accessibility and print | E2E landmark, heading, alt-text, keyboard skip-link, reduced-motion and Quick Review state checks passed. Prior 40 axe scans and print evidence remain recorded above. | Automated subset only. No new Final13 axe sweep or physical printer/screen-reader run. |
| Build quality | Final13 `npm run build` generated 35 routes; `npm run lint`, `npm run typecheck`, and `git diff --check` exited 0. | Verified on the current source. |
| Browser errors | Final13 desktop/mobile walk-throughs reported zero page errors; production E2E passed. | Chromium only; Firefox/WebKit and physical devices not run. |
| Performance | Two Lighthouse samples: desktop scores 62, 66 (LCP 823/829 ms; TBT 2261/1165 ms; CLS 0); mobile 60, 62 (LCP 2270/2270 ms; TBT 10878/6794 ms; CLS 0). | **Unresolved.** Below the existing score targets (desktop ≥90, mobile ≥85). Reports show a large unattributed main-thread portion, especially under mobile simulation, so the result is not a clean attribution to app code. Repeat on controlled hardware and profile the captured trace before signing off. |

### Final13 evidence paths

- Full desktop and mobile homepage: `.local-review/shiva-living-refinement-pack/verification-final13/desktop-home-full.png`, `mobile-home-full.png`
- Desktop and mobile scroll-through recordings: `.local-review/shiva-living-refinement-pack/verification-final13/motion/walkthrough-desktop.webm`, `walkthrough-mobile.webm`
- Scroll-state measurements: `.local-review/shiva-living-refinement-pack/verification-final13/motion-evidence.json`
- Lighthouse reports: `.local-review/shiva-living-refinement-pack/verification-final13/lighthouse-desktop.json`, `lighthouse-desktop-repeat.json`, `lighthouse-mobile.json`, `lighthouse-mobile-repeat.json`
- Final12 route captures and layout evidence: `.local-review/shiva-living-refinement-pack/verification-final12/`

### Remaining executable work

1. Resolve or isolate the Lighthouse performance score gap on controlled representative hardware; use trace attribution to distinguish app work from host scheduling.
2. Run a fresh all-route axe sweep against Final13 and record keyboard, print and page-transition evidence on current captures.
3. Review the same production build in Firefox/WebKit and on a physical mobile device before broad compatibility or accessibility claims.

## Final14 accessibility correction and current evidence (2026-12-22)

**Current preview:** `http://localhost:4364` (Final14 production build). Corrected the pause/resume button accessible name so it matches its visible text (`Pause scene` / `Resume scene`).

- `npm run build`, `npm run lint`, `npm run typecheck` and `git diff --check`: passed; the build emitted 35 routes.
- Full Final13 E2E suite immediately before the accessibility-only correction: 73 passed, 2 live-upstream checks skipped. Final14 follow-up: 3/3 scroll, mobile keyboard menu and reduced-motion checks passed.
- Final14 axe audit: 40 scans (20 public routes × desktop/mobile), 0 violations, 0 browser errors. Report: `.local-review/shiva-living-refinement-pack/verification-final13/axe-report-final14.json`.
- Final14 homepage full-page captures and fresh walkthroughs: `.local-review/shiva-living-refinement-pack/verification-final14/`. Both walk-throughs report HTTP 200, zero page errors, forward and reverse scroll checkpoints, and reverse end at scrollY 0.
- Final14 Lighthouse: desktop score 64, LCP 834 ms, TBT 1661 ms, CLS 0; mobile score 60, LCP 2261 ms, TBT 8644 ms, CLS 0. The mobile report attributes 7522 ms of long tasks as unattributable; named app/document tasks remain present, so this is a measured score failure and attribution remains inconclusive. Performance acceptance is **still open**.
- Unthrottled Final14 browser sample: DOMContentLoaded 733–1238 ms, load 745–1241 ms, LCP 612–1180 ms, CLS 0. Browser-reported main-window long tasks ranged 182–465 ms with unknown attribution. This is contextual lab evidence, not a replacement for the Lighthouse targets.

The only remaining measurable mandatory gate in this local run is performance attribution/score. Cross-browser and physical-device checks also remain unavailable in this Chromium-only environment.

## Final15 living-haze performance pass (2026-12-22)

**Current preview:** `http://localhost:4366` (Final15). Replaced animated gradient `background-position` with small composited-layer translation/opacity motion to reduce repeated paint while retaining the restrained atmosphere.

- Build and lint passed; 35 routes emitted. Fresh Final15 desktop/mobile full-page captures were visually inspected and show no composition or crop regression.
- Final15 motion walk-throughs: desktop and mobile HTTP 200, no page errors, deterministic hero progress 0→1, and both reverse walks returned to scrollY 0. Fresh video and state evidence are under `.local-review/shiva-living-refinement-pack/verification-final15/`.
- Final15 axe: 40 scans, 0 violations, 0 route errors. Final15 focused E2E: 3/3 scroll, mobile keyboard-menu and reduced-motion checks passed.
- Final15 Lighthouse: desktop 63 (LCP 834 ms, TBT 1719 ms, CLS 0); mobile 64 (LCP 2280 ms, TBT 5143 ms, CLS 0). The mobile report still marks 3856 ms of long tasks as unattributable. The performance target remains **unmet**; the CSS change preserved the visual treatment but does not establish a score-gate pass.
- Unthrottled Final15 sample: desktop LCP 448 ms, mobile 196 ms, CLS 0; window-level long tasks were 53–359 ms desktop and 81–93 ms mobile, with no attribution available. Treat this as one local sample, not comparable to Lighthouse simulation.

Latest performance reports are `.local-review/shiva-living-refinement-pack/verification-final15/lighthouse-desktop.json` and `lighthouse-mobile.json`. Continue with controlled-device trace attribution before any performance sign-off.

## Final16 continuation: living-art and performance review (2026-12-22)

**Current production review:** `http://localhost:4368` (isolated Next.js 16.5.3 build in `.next-hybrid-review-final16`). A temporary loopback HTTPS proxy at `https://127.0.0.1:4444` was used for Firefox/WebKit because the production `upgrade-insecure-requests` policy caused those engines to upgrade an HTTP-only localhost preview. No security header was removed from the candidate.

### Implemented and verified

- Reopened `01-Living-Hero.png` and compared it with the original `hero-landscape.webp`. The generated transparent canopy prototype (2172x724, RGBA, 1.49 MB) changed the branch structure and visibly doubled leaves when overlaid. It was moved out of `public`; the approved original composite remains in use. Evidence: `verification-final15/canopy-overlay.png` and `canopy-prototype.png`. This follows the specified safe fallback, but the requested independently moving canopy, wind-driven leaves and coordinated tree layers remain **unimplemented**; the current scene still has the original static tree with restrained haze/parallax.
- Corrected shared mobile navigation wrapping at 390 px and hid only the small education suffix below 360 px. Repositioned the scene pause control below wrapped hero actions at 320 px. Final16 Firefox/WebKit geometry checks show no brand/review/menu overlap or pause/action overlap.
- Final16 production build passed and emitted 35 routes. `npm run lint`, build-time TypeScript checking and `git diff --check` passed.
- Full Final16 Playwright suite: **73 passed, 2 live-upstream checks skipped**. It includes project media interactions, back/forward restoration, keyboard menu, reduced motion and responsive smoke coverage.
- Axe on Final16: **23 route/viewport scans, 0 violations** (17 desktop routes and 6 mobile routes).
- Firefox and WebKit (Playwright 1.65 browsers): all **17 public routes** checked at 1440 and 390 px and again at 320 px; route status, one main heading and horizontal overflow checks passed. Mobile menu and pause/resume passed after hydration. This is browser automation, not physical-device verification.
- Quick Review produced a 251,685-byte A4 PDF. Current desktop and mobile full-page captures and walkthroughs are under `.local-review/shiva-living-refinement-pack/verification-final16/captures/`.
- Fresh Final16 full-page screenshots of Projects, LifeLink, Coding, GitHub, About, Journey, Learning, Systems, Contact and Quick Review were inspected. The shared typography and cobalt/paper layout hold across the public routes; Journey distinguishes dated public artifacts from employment, Learning marks its five directions as active study, Systems links skills to evidence, and Quick Review stays lightweight and printable. No new alignment, contrast or overflow defect was found in these captures.
- Current recordings: `hero-state-desktop-18s.webm` (16.84 s), `hero-state-mobile-18s.webm` (16.12 s), `walkthrough-desktop.webm` (10.96 s), and `walkthrough-mobile.webm` (10.80 s). The stationary clips show the existing atmosphere over the **static** canopy; they do not demonstrate the requested moving-tree effect.

### Performance gate remains open

Three Lighthouse runs per form factor on Final16, using the same local production URL and settings:

| Form factor | Scores (median) | LCP (median) | TBT (median) | CLS |
|---|---:|---:|---:|---:|
| Desktop | 99, 95, 99 (**99**) | 800 ms | 68 ms | 0 |
| Mobile | 79, 82, 79 (**79**) | 2,152 ms | 769 ms | 0 |

The mobile score/TBT target is still missed. A fresh Final16 Lighthouse trace is `verification-final16/perf-trace-mobile-0.trace.json` (5.79 MB), with its DevTools log beside it. The report attributes about 833 ms to Script Evaluation and 821 ms to Style & Layout; the trace has a 114 ms Layout event affecting 458 objects, a 71 ms UpdateLayoutTree event, and a 76 ms EvaluateScript event in a shared Next/React chunk. Several 50–196 ms RunTask events have no source attribution. This does not establish a single application-owned cause.

The controlled interactive A/B from Final15 (motion implementation unchanged in Final16) measured p95 synthetic RAF intervals of 16.7–16.8 ms during repeated mobile scrolls. Pausing the haze or suppressing its CSS animation did not lower TaskDuration or style-recalculation time; reduced motion removed the scroll-driven script/style work. This suggests the haze is not the source of the mobile load TBT. These headless measurements do not establish physical-device smoothness.

An evidence-led `content-visibility:auto` trial was injected only in a separate local proxy treatment. Its mobile full-page capture left the Engineering/About sections blank and its desktop document height changed by 149 px between captures as skipped content rendered. The treatment was rejected and did not enter the production candidate; current document geometry and visible sections remain intact. Trial artifacts are in `verification-final16/`.

### Outstanding acceptance items

1. The independently moving canopy/leaf layers are not accepted; the only generated separation visibly duplicated branches. Keep the original composite until a clean, source-matched separation can be produced.
2. Mobile Lighthouse remains below the 85 score target and above the preferred 200 ms TBT. Continue trace attribution with representative hardware or a controlled Chrome performance profile before making a narrow implementation change.
3. Physical mobile and assistive-technology review remain outstanding. No public deployment has been tested, and owner visual acceptance is not recorded.

## Final17 source-matched leaf motion and production recheck (2026-12-22)

**Current production review:** `http://localhost:4370` (isolated Next.js 16.5.3 build in `.next-hybrid-review-final17`). The approved source landscapes remain the base art: `hero-landscape.webp` (1536x1024 desktop) and `mobile-hero-cover.webp` (780x600 mobile).

### Living-environment correction

- Rejected moving whole canopy cutouts: source-matched masks could reconstruct the neutral composite exactly, but moving the selected tip exposed an angular clipped silhouette. No canopy cutout or inpainted base is used in the shipped candidate.
- Added three tiny blue foliage sprites per source landscape. Their color mattes are sampled from the exact image pixels and keyed only within manually selected peripheral regions; the base desktop/mobile landscape, trunk, major branches, hiker, mountain and path stay untouched. The six lossless WebP sprites total **6,230 bytes**; desktop derivatives are 768x512 and mobile derivatives are 390x300 to match their render sizes.
- At rest the sprite layers are opacity zero, leaving the original art unchanged. Three independent CSS drift/rotation animations briefly reveal and carry the extracted leaf clusters away from the canopy. No new JavaScript renderer or continuous animation callback was added. Existing `IntersectionObserver` gating suspends the scene away from the hero; the pause button removes the active scene state; reduced motion leaves all three animation names at `none`.
- Chromium visual check at 1440px and 390px: no browser errors; three animations activate in the hero, and pause, offscreen and reduced-motion states stop them. Full-page Final17 desktop/mobile captures and 18-second stationary recordings are under `.local-review/shiva-living-refinement-pack/verification-final17/captures/`.
- **Limit:** the blue leaf clusters drift, but peripheral canopy branches do not bend. The main canopy and all branches remain static. This is the lightweight fallback; the full living-canopy requirement is still only partially met.

### Performance evidence

Final17 production Lighthouse, three sequential runs per form factor, same configuration family as the earlier local reports:

| Form factor | Scores (median; worst) | LCP (median; worst) | TBT (median; worst) | CLS |
|---|---:|---:|---:|---:|
| Desktop | 37 (36) | 3,869 ms (3,873 ms) | 1,800 ms (2,440 ms) | 0 |
| Mobile | 71 (69) | 2,152 ms (2,189 ms) | 1,608 ms (1,951 ms) | 0 |

These scores are below the 90 desktop / 85 mobile goals. The earlier Final16 triads were desktop 99 / mobile 79; same-day Final16 controls now fell to desktop 42 (LCP 3,796 ms, TBT 789 ms) and mobile 72 (LCP 2,155 ms, TBT 1,438 ms). This demonstrates severe host/run variability but does not excuse the failing Final17 results.

The Lighthouse Bottom-up-style attribution shows repeated unattributed long tasks (800-1,166 ms total per largest bucket), the route document (501-615 ms), shared React runtime `2lupcns_5azr-.js` (137-151 ms long tasks; 841-1,121 ms boot-up total), and Next route/error-boundary chunk `36gr0r9qfdtuk.js` (463-588 ms long tasks in 3 runs). A fresh Chrome DevTools Protocol Performance recording (`devtools-mobile.trace.json`) captured a 128.8 ms Layout affecting 470 objects and a 29.9 ms UpdateLayoutTree, with 68 ms EvaluateScript in the shared React chunk. Its CPU profile had about 43 ms sampled in Turbopack runtime and small totals in other named app/framework samples; much of Lighthouse TBT remains unattributed.

Controlled diagnostic A/B blocking all six leaf requests produced mobile score 71, LCP 2,145 ms, TBT 1,523 ms, CLS 0, within the normal-run spread. This does not support attributing the TBT gap to the new leaves. Earlier scene A/Bs likewise found that pausing the haze did not materially reduce task/style work; reduced motion removes the app's scroll-driven work. No speculative CSS or architecture optimization was retained.

### Final17 verification

- `npm run build`: passed, 35 routes emitted. `npm run typecheck` and `npm run lint`: passed without warnings.
- Full Playwright production suite on the rebuilt Final17 candidate: **73 passed, 2 live-upstream checks skipped** (4.1 minutes).
- Responsive browser state checks: Chromium at 1440px and 390px; leaf start, pause/resume, offscreen suspension and reduced motion verified; zero page/console errors. Full-page homepage screenshots visually reviewed.
- New stationary recordings: `tree-stationary-desktop.webm` and `tree-stationary-mobile.webm`; 18 seconds of stationary scene observation per viewport, with pause and reduced-motion screenshots alongside them.
- Current full-page screenshots: `homepage-desktop-full-final17.png` and `homepage-mobile-full-final17.png`.

### Remaining mandatory gates

1. Mobile Lighthouse median 71 and desktop median 37 fail the requested targets; the measurement host is currently inconsistent even on Final16. Run on the same controlled representative hardware/browser profile and isolate remaining attributed framework/document/layout work before any further code edit.
2. The exact-source leaf motion is a partial fallback; canopy branches and leaves still attached to them remain static. A clean movable branch mask was rejected because its shifted edge was visible.
3. Physical mobile and screen-reader checks remain open.

## Final17 source-matched canopy and controlled performance follow-up (2026-12-22)

**Current production review:** `http://localhost:4373`, an isolated Next.js 16.5.3 build in `.next-final17-motion-v2`. The protected Final16 and Final17 servers remain at `http://localhost:4368` and `http://localhost:4370`. Git HEAD at the start of this follow-up was `d5df75ddde866286399a43ff9f358448614066bf`; the worktree already contained broad uncommitted portfolio changes.

### Source-matched tree motion

- Reopened the approved `hero-landscape.webp` (1536×1024) and `mobile-hero-cover.webp` (780×600). A compact inverse displacement field now bends a peripheral terminal branch from a fixed inner attachment; its displacement returns smoothly to zero away from that cluster. The trunk and main branch structure remain stable. No canopy mask or doubled overlay is used.
- The neutral warp is pixel-identical to each decoded source before WebP encoding. The browser loads the animated full-scene source only while the hero is visible and motion is allowed; pause, offscreen suspension, hidden-tab state, and reduced motion switch back to the original static source.
- Current animated assets are 12-second WebP loops: desktop 476,174 bytes (24 authored frames; two identical adjacent frames coalesced to 22 encoded frames) and mobile 231,084 bytes (24 encoded frames). Total frame durations were read from the WebP RIFF chunks. Decoded frame-zero MAE against source is 0.93 (desktop) and 1.29 (mobile) from lossy encoding. Chromium confirmed the correct responsive file, no browser errors, and static restoration on pause/reduced motion. Offscreen scroll/restoration was checked at both widths.
- Visually reviewed comparisons: `.local-review/shiva-living-refinement-pack/verification-final17/tree-original-vs-refined-desktop.png` and `tree-original-vs-refined-mobile.png`. Twenty-second integrated stationary recordings: `tree-stationary-desktop-integrated-20s.webp` and `tree-stationary-mobile-integrated-20s.webp`. Paused/reduced screenshots sit beside them.
- Final full-page production captures at 1440×900 and 390×844: `homepage-desktop-canopy-final.png` and `homepage-mobile-canopy-final.png`. Both have no horizontal overflow and no page errors. A reduced-motion capture of the scoped-variable build compared pixel-identically with the prior candidate at both sizes.
- Firefox and WebKit smoke checks each covered 11 routes, one H1 per route, homepage motion, pause, mobile width and reduced motion with no page errors. WebKit required stripping only `upgrade-insecure-requests` from the loopback HTTP response during the test; production HTTPS behavior was not changed.
- Current-candidate Chromium scroll walkthroughs were recorded from the production preview: `walkthrough-desktop-final17-v2.webm` (1440?900) and `walkthrough-mobile-final17-v2.webm` (390?844). Each traversed the full homepage and reported zero page errors; these are automated browser recordings, not physical-device captures.

### Targeted scroll-runtime correction

- Performance traces showed repeated scroll-triggered `UpdateLayoutTree` and `Layout` work. The page wrote `--hero-progress` and `--folio-progress` on the root even though their consumers live under the hero and folio. The variables now live on those two chapter elements; this is not a forced-reflow fix because the scroll callback does not read geometry after these writes.
- On this host, the active-scroll trace summaries moved from 1,222 ms Layout / 878 ms UpdateLayoutTree before scoping to 820 ms / 500 ms after. The largest event moved from 485 ms Layout / 102 ms UpdateLayoutTree to 261 ms / 54 ms. These are diagnostic trace totals from separate runs and remain host-sensitive; they do not establish a Lighthouse pass.
- The regression test now waits for requested folio progress rather than sampling after a fixed 35 ms. This preserves a deterministic forward/reverse behavior assertion under variable frame scheduling.

### Controlled performance measurements and unresolved gate

- Environment: Lighthouse 13.9.1, Chrome 159, cold Lighthouse profiles, sequential runs; emulated Moto G Power 2022 user agent, CPU slowdown 4×, simulated RTT 150 ms / throughput 1638.4 Kbps; desktop viewport 1350×940 and mobile 412×823 at 1.75 device scale. No builds or benchmark runs overlapped. Before the first sequence the host showed 31.4%, 0%, 4.4% CPU samples and 5.1 GB free of 15.7 GB; before the last pair it showed 19%, 20.1%, 14.7% and 3.7 GB free, with 20 Chrome processes.
- Interleaved controls were Final16 → Final17 → Final16 → Final17. Desktop scores were Final16 59/41 and Final17 43/37; LCP ranged 3.77–4.54 s, TBT 144–2,627 ms, CLS 0. Mobile scores were Final16 66/75 and Final17 98/76; LCP ranged 2.12–2.13 s, TBT 558–3,936 ms, CLS 0. The controls are too variable for a stable distribution.
- The canopy build (two runs on the scoped-variable candidate, one per profile) measured desktop 37, LCP 4.612 s, TBT 1,932 ms, CLS 0; mobile 72, LCP 2.133 s, TBT 1,403 ms, CLS 0. These fail the 90/85 score and desktop LCP goals. A final three-run median was not established because identical controls swung widely; results are not field Core Web Vitals.
- Trace attribution still names the route document and shared React/Next chunks plus large unattributed work. The final evidence does not identify a safe additional hydration or architecture change. Performance remains **not accepted**; next execution requires a stable, reserved Chrome host or representative physical devices, then three sequential measurements per profile with interleaved controls.

### Final candidate verification

- Isolated production build emitted 35 routes. `npm run lint` and `npm run typecheck` pass. Full Playwright suite on the scoped-variable build: **73 passed, 2 live-upstream checks skipped**. Responsive route, navigation, keyboard, reduced-motion and print state checks passed; WebKit/Firefox smoke checks are above.
- Remaining limitations: local performance targets are unresolved under a noisy host; no physical-device review or manual screen-reader pass was available. The Final17 implementation is not marked production-complete while performance remains open.

## Final17-v2 release-candidate follow-up (2026-12-22)

- Protected the existing `.next-final17-motion-v2` candidate and its browser evidence. Git HEAD is unchanged at `d5df75ddde866286399a43ff9f358448614066bf`; the pre-existing worktree remains broadly dirty. A small SHA-256 checkpoint manifest is `.local-review/final17-v2-release-checkpoint.json`.
- The current preview remains `http://localhost:4373` (PID 19288). I stopped only the portfolio-owned Next servers on 4368, 4370 and 4372; their comparison build directories remain on disk. No user Chrome/Edge processes were terminated.
- Normal-speed 25 fps WebM captures: `tree-stationary-desktop-final17-v2-20s.webm` (22.76 s) and `tree-stationary-mobile-final17-v2-20s.webm` (19.56 s). Mobile playback shows gentle attached-foliage movement without a conspicuous jump. Desktop movement is substantially subtler at page scale; at 4 fps still sampling, the image updates every 0.5 s (two equal desktop frames coalesced), but the per-step displacement is small and no gross stutter is apparent.
- The current animation?s WebP RIFF frames already use local update rectangles after the initial source frame: desktop 22 encoded frames, 12 s total; mobile 24 frames, 12 s. The first full RGBA source canvas is approximately 6.29 MB desktop / 1.87 MB mobile; later rectangles are substantially smaller. These are decoded-pixel estimates, not measured retained browser memory.
- A 24-frame Q84 crop prototype reduced file bytes from 476,174 to 352,962 desktop and from 231,084 to 199,330 mobile. Browser overlay alignment produced a visible mobile rectangular patch, so the crop was rejected. A 48-frame Q80 cropped prototype was still larger than the current assets (584 KB desktop / 342 KB mobile versus 476 KB / 231 KB) and had no clear normal-scale visual advantage. No prototype entered `public` or the production build.
- Existing post-scope Chrome trace summaries include ImageDecode totals of 93.3 ms (motion) and 76.7 ms (static) across the whole page, with 39 and 35 decode events respectively. The static treatment was applied after initial navigation, and the trace includes other images; this does not isolate canopy decode cost or quantify animation CPU. No browser-level decoded-memory measurement was obtained.
- After retiring the old preview servers, the host still sampled at 26.3% mean CPU, 4,199 MB available RAM and 24 Chrome/Edge processes (2,514 MB combined working set); zero headless browser processes were present. The remaining browser processes were left untouched. No Lighthouse run was made because these conditions do not provide a stable basis for the requested performance gate.
- The current code remains the already verified candidate: 35-route production build, lint/typecheck pass, Chromium E2E 73 passed and 2 live-upstream skips, plus prior Firefox/WebKit 11-route smoke. This follow-up made no application-source changes. Performance targets, physical-device review and manual screen-reader review remain open.
- The reproducible stable-host procedure is `.local-review/run-final17-stable-benchmarks.ps1`. It pins Chrome 159.0.8154.110 and Lighthouse 13.9.1, requires zero existing Chrome/Edge processes and a five-sample CPU mean below 15%, verifies `http://localhost:4373/`, then runs three sequential desktop/mobile pairs and saves raw JSON plus traces. Its PowerShell syntax was parsed successfully; it was not run on this host because the preflight would fail.
