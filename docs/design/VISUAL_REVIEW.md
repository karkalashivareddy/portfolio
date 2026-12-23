# Visual Review — Current Integrated Route

## Review protocol

Production Chromium at 1440×900 and 390×844: wait for WebGL ready and fonts, set normalized scroll progress, capture fixed states, inspect at display size, then review forward/reverse scrolling. Final captures are in `docs/design/full-journey/captures/`; temporary browser artifacts are in ignored `.local-review/full-journey/`.

## Iteration notes

### Owner-feedback corrections — 2026-12-19, production candidate v69

- Built and reviewed at `http://localhost:3310/`; screenshots and forward/reverse recording are in `.local-review/creative-recovery/2026-12-19/v69/`.
- Removed the hard placards from Forge, Invisible World and Evolution. Invisible World now uses semantic copy over the shared scene with open layer controls; Forge uses a soft light falloff for the heading and unboxed experiment; Evolution no longer puts its introduction in a cream rectangle. Mobile Forge copy is brighter against its warm scene. These changes were inspected in actual desktop and 390×844 production screenshots.
- The Architect remains procedural and not owner-approved. The v11 split shell is narrower and has visible copper/titanium inlay paths, but it still reads as a mechanical shell walker, not a finished authored character. Current posters still reference v64, so the fallback artwork has not caught up with the v69 live geometry.
- All eight desktop chapters and eight mobile chapter anchors were captured; active chapter/progress matched targets, mobile overflow was false, and browser error collection was empty. Forward/reverse scroll video is `v69/homepage-scroll-forward-reverse.webm`. This verifies the run and capture, not studio-level motion quality.
- `/projects`, `/coding`, and `/contact` production screenshots were captured with no horizontal overflow. The project art remains illustrative; Coding is a readable activity graph; Contact uses generated architectural artwork. These routes still need owner review and the rest of the route set has not been recaptured in this pass.
- Remaining visible defects for the next pass: improve the avatar's silhouette and mobility; refine mobile scene/text overlap; replace stale v64 posters after inspecting a current model render; and continue improving navigation and the complete route set. Status: **OWNER REVIEW REQUIRED**, not accepted.

1. Initial integration displayed the model too centrally over detailed copy at the Invisible World and Exhibition chapters. Scene keyframes moved the core toward the right field in dense chapters and reduced its scale through the exhibition. Mobile framing keeps the model visible as a small right-side form at later chapters.
2. The phone chapter strip initially ran out of horizontal space. It now shows all eight numeric anchors plus a pause icon with an accessible text name; the Quick Review link remains in the hero CTA and primary menu.
3. `/github` overflowed by 18px at 390px because the decorative fixed background field exceeded the viewport. `overflow-x: clip` was added; the route sweep now reports zero overflow.
4. At equalized progress, a visual section heading could enter the viewport before the previous section's index label changed. Active chapter selection now shifts when the next chapter reaches the upper visual band; the chapter anchor capture shows the updated state.
5. The captured p=100 frame used the browser document bottom and clipped the final heading. Capture now aligns to the final chapter start. This corrects the review harness, not page content.

## Actual visual observations

- Opening: clear hierarchy and recognizably present custom geometry with two split structural ribs and copper channels. Text and links are immediately accessible. The silhouette is not yet as intricately modeled as the concept references; it can still read as a looped frame from some angles.
- Origin/Logic: warm gallery tone and large editorial type create a clear scene change. At the sampled 25% state the actual BFS input appeared below fold, consistent with document flow. The chapter index updates across direct scene anchors.
- Invisible World: copy is source-specific to CAPS and states the one-child boundary. Desktop object is in a right-side field. Mobile has no decorative labels in the content layer, and the 3D object stays secondary to readable copy.
- Exhibition: source diagrams are original HTML/CSS visualizations, not project screenshots. The core recedes and the project summaries remain readable. At an arbitrary scroll midpoint, a heading may be above the viewport because the sections are long; direct section anchors remain available.
- Secondary routes: fixed production captures showed four individual case-study pages, project archive, coding, GitHub, about, journey, learning, systems, contact and Quick Review. Case-study hero composition combines project-specific system diagram with technical copy; revealed case-study stages require settled viewport observation.
- Quick Review: one-screen identity and print-profile option, project list/source links follow in document flow. No PDF is claimed.

