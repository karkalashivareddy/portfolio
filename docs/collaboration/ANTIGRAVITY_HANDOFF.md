# Google Antigravity handoff — candidate tasks only

## Project

**THE INVISIBLE ENGINEER** is Karkala Shiva Reddy's factual engineering portfolio: “Beyond the interface. Beneath the surface.” The intended site is a coherent scroll-led digital world about the invisible layers of software. The current candidate is not accepted and remains incomplete. Do not start by rewriting the whole site or editing the active worktree.

## Creative direction and references

Current direction is the non-human computational survey sculpture **The Architect** and its precision-engineered world: porcelain/ivory, graphite, titanium, copper, controlled ember; architectural, tactile, sculptural, editorial. No Human/Machine duality, generic cute robot, torus/sphere mascot, conventional dashboard, game UI, generic gradient, or static image pretending to be interactive 3D.

References chosen by the owner: Lusion/Labs, Yogi Suria, Andrey Solin, Ashish Tewari, StringTune, Fiddle Digital, LightOrigins, Obsidian Assembly, Bruno Simon and Rauno. Actual access limits/observations are recorded in `docs/design/REFERENCE_ANALYSIS.md`; do not claim motion was inspected where capture stopped at an entry screen. Do not copy distinctive assets/layout/source.

## Current architecture

- Next.js App Router 16.5.3, React 19, TypeScript, Three.js 0.187, Tailwind 4, Playwright.
- One persistent/lazy Three.js renderer for the home route in `components/studio/studio-scene.ts`; chapter state and progress in `components/world/WorldRuntime.tsx`; authoring geometry in `components/experience/avatar/architect.ts` and `components/experience/world/architect-world.ts`.
- Eight HTML chapters (`components/world/WorldHome.tsx`), BFS and transactional conceptual demos, a project exhibit scene `components/projects/project-exhibit-3d-scene.ts`.
- Project data and status in `data/projects.ts` / `data/caseStudies.ts`; GitHub and Codolio freshness/fallback loaders in `lib/github.ts` and `lib/codolio.ts`.
- API/admin security implementation in `app/api/**`, `lib/security.ts`, `lib/analytics.ts`, `lib/rate-limit.ts`.
- Current production preview `http://localhost:3211/`; current branch `codex/invisible-engineer-portfolio`, HEAD `017eebc`; full working tree is uncommitted. 65 E2E passed and 2 opt-in upstream checks skipped on the latest current build.

## Existing assets / evidence

- Generated character master: `docs/design/visual-masters/architect-character-master.png`; concept studies in `docs/design/creative-recovery/studies/`.
- Actual procedural model is TypeScript geometry, not an imported GLB. Environment and optimized posters are in `public/assets/portfolio/architect/`.
- Desktop/mobile progress screenshots and prior video are in `docs/design/full-journey/captures/`; current production route screenshots are local-only under `.local-review/2026-12-18-route-pass/`.
- Current mobile layout/performance optimization reduced mobile chapter JS work in one Lighthouse run, but scores varied 74–90 and LCP 2.87–4.04s before the latest CSS trim. No post-trim metrics yet.
- Current art quality deficiencies: simple avatar, sparse background/architecture, conventional home chapter layout, diagrammatic project studies, generic timeline/contact, coding chart, truncated GitHub map labels. Owner rejected prior candidates.

## Safe candidate work

No task is assigned yet. If the owner approves Antigravity, the best low-conflict tasks are:

1. **Independent actual screenshot critique**: inspect `.local-review/2026-12-18-route-pass/` and reference docs; provide route, screenshot path, concrete mismatch and correction. Do not edit code. Do not claim motion review unless opening the actual walkthrough.
2. **Architect avatar model prototype**: produce three silhouette studies and a real GLB/procedural-source model in a new isolated draft directory. Include material/lighting states and hierarchy for inspection/assembly. Do not edit current `architect.ts` or import the model.
3. **LifeLink exhibit concept + actual geometry**: use documented public project facts; deliver a distinctive illustrative sculpture and interaction-state proposal in a new draft subtree. No fake product screenshot, patient/donor data or unsupported functionality.
4. After acceptance of those contracts, create other project-specific artwork as isolated assets.

## Current shared contracts / ownership

Codex retains all current production source, especially `app/globals.css`, `components/world/**`, `components/studio/**`, `components/experience/**`, shared layout, route components, data/security, package files and tests. See `FILE_OWNERSHIP.md`.

Allowed proposed write paths after owner approval: `docs/design/antigravity/**` and `public/assets/antigravity-draft/**` only. Use a separate branch/worktree populated with the current dirty state (tracked **and untracked**) after explicit coordination. HEAD-only checkout is insufficient because current implementation is uncommitted. No additional agent/worktree has been created.

## Required handoff artifact for an implementation

Deliver source model and authoring file, optimized geometry, texture/material provenance, dimensions, license, three-size render contact sheet, 360-degree and assembly/disassembly preview, motion state descriptions, memory/triangle estimates and fallback poster. Codex integration requires actual local production browser screenshots at target viewports, keyboard/reduced-motion fallback, no console/network errors, render diagnostics and independent critique. Design mockups alone do not count as delivered implementation.

## Do not

- Claim a GLB, screenshot, experience, agent run or performance result that does not exist.
- Edit the shared worktree, current runtime/global CSS, project data, lockfile or tests.
- change the creative direction, replace the Architect without a concrete comparison, or publish/deploy.
- treat Codex's work as accepted. Owner retains creative approval.
