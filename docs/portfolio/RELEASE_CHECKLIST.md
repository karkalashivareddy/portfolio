# Release checklist and honest gate status

Date: 2026-12-17. Current state: **PARTIAL / local production review candidate**.

## PASS — verified

- Production build, lint, TypeScript and final Chromium E2E (46 passed, 2 opt-in live-upstream checks skipped; zero failed).
- Single persistent Three.js canvas initializes in production and reports real geometry, draw calls and camera/object/progress changes across all eight chapters; direct and reverse scroll coverage exists.
- Quick Review, project archive, featured case studies, BFS/Forge controls, mobile navigation, reduced motion, no-WebGL test path, responsive overflow tests and history/deep links are covered by the Chromium suite.
- Automated axe scan: no violations on the six sampled routes at 1440×900 and 390×844. This is not a full conformance audit.
- Full dependency audit reports zero vulnerabilities. `git diff --check` has no whitespace errors.
- No unverified public host or resume PDF is claimed. Existing admin/API paths were retained.

## OPEN — required before calling release complete

- Owner review/approval is still outstanding. The independent reviewer confirmed the final desktop chapter strip clears the core and copy, and mobile has no regression.
- Final axe scan was rerun after the desktop chapter-index placement: zero violations across six routes at 1440×900 and 390×844. Lighthouse was not rerun after final small scene-framing/CSS changes; the measured home performance remains below target.
- Home Lighthouse is below target: three-run mobile median 70 (worst 69), TBT median 2,394 ms; desktop median 70 (worst 68), TBT median 772 ms, with approximately 5.4 s CPU attributed to Three.js chunk. Diagnose/optimize without removing the real scene.
- Bespoke project-specific 3D exhibit assets and repeated exhibit rhythm are not fully realized; project art is authored HTML/CSS visualization, not authentic product UI screenshots.
- Manual accessibility, screen-reader, keyboard, WebGL context-loss, Firefox/WebKit, real-device GPU/frame-time/memory, full security/API authorization matrix, credential verification and live upstream contracts remain incomplete.
- No approved PDF resume was found. The print-friendly Quick Review is available.
- No public/unauthenticated deployment has been verified. Local URL is not recruiter-accessible from other devices unless they can reach the same machine/network.

## Not performed

- No push, merge, production deployment, public claim, or commit. The working tree was dirty before continuation; preserving it takes precedence over bundling unknown owner changes into a commit.

## Rollback

The original baseline SHA is `017eebcd7b648082fbb48c774b128543ae8c7f5b`; the continuation branch remains uncommitted. Preserve all current changes. To return to the baseline safely, use a separate checkout or restore only specifically reviewed paths; do not reset or discard the dirty worktree.