## Independent critique status

Poincare inspected the current production captures after two correction rounds. The reviewer identified the desktop vertical chapter rail crossing the sculpture. The rail was moved to a compact bottom-right horizontal index; a fresh review confirmed that it clears the sculpture and copy on desktop and shows no mobile regression. The sculptural silhouette still crops at the right viewport edge by design. This is an independent critique, not owner approval. The explicit user visual approval gate remains open.

## Limitations / open visual work

The world has custom procedural meshes and actual scroll-synchronized camera/keyframes, but no authored Blender model, exported GLB, architectural room mesh, project-specific 3D exhibit mesh, hand-authored camera spline, shader fracture effect or mobile GPU benchmark. Two main loop ribs can look like a frame/arc in profile. These are visible compromises from the requested studio-level art direction; no prose should conceal them. Lighthouse, axe, screen reader, Firefox/WebKit and physical device visual checks are separate gates.

## Creative recovery review — 2026-12-18

The owner rejected the candidate's creative quality. That is the governing visual status; passing browser tests do not override it.

- A new viewport capture is `.local-review/production-home-desktop-viewport.png`. It shows a full-viewport architectural plate and live scene, but the character still reads as a large faceted shell with an eye-like central ring, and the name overlaps the object. The image was captured before the latest avatar-geometry edit, so that edit is not visually verified yet.
- The built-in image generator produced three new character silhouettes; the contact sheet is `docs/design/creative-recovery/studies/architect-character-contact-sheet.png`. The low asymmetric shell with articulated manipulator (right study) is selected as a model reference, not a finished asset.
- Independent project-scene critique found seven exhibits share a centered gallery frame, dark floor and sparse nodes/boxes; project identity changes mostly by palette. These 3D scenes are functional diagrams, not yet distinct exhibition sculptures.
- Independent route-capture critique found old captures affected by entry-transition overlays and flagged mobile chapter/object overlap. Removing the global transformed entry wrapper fixed the mobile startup/LCP regression, but a new full visual pass is still required after that change.
- Homepage exhibition artwork was circularly clipped. CSS has now removed the circular crop, expanded the scene field and alternated the second/fourth visual positions. This source change has not yet been rebuilt or inspected in a browser.

Current correction queue: inspect a fresh desktop and mobile hero after the new procedural cassette, verify the automatic poster-to-WebGL handoff after its 2.2-second progressive-init delay, recapture all eight chapter states, then redesign and inspect project archive and case-study transitions. Keep `OWNER REVIEW REQUIRED` until the owner accepts the actual running experience.

## Production screenshot review — 2026-12-18

- Actual browser evidence: `.local-review/recovery-final-pass/home-desktop.png` (1440 × 900), `home-mobile.png` (390 × 844), and `home-exhibition-desktop.png` (1440 × 900), captured from the production build at `http://localhost:3211/` with no browser errors.
- Resolved in this pass: mobile now uses a full-viewport illustration fallback; the desktop project exhibit is viewport-wide; project geometry moved to the open side of the project copy; the project copy backdrop is less opaque.
- Still visibly deficient: the procedural Architect is not yet a distinctive, convincingly modeled character; the LifeLink exhibit reads as a sparse node/edge diagram; the homepage remains text-led and chapter-to-chapter art direction is incomplete. These captures are not owner-approved and do not pass the creative acceptance gate.

## Sticky-world correction and route audit — 2026-12-18

