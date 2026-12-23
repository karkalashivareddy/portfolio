# Implementation status — source of truth

Updated 2026-12-18 from the live local production build. This page complements `docs/design/ACCEPTANCE_MATRIX.md`; it does not replace browser verification.

Legend: **NOT STARTED**, **IN PROGRESS**, **IMPLEMENTED BUT UNVERIFIED**, **VERIFIED FUNCTIONALLY**, **VERIFIED VISUALLY**, **BLOCKED**, **OWNER REVIEW REQUIRED**.

| Area | Status | Implementation / evidence | Open defect |
|---|---|---|---|
| Original Architect identity | OWNER REVIEW REQUIRED | Generated concepts in `docs/design/visual-masters/`; procedural geometry in `components/experience/avatar/architect.ts`. | Still reads as a simple one-eyed robot/survey device at some angles; slit edit needs post-build visual validation; no authored GLB/rig. |
| Realtime desktop WebGL | VERIFIED FUNCTIONALLY | `studio-scene.ts`, `architect-world.ts`, `WorldRuntime.tsx`; renderer diagnostics, nonzero draw calls and normalized progress in E2E/captures. | Visual complexity/lighting/world authorship below brief. |
| Mobile/reduced motion | VERIFIED FUNCTIONALLY | Poster and semantic HTML, reduced-motion loop stop, mobile IntersectionObserver chapter state; E2E covers fallback. | Static mobile character; poster may be stale vs revised geometry; no real-device QA. |
| Camera and progress | VERIFIED FUNCTIONALLY | Shared normalized progression, camera keyframes/spline, actor/world transforms; reverse scroll test and prior recording. | Hand-offs remain section-like; no designed route transitions or authored Blender spline. |
| Eight chapter content | IMPLEMENTED BUT UNVERIFIED | `WorldHome.tsx`; all eight anchors, chapter progress captures. | Only some captures inspectable; some graphics are supporting DOM cards and same world persists without sufficiently developed set changes. |
| Interactive Logic/Forge | VERIFIED FUNCTIONALLY | BFS step/reset and deterministic inventory/retry outcomes, tests in `e2e/invisible-world.spec.ts` / `smoke.spec.ts`. | Not fully spatially integrated; Forge effect uses simple shards, not shader fracture. |
| Project exhibit graphics | IMPLEMENTED BUT UNVERIFIED | Seven Three.js scene variants, 3 stage controls, case-study poster, context/reduced motion. | Diagram-like box/node forms; repeated gallery frame; no visual acceptance. |
| Route coverage / data | VERIFIED FUNCTIONALLY | 13 pages × 2 sizes HTTP 200, one main, zero overflow/page errors in `.local-review/2026-12-18-route-pass/routes.json`; full E2E current build 65 passed, 2 opt-in skipped. | Fresh screenshot pass is first viewport only; not all internal interaction states reviewed. |
| Visual route quality | OWNER REVIEW REQUIRED | Current captures in `.local-review/2026-12-18-route-pass/`; prior full set in `docs/design/full-journey/captures/`. | Projects, case studies, Journey, Systems, Contact, Coding and GitHub need substantial art-direction correction. |
| Profile facts and data freshness | VERIFIED FUNCTIONALLY | `data/profile.ts`, `data/projects.ts`, `lib/codolio.ts`, `lib/github.ts`, `lib/store.ts`; freshness tests. | External handles/credential evidence should be rechecked before public release; no field-level data guarantee. |
| Admin/API hardening | IMPLEMENTED BUT UNVERIFIED | Changes in `app/api/**`, `lib/security.ts`, `analytics.ts`, `rate-limit.ts`; focused hardening tests passed in full suite. | Deployment proxy trust, edge body limits, configured webhook integration and distributed throttles remain. |
| Automated accessibility | VERIFIED FUNCTIONALLY | Current axe 4.13: 0 violations, 13 routes × desktop/mobile (`.local-review/axe-report.json`), after fixing one mobile Coding status contrast finding. | Automated subset only; manual keyboard/zoom/screenreader/device work not done. |
| Performance | IN PROGRESS | One usable current post-prune mobile-home run: Lighthouse 91, LCP 2437ms, TBT 86ms, CLS 0. A second run returned null score/TBT; third hit `PROTOCOL_TIMEOUT` during full-page screenshot. | Only one usable current run; no comparable median/worst or desktop/Quick Review results. Need adapt capture method and optimize remaining LCP/robustness. |
| Production build | VERIFIED FUNCTIONALLY | Current post-prune `npm run lint`, `npm run typecheck`, `npm run build` passed; 34 routes. | Build is a local candidate only. |
| Public deployment | BLOCKED | Local preview only at `http://localhost:3211/`. | No verified public deployment/auth approval in this task. |
| Owner visual acceptance | OWNER REVIEW REQUIRED | Owner has rejected earlier versions; current screenshot bundle available. | Do not self-certify or mark done. |

## Latest safe checkpoint

Current HEAD is unchanged at `017eebc`; worktree is dirty and preserved. Global CSS rollback copy: `.local-review/pre-prune-global.css`. Existing tracked-diff checkpoint: `.local-review/creative-recovery-checkpoint.patch`; it omits the full set of untracked assets. No commit or deployment was made.

## Immediate next actions

1. Fix Lighthouse full-page screenshot protocol timeout on the very tall immersive page while retaining real content; collect three comparable runs for `/` and `/quick-review` on mobile and desktop, preserve raw files and report median/worst.
2. Compare fresh screenshots of hero runtime (wait until canvas ready) against the actual poster/master; regenerate the poster from the current scene if accepted.
3. Prioritize avatar/environment silhouette, archive headline/gap, readable GitHub labels, continuous chapter/world work, and one complete project exhibit/case story.
4. Complete route-by-route visual critique, manual accessibility/security/device review, and full E2E after the contrast-only CSS change.
5. Complete release evidence; owner review remains separate.
