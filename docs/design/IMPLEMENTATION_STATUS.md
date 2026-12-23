# Implementation status — 2026-12-17

## Current state

The primary `/` route contains one persistent Three.js 0.187.0 WebGL scene, original procedural BufferGeometry groups, physically based materials and camera/object/light keyframes driven by native document scroll. Eight semantic chapters and direct chapter links remain usable independently of WebGL. The local production server is `http://localhost:3211/`; no public deployment, push, merge, PR or owner acceptance is claimed.

## Requirement evidence

| Requirement | Current state | Evidence and limitation |
|---|---|---|
| Opening composition and practical links | Implemented; screenshot reviewed | Full viewport canvas; title, identity, education, Explore and Quick Review are semantic HTML. One previous capture lacked the initial GL frame; fresh production capture and screenshots are being used. |
| Persistent original 3D core | Verified functionally in Chromium | `components/studio/studio-scene.ts`; procedural ribs, internal paths, shell panels, copper channels, PBR response and generated room environment. This is not a Blender-authored or exported GLB model. |
| Scroll camera/object transformation | Verified in Chromium | Normalized scroll diagnostics record camera/object rotations, group spread, shell separation, draw calls and triangles. Five desktop/mobile progress captures and real scroll recording are stored in the review package. |
| Eight narrative chapters | Implemented; screenshot review in progress | `components/world/WorldHome.tsx`; active chapter, sticky/mobile index, forward/reverse native scrolling. Exhibits remain source-informed HTML/CSS diagrams, not individual 3D artifacts. |
| Logic and Forge | Implemented; E2E verified | BFS order/reset and conceptual stock/retry outcomes are deterministic, readable and explicitly qualified. They are not claims about executing a live database. |
| Profile, data and project facts | Source-backed in typed modules | `data/profile.ts`, `data/projects.ts`, existing GitHub/Codolio freshness loaders and linked case studies; no approved PDF or credential evidence was found. |
| Secondary routes | Implemented and production-route checked | Quick Review, project index/case studies, coding, GitHub, about, journey, learning, systems and contact. Review screenshots and route results are local evidence. |
| Reduced motion and no-WebGL path | Implemented; automated smoke checks pass | HTML controls and poster remain; E2E tests pause/reduced-motion and unsupported-WebGL behavior. Manual screen-reader review remains open. |
| Dependency security | `npm audit` clean | 0 advisories on 2026-12-17. This does not replace a full admin/API authorization review. |
| Build and tests | Current run recorded in `docs/portfolio/QA_REPORT.md` | Latest production lint/typecheck/build and Playwright results are recorded there; two opt-in upstream checks may be skipped. Chromium only. |

## Visual limits and pending gates

The core is recognizable as an asymmetric open assembly, but still reads as interlocking ribs from some angles and has no authored texture maps. The shared 3D object does not turn into project-specific physical exhibits; the archive/case-study diagrams are editorial evidence illustrations. The exhibition retains several alternating rows. A fresh independent critique is pending. The measured Lighthouse mobile performance previously scored 69 with a 2.82s TBT; Three.js chunk evaluation dominated the profile. See `docs/portfolio/PERFORMANCE.md` for the newest run and next action. Physical-device GPU/memory, Firefox/WebKit, axe/screen-reader, and manual WCAG review have not been completed.

This is a substantial local implementation, not a studio-level visual match or a complete release. Do not claim user approval or public accessibility.

## Latest focused correction — 2026-12-19 (v85)

- Fresh isolated production build: `.next-review-v85`; preview: `http://localhost:3326/`.
- Corrected mobile Origin fallback layering and repositioned the live procedural model below chapter copy; mobile Origin's large gallery cutaways are hidden to protect contrast.
- Reframed the desktop Origin camera and reduced coding-terrain vertical exaggeration to stop the tallest form touching the heading.
- Browser evidence: `.local-review/creative-recovery/2026-12-19/v85/` (`desktop-hero.png`, `desktop-origin.png`, `desktop-coding.png`, `mobile-hero.png`, `mobile-origin.png`, `mobile-coding.png`, `results.json`). v85 Chromium results report renderer ready, fallback hidden, zero page errors and no horizontal overflow at 390px.
- Production build completed (34 routes); focused ESLint and `tsc --noEmit` passed. This pass did not rerun full Playwright, Lighthouse, frame-time, accessibility or security audits.
- Still incomplete: original character identity is not owner-approved; hero remains text with sculpture; eight-chapter continuity and route-by-route creative fidelity remain open; project artwork is illustrative rather than application evidence; performance targets are not verified. Status remains **IN PROGRESS / OWNER REVIEW REQUIRED**, not complete.