- A deterministic five-state production capture revealed the `/studio-preview` sticky scene was not sticky: `.studio-sticky-world` moved out of view as scroll advanced, leaving black frames at 50–100%. The cause was the scoped body `overflow-x:hidden`, which computed to `overflow-y:auto` and created an unintended scroll container. Changing the scoped horizontal overflow to `clip` restores viewport pinning. The corrected run reports sticky and stage bounds `[0,0,1440,900]` at 0/25/50/75/100%, changing camera/object values, 59–132 draw calls, 21,322–29,820 triangles, and zero browser page errors. See `.local-review/studio-progress-current/progress-*.png` and the latest `.webm` in that directory.
- The five frames now remain visible, but design critique still fails: the Origin composition has the lower body close to the frame edge; the avatar still reads as stacked geometry and a straight arm rather than a finished authored character; the Architecture composition uses floating rectangular shards. This prototype is technically repaired, not creatively accepted.
- A production route sweep captured `/projects`, one LifeLink case study, `/coding`, `/github`, `/about`, `/journey`, `/learning`, `/systems`, `/contact`, and `/quick-review` at 1440×900; the selected routes also have 390×844 captures in `.local-review/route-gallery-current/`. The sweep reported no page errors. Screenshots confirm several pages still use sparse diagrams, metric-first coding presentation, editorial repository index, and limited project-specific imagery.
- The About motif was changed from a dial that visually suggested an eye into an architectural body cutaway with an articulated arm and counterweight. Its post-change production screenshot is in the route gallery; this motif is still vector artwork, not the shared live 3D character.
- The GitHub route was revised in a separate agent pass; inspect before/after at `.local-review/github-rework/`. The revised desktop/mobile route is improved, yet the repository labels are small and the overall page remains an editorial archive. A project-archive pass is still running.
- One full Playwright run was interrupted after the build directory was replaced concurrently by an agent build; Next reported a missing client manifest for `/learning`. Those partial results are invalid as a final suite run. The focused graphics suite had 17/17 pass before this race; rerun the complete suite only after all builds finish.

Current acceptance remains **PARTIAL / OWNER REVIEW REQUIRED**. Do not promote these changes as a finished creative recovery.

## Production route capture and correction — 2026-12-18

- Rebuilt production screenshots for the secondary-route gallery at `.local-review/route-gallery-current/`; the capture script completed with no browser errors. The GitHub hero map now uses the full unframed field and more vertical spacing; source node labels expose more of each repository name. The actual screenshot (`homegithub-desktop.png`) is clearer and more integrated, but the archive still reads as an editorial heading plus a compact data map, with unused space and no strong spatial interaction. This is a limited correction, not completion of the GitHub route's creative redesign.
- Fixed duplicated `<main>` landmarks caused by route components nesting their own main inside the shared layout landmark. About, Contact, Journey, Learning and Systems now use neutral route wrappers; only the shared shell defines `<main>`. Focused production E2E navigation/landmark checks pass after the correction.
- The fresh route screenshots do not establish creative acceptance. The homepage avatar/environment, project-specific exhibit quality, Coding page, project archive, case-study evidence, motion pacing and immersive performance remain below the owner's stated target. The full current-build Playwright run is still in progress; no result is claimed here.


## Creative recovery production pass ? 2026-12-18 (latest)

- The current production browser capture is `.local-review/latest-routes/home-desktop.png` and `home-mobile.png`. At desktop, the central character is larger and closer to the title, and the homepage still has a real persistent Three.js scene. The visible silhouette remains an angular single-aperture head, thin manipulators and polygonal torso; the independent reviewer still judged it a crude generic robot rather than a finished, distinctive sculpture. The artistic acceptance gate remains failed.
- Mobile uses the 600x900 portrait crop derived from a screenshot of the actual current WebGL canvas. It preserves identity and the avatar, but is static on compact screens by design, occupies the lower hero, and remains less atmospheric than a purpose-built mobile realtime composition.
- The Projects hero now mounts a decorative, non-focusable LifeLink realtime exhibit against the ivory background instead of the faint SVG alone. `.local-review/route-gallery-current/homeprojects-desktop.png` shows the brighter network object and `capture-route-gallery.mjs` reported no browser errors. It still reads as an object diagram with a large editorial title; the project archive and per-project art direction remain below the requested studio-level quality.
- Latest automated axe sweep: `.local-review/axe-report.json`, 13 routes ? 2 viewports, 0 violations. Manual assistive-technology, zoom/reflow, physical-device, Firefox and WebKit checks remain unverified.
- Latest full deterministic Playwright run on the immediately prior presentation build: 65 passed, 2 live-upstream checks skipped. Latest focused run after the archive hero change: 11 passed (seven case-study exhibits, reduced motion, simulated WebGL loss, compact mode and studio scene scrubbing). A complete suite rerun after the newest archive hero change is still required.
- A previous 3-run desktop Lighthouse sample on this candidate varied: scores 99, 100, 76; TBT 81ms, 1.5ms, 558ms; LCP 409ms, 378ms, 572ms; CLS 0.003 each. These were affected by concurrent review/test workload and are not final release measurements. An isolated comparable final set is being collected.

