# Prioritized collaboration backlog

No Antigravity work is assigned yet. These are candidates for owner-approved isolated collaboration; Codex continues current integration work.

## P0 — release blockers

| ID | Task | State / dependency | Owner candidate | Acceptance evidence |
|---|---|---|---|---|
| P0-01 | Re-run axe on current CSS-pruned production build, fix any regressions | Ready; current build at `:3211` | Codex | 13 routes × desktop/mobile, report all violations and manual findings. |
| P0-02 | Repeat Lighthouse 3 cold runs per target route/device; profile after stylesheet reduction | Ready after E2E/axe to avoid contention | Codex | Raw JSON, median/worst score/LCP/TBT/CLS, trace and source diagnosis. |
| P0-03 | Make poster/model consistency correct; inspect runtime after `data-scene-status=ready` | Avatar slit geometry changed; poster is older capture | Codex owns integration; Antigravity may supply a model/visual candidate in isolated assets | Browser side-by-side with selected art target, regenerated desktop/mobile poster from accepted production scene. |
| P0-04 | Maintain whole-site route/function/security regression | 65 passed/2 skipped on current production build | Codex | Full suite after each shared integration, focused webhook/admin configured-secret tests, no secret exposure. |
| P0-05 | Public release state, domain, external credentials, résumé and profile claims | Permission/evidence-dependent, not implementation failure | Owner + Codex | Only verified host/credentials/approved résumé; no guessed links/claims. |

## P1 — creative implementation (critical path)

| ID | Task | Candidate | Safe scope / dependency | Acceptance |
|---|---|---|---|---|
| P1-01 | New Architect model study and actual mesh/rig candidate | Antigravity safe in isolated branch/new asset directory | New files only under `docs/design/antigravity/` and `public/assets/antigravity-draft/`; no current avatar/scene imports | 3 silhouette studies plus GLB/procedural source, materials, hierarchy, mobile/desktop renders, provenance and dimensions. Must not imply model exists until delivered. |
| P1-02 | One complete LifeLink exhibit art study | Antigravity safe | New image/geometry/source files in separate draft subtree; project facts from `data/projects.ts` and public source; no page component edits | Distinct sculpture and documented visual states, actual production browser proof after Codex integration; illustration visibly distinguished from app UI. |
| P1-03 | Independent critique of all current desktop/mobile screenshots | Antigravity independent review | Read-only screenshots/current paths; no changes | Scene-by-scene actionable findings and exact screenshot filenames; explicitly mark animation not reviewed unless recording inspected. |
| P1-04 | Project exhibit visual experiments for other projects | Parallel after P1-02 contract | New per-project asset files, no shared scene/runtime files | Distinct, factual exhibit visual targets and actual geometry prototypes. |
| P1-05 | Homepage and eight-chapter art direction | Codex owns shared story/camera contract; review input can parallelize | Must consume existing `VISUAL_CONTRACT.md`, motion spec and scene keyframe contracts | One continuous authored world, real camera/actor/background behavior, 8 reviewed chapters, forward/reverse/rapid scroll video. |
| P1-06 | Project archive + 10 case-study page redesign | Codex integration; an agent can design isolated page composition proposals | Do not edit `app/projects/page.tsx`, `ProjectDetail.tsx`, global CSS concurrently | Actual page masters and accurate screenshots/architecture/contributions/tests/limits per project. |
| P1-07 | Coding and GitHub exhibition art direction | Candidate independent proposals | Do not edit `CodingRouteLive.tsx`, `GitHubArchive.tsx`, their module CSS concurrently | Actual verified data, readable labels, no fake metrics, desktop/mobile browser review. |
| P1-08 | About/Journey/Learning/Systems/Contact art direction | Page-by-page isolated | Prefer new CSS modules and proposals only; integration by Codex | Each route uses original composition; credentials/facts evidence-linked. |
| P1-09 | Scene/route transitions, real load timing, fallback poster | Codex; depend on accepted art/model | Shared router/runtime conflict, no parallel modifications | Back/forward/direct route and error paths, no blank scene or forced delay. |

## P2 — refinement

- Responsive art at 320/375/390/430/768/1024/1280/1440/1920, landscape, touch and real-device spot checks.
- Detail polish, original iconography, social art, case-study captions and improved route review index.
- Optional performance enhancement only after the core experience has current comparable measurements; preserve scene quality.

## Critical path / estimates

Critical path: accept an original avatar/world asset → integrate with persistent scene → refine camera/8-chapter keyframes → produce one complete project exhibit/case study → extend the visual system across routes → performance/accessibility/security and complete browser QA → owner review. Independent asset studies, screenshot critique and route-specific content verification can run concurrently if branches/file ownership are isolated. The remaining scope is at least 1–2 focused workdays and may take longer; owner acceptance is not estimable. No exact elapsed-time estimate is possible from current telemetry.
