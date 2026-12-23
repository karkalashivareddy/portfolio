# Fast execution plan — 2026-12-19

This plan prioritizes a small number of independent, inspectable work lanes. The production site remains a local candidate until the mandatory creative and engineering gates pass.

| Lane | Owner | Status | Next deliverable | Acceptance evidence |
|---|---|---|---|---|
| Architect geometry | Lead (initial candidate authored in parallel by Pascal) | IN PROGRESS | V11 is integrated; improve actual state articulation and render in v27 | v25/v26 frames; v27 production motion capture pending; retain V10 rollback |
| Studio readiness and portrait composition | Lead | IMPLEMENTED, VERIFYING | Wait for compiled scene/first ready render before poster handoff; compact portrait copy spacing | v24 production captures for loading/ready at 1440×900 and 390×844; no errors/overflow |
| Secondary route legibility | Wegener (Systems CSS), integrated | IMPLEMENTED, VERIFYING | Keep system nodes readable over relationship paths | Fresh 390px and 320px production screenshots |
| Case-study rhythm | Zeno (ProjectDetail CSS), integrated | IMPLEMENTED, VERIFYING | Fresh LifeLink case-study desktop/mobile review remains needed | v23 captures; current route sweep in v26; content remains factual |
| Integration QA | Lead | IN PROGRESS | Build v27; capture post-agent routes and actual forward/reverse scene; full current-build Playwright | v26 focused suite + v26 route sweep; v27 build and screenshot evidence pending |
| Full creative expansion | Lead + bounded agents after geometry gate | NOT STARTED | Correct shared scene, then distinct chapter/project exhibits and supporting-route compositions | Acceptance matrix rows move only with actual browser evidence |

## Fast-mode checkpoint — 2026-12-19

The immediate bottleneck was repeated documentation/review without correcting the largest observed defects, plus a mobile Lighthouse regression from synchronous Three.js scene initialization. The current v26 production evidence gives desktop home median performance 100 / TBT 14ms, Quick Review desktop 100 / TBT 2ms, but mobile home median performance 57 / LCP 2,769ms / TBT 2,085ms. The largest audited task is 1,309ms in the shared scene chunk.

| Lane | Owner | Status | Next action | Evidence |
|---|---|---|---|---|
| Avatar articulation | Lead | IMPLEMENTED IN SOURCE, v27 BUILDING | Inspect actual progression and tune amplitude only from captured frames | `architect-design-v11.ts`; v27 production capture pending |
| Projects archive hierarchy | Noether, CSS-only | IMPLEMENTED, POST-CHANGE SCREENSHOT CAPTURED | Reinspect both screenshots; integrate only if hierarchy stays legible | `.local-review/projects-css-desktop.png`, `projects-css-mobile.png` |
| GitHub spacing and labels | Popper, CSS-only | IMPLEMENTED, POST-CHANGE SCREENSHOT PENDING | Capture built v27 desktop/mobile pages | `components/github/GitHubArchive.module.css` |
| Mobile startup performance | Lead | P0 OPEN | Replace mobile's full heavyweight scene initialization with a separately composed, chapter-reactive lightweight scene treatment; retain full realtime desktop scene | v26 Lighthouse JSON + 1,309ms scene-chunk long task; rerun three cold mobile builds |
| Full experience quality | Lead | OPEN | Correct avatar/environment fidelity, bespoke exhibits and every route from fresh captures | v26 screenshots + independent critique; owner review still required |
| Final QA | Lead | PENDING | Build, full Playwright, responsive screenshots, reduced motion, accessibility, security and route evidence after source is frozen | No current v27 evidence yet |

## Execution order

1. Finish current v24 verification while the avatar candidate is being authored.
2. Integrate V11 only if it is a clear silhouette/material improvement; capture a fresh production candidate and retain V10 rollback.
3. Run a critique-and-correction pass on the eight chapter states and project exhibition. Fix scene composition/root geometry before adding decorative effects.
4. Extend the accepted composition rules to every route; keep coding/GitHub facts and project evidence source-backed.
5. Run comparable final production performance, accessibility, security, and full end-to-end checks; record remaining failures honestly.

Current candidate: v26 at `http://127.0.0.1:3257/`. v27 build includes the source changes above. Preserve port 3211 and all existing user changes. Never report the goal complete while any mandatory visual, performance or route gate is open.

## Stop conditions

Do not mark the portfolio complete while the character/environment remain visually inadequate, project exhibits are generic, route redesign is incomplete, or performance/accessibility/security gates are unverified. Owner creative acceptance is separate from internal verification. No public deployment, push, or merge is authorized by this plan.