## Candidate visual review - v15, 2026-12-18

- Browser evidence: `.local-review/creative-recovery/2026-12-18-final-pass/v15-desktop.png`, `v15-mobile.png`, and `v15-logic.png`; isolated candidate at `http://localhost:3212/`, Chromium, reduced-motion set to `no-preference`, scene status `ready`.
- Diagnostics at the captured opening: 52 draw calls, 4,944 triangles, camera `0.00,0.75,8.20`; mobile: 52 calls, 4,944 triangles, camera `0.00,2.05,8.20`; Logic at progress `0.296`: 69 calls, 9,792 triangles. No page or console errors were observed. These are scene diagnostics, not performance measurements.
- Visual failure: the new swept mantle reads as a large letter S; its straight, extended probe also reads toy-like. Do not accept this geometry. A revision is in progress to make the mantle a compact layered architectural curl and articulate the instrument around the body.
- Visual failure: Logic retained the copper request path across the copy and showed unrelated stage geometry. The request path and portal are now gated during Logic; that correction still needs a fresh capture.
- Improvement observed: the reduced desktop floor illumination and compact mobile scale give the composition more separation and the mobile actions no longer collide with the object. The pre-WebGL/reduced-motion poster is still v14 and depicts obsolete geometry; replace only after a corrected scene is captured.
- Status: **IN PROGRESS / NOT VISUALLY VERIFIED AFTER LATEST EDITS / OWNER REVIEW REQUIRED**. The hero remains below the specified creative bar.

## Creative recovery iteration v17-v19 — 2026-12-19

- Actual candidate screenshots are saved under `.local-review/creative-recovery/2026-12-18-final-pass/` as `v17-*`, `v18-*`, and `v19-*`. Candidate runs at `http://localhost:3212/` used Chromium and reported HTTP 200, scene readiness on desktop, no page errors, and no horizontal overflow at 390px.
- Independent visual review of v17: **FAIL**. The reviewer found the environment empty and flat, the character too vertical and cage-like, mobile character too small, Origin geometry crossing copy, Logic still split between DOM and 3D, and materials insufficiently finished. This was a real screenshot review and is not an owner acceptance.
- v18 removed the broad diagonal graphite wall and gated west-side structures and the copper route away from Origin copy. The new Origin frame still has nearby planes and lines competing with the text; it needs another visual pass.
- v19 moved the 3D BFS topology toward the accessible SVG trace and changed node arrangement to match the tree orientation. The actual desktop frame shows the 3D nodes closer to the SVG but still offset above it. The v19 mobile capture sequence timed out waiting for scene readiness, so mobile behavior remains unverified after the latest graph repositioning.
- The Projects archive title now scales to fit `Coordination` as a whole word and visible separator glyphs render correctly. The desktop archive still uses an illustrative diagram as its hero poster until the lazy realtime exhibit reports ready; the new CSS result is visible in `v18-projects-desktop.png`, but not yet verified after waiting for the canvas state.
- A new original 1536x1024 Architect concept render is `docs/design/creative-recovery/studies/architect-v2-horizontal-kinetic-study.png`. It depicts a low forward-swept porcelain/titanium kinetic sculpture. It is concept art only; it is not a 3D model and is not used as application evidence.
- The selected code-authored avatar has not yet reached the concept silhouette. The next model correction is in progress. The current poster assets still show older geometry and must not be promoted as final.
- Technical diagnostics (draw calls and triangles) and HTTP/no-error results establish renderer and route behavior only. No current frame-rate, Lighthouse, accessibility, or complete route results are claimed by this visual iteration.

Current next actions: integrate the revised avatar only after browser inspection; adjust and visually verify Origin composition; align the desktop 3D BFS nodes with the SVG and ensure no actor overlap on mobile; capture the live project exhibit after `data-ready=true`; then regenerate same-scene desktop/mobile posters and record the full forward/reverse journey. All creative gates remain open.

## 2026-12-19 corrective browser iteration

- Replaced the active studio avatar call with the V6 upright folded-shell procedural geometry (`components/experience/avatar/architect-design-v6.ts`). The actual desktop/mobile captures are `.local-review/architect-v5-preview/hero-desktop.png` and `hero-mobile.png` from Chromium on `http://localhost:3212/`; diagnostic `render=verified`, scene ready and zero console/page errors. This is functional evidence, not visual acceptance.
- Reframed the opening around the portfolio title and moved the character toward the scene center. The captures show improved title/scene integration and a now-complete desktop silhouette. Remaining visual defects: the character still reads as an angular mechanical walker with two sail-like shells; shell/core material detail remains coarse; the environment is dominated by repeated monumental slabs; the desktop composition is still visually weighted toward large left typography and central character. Mobile still has compact character scale and limited portrait stage depth, though headline overlap was reduced in the follow-up frame.
- Screenshot-only independent critique (Linnaeus; supplied the fresh journey frames) remains a **FAIL**: Logic was overexposed with the character pushed out of frame; the 50% handoff is crowded; 75% catches clipped/overlapping projects; Beyond retains a disconnected environment. This reviewer did not inspect motion.
- The first scene diagnostics identified an incompatible BufferGeometry merge call; compatible attribute/index layouts are now bucketed separately. Current dev browser verification reports no console errors. After V6 integration the hero reports 182 draw calls and 36,714 triangles; mesh batching is being added within articulated pivot groups and remains to be measured.
- A cold headless dev trace recorded an approximately 2,033 ms long task. Instrumented V6 construction measured 1,182.8 ms total, including 1,034.7 ms in synchronous RoomEnvironment PMREM generation and 685.1 ms in first render (these overlapping times are not additive). Removing IBL reduced scene-construction time to 187.6 ms but made the real scene visibly too dark, so that experiment was rejected. A zero-sigma PMREM and avatar batching are being tested; no production performance target is verified.
- The new three-silhouette study is `docs/design/studio-preview/architect-study-v1.png` with criteria in `architect-study-v1.md`. It is concept artwork only. The center silhouette informs V6; the current model is still visibly different and not owner-approved.
- Live reference browser captures from this day are in `.local-review/reference-browser/`. StringTune's scroll frame showed a materially detailed diagonal object crossing oversized type; Lusion, Yogi and Andrey remained in loading/entry states during the headless capture window. Their deeper camera choreography is not claimed as directly observed.

Next: complete V6 batch profiling and zero-sigma visual review; fix portrait framing; capture all journey states after the latest scene edit; correct the Logic, transition and exhibit compositions from current reviewer findings; inspect the full route set against current screenshots. Owner acceptance remains required.
## Current visual recheck — 2026-12-19

- Fresh eight-chapter Chromium capture from `http://localhost:3211/` is in `.local-review/full-journey/`; the accompanying forward/reverse walkthrough is `.local-review/full-journey/be8b432c9b25ba8a7de15c59978df7c0.webm`. Desktop reports `three-webgl`, ready at all five normalized states, changing camera/object transforms, 0 page/console errors. Mobile reports the intended static poster fallback, not a moving 3D scene.
- Direct inspection of 1440×900 frames confirms the canvas and story progress, but does **not** pass visual acceptance: the Architect remains a wide angular mechanical instrument; Logic still layers geometry across a large editorial section; the Exhibition anchor opens on heading/actor before project artwork appears; Beyond shows a split text/object composition rather than one continuous horizon. The 390×844 Logic frame has no live scene and a large quiet field before the accessible graph. These are active defects, not accepted limitations.
- Independent V8 critique (Maxwell; 1440×900 and 390×844 studio-preview captures) confirms the current vertical silhouette is an improvement over V7, but the supports spread too wide, the inspection arm is hard to distinguish, shell tips read as fins, and the core lacks a distinct structural rhythm. A geometry-only correction is in progress; its visual verification is pending.
- Independent archive and coding CSS passes were visually checked at 1440×900 and 390×844. Archive evidence: `.local-review/projects-agent-review/`; coding before/after: `.local-review/coding-agent-review/`. They improve spacing and chart placement, but the archive remains illustration-led and the coding route remains a restrained bar chart, not a full creative exhibition.
- LifeLink case-study exhibit was checked at 1440×900 and 390×844 in `.local-review/lifelink-ready/`: desktop initialized `three-webgl`, `data-ready=true`, stage control advanced 0→1, mobile selected the poster, and no browser errors were recorded. Its network drawing remains simplified and the mobile case-study page remains primarily editorial.
- Focused exhibit regression suite: `e2e/project-exhibits.spec.ts`, 10 passed. This verifies the demo behavior, not creative quality.

Current decision: **OWNER REVIEW REQUIRED / NOT ACCEPTED**. Complete the avatar correction and capture it again, replace the mismatched mobile poster only after inspecting a composition derived from the accepted current model, correct the Logic/Exhibition/mobile pacing defects, then repeat route and motion review. The site is not a completed release.

## v25/V11 correction pass — 2026-12-19

- Actual production screenshots: `.local-review/creative-recovery/2026-12-19/v25/home-desktop.png` (1440x900), `home-mobile.png` (390x844), and `studio-mobile.png`. Scene diagnostics show V11 WebGL geometry: 93 draw calls/19,002 triangles desktop and 62/5,890 mobile; no captured page errors or horizontal overflow.
- Compared with the prior angular instrument, V11 reads as a more connected, lower folded-shell sculpture with a contained core and shorter contacts. Mobile keeps the sculpture in frame and the identity copy readable. This is a visible modeling improvement, not owner acceptance.
- Remaining visual defects: the silhouette is still faceted and mechanical; broad porcelain planes and the dark inset retain a device/robot association; the environment remains repeated vertical slabs with a flat ground plane; finished texture detail and varied lighting are absent. Critique the full V11 journey before accepting the avatar.
- Project screenshots in `.local-review/route-gallery-v23/` show a large case-study title separated from a small workflow graphic by substantial negative space. The diagram is honest and interactive but misses the bespoke exhibition target. Systems mobile labels improved; the systems map remains diagrammatic.
- v24 exposed a loading race: readiness was marked before shader compilation. The poster now remains until the compiled-assets callback; v24 loading/ready captures are in `.local-review/creative-recovery/2026-12-19/v24/`. v19 fallback posters now derive from V11 canvas captures and require v26 source/handoff verification.
- The v21 eight-chapter recording predates V11. No claim is made about V11 full-journey motion or chapter quality until a new forward/reverse recording is captured and inspected. Overall creative status remains **IN PROGRESS / OWNER REVIEW REQUIRED**.

## V85 focused production review — 2026-12-19

- Candidate: `http://localhost:3326/`, isolated build `.next-review-v85`; production Chromium captures are in `.local-review/creative-recovery/2026-12-19/v85/`.
- Reproduced and fixed mobile Origin showing the obsolete v64 poster over the current model. Ready mode now hides the fallback; the V18 ribbon remains visible, moves below the mobile copy, and large gallery cutaways are suppressed during mobile Origin. At 390×844 the model no longer crosses heading/body copy; verify framing on additional devices.
- Reframed desktop Origin camera from an edge-on view to a broader view of the ribbon. It reads more clearly, but remains a text-left/object-right composition with foreground interruptions; the immersive master is still unmet.
- Reduced coding-terrain vertical exaggeration after the tallest structure overlapped the heading on desktop and the note on mobile. v85 screenshots show clear separation at 1440×900 and 390×844; this remains a data visualization, not a complete algorithmic landscape.
- Functional check: production renderer ready, fallback hidden in ready mode, zero captured page errors, no horizontal overflow at 390px. v85 production build completed for 34 routes; focused ESLint and TypeScript checks passed. No Lighthouse, frame-time, cross-browser or assistive-technology measurements were made in this pass.
- **Overall: IN PROGRESS / OWNER REVIEW REQUIRED.** The character remains procedural and not owner-approved; chapter continuity, project visuals and supporting routes need more creative development.
