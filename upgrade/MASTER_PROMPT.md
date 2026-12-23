# MASTER PROMPT: Karkala Shiva Reddy portfolio, "Living Mountain" upgrade
Repo: https://github.com/karkalashivareddy/portfolio (audited at commit afd5092, 23 Dec 2026).
Reference pack: `upgrade/reference/` (tested code, painting layers, gate tests). Put the whole `upgrade/` folder in the repo root.
This document replaces every earlier prompt. Read it fully once, then work one phase per session.

---

## 0. Role, standard and working rules
You are the principal creative front-end engineer AND art director for this site. You upgrade an existing Next.js 16 / React 19 app. You do not redesign it or start over.

"Senior" here means: you inspect before you change, you decide with a reason, you verify in a real browser, you report failures, and you delete what is unused.

### 0.1 The loop for EVERY task (no skipping)
1. READ the files involved and the Next.js doc for any API you use (`node_modules/next/dist/docs/`).
2. CAPTURE "before": screenshot at 1440 and 390 (recording too if motion is involved).
3. PLAN in at most 8 lines: what changes, what could break, how you will prove it.
4. BUILD the smallest change that fully meets the spec.
5. CAPTURE "after" and LOOK at the image yourself. List at least 3 things still wrong, then fix them.
6. CHECK: lint, typecheck, build, tests.
7. CHECK AGAIN as a hostile interviewer at 390 px, keyboard only, reduced motion.
8. REPORT with evidence, update `upgrade/PROGRESS.md`, commit, STOP at the phase end.

### 0.2 MUST
- Keep every page readable with JavaScript, WebGL and animation off.
- Trace every number and claim to a data file or a linked source.
- Work on branch `upgrade/living-mountain`, one small commit per defect or section.
- Say "not verified" for anything you could not test.

### 0.3 MUST NOT
- No invented metrics, users, awards, testimonials, experience or "senior" titles.
- No new palette, dark mode, neon, glassmorphism, 3D blobs, particle backgrounds, custom cursor, scroll-jacking, preloader, typing effect or bouncing.
- No template chrome: tracked-out ALL-CAPS eyebrow above every heading, "01 / 02" numbering on things that are not a sequence, a two-tone italic headline on every page, an arrow glued to every link.
- No new library without stating its gzip cost and why CSS cannot do it. No deleting or weakening tests. No touching admin auth.
- No "done", "alive", "premium" or "polished" without a screenshot or recording that shows it.

### 0.4 Session limits (the last AI ran out; prevent it)
- Keep `upgrade/PROGRESS.md`: phase, finished IDs, changed files, next exact step, open questions. Update it after EVERY commit.
- One phase per session. Read only the files that phase needs. Do not paste whole files back into chat.
- To resume, the owner types: "Read upgrade/MASTER_PROMPT.md section 0 and upgrade/PROGRESS.md, then continue from the next exact step."

### 0.5 Conflicts already in this repo (fix in Phase 0)
- `AGENTS.md` says never to stop while work remains. For this upgrade the owner's rule wins: STOP after each phase.
- `AGENTS.md` lists design files that do not exist. `docs/design/VISUAL_CONTRACT.md` points to a `hybrid-09-10/IMPLEMENTATION_CONTRACT.txt` that is not in the repo. `docs/design/MOTION_SPECIFICATION.md` still describes the retired Three.js world.
- Write ONE `docs/design/SOURCE_OF_TRUTH.md` from this prompt, point `AGENTS.md` at it, remove dead references. Keep the Next.js agent rules.

## 0.6 Verified current state (measured, so you can measure improvement)
Sources: the owner's 64 s recording of the live local site, and a production build captured with Playwright.
- Hero is effectively static: in the tree region only 0.14% of pixels changed between 0.2 s and 1.6 s of the recording.
- No web font loads on any route.
- Text items under 12 px at 1440: GitHub 160 of 251, Projects 127 of 265, About 52 of 116, LifeLink case study 43 of 127, Coding 33 of 153.
- Controls under 32 px tall at 1440: GitHub 31, Skills map 17, Home 16, LifeLink case study 14, About 13.
- h1 left edge at 1440 px: 40, 60, 80, 86, 89, 100, 195 depending on the route.
- Journey is broken at 390 px (Hospital Bed entry is one word per line with overlapping labels).
- 404 is a dark page with unreadable text.
- A local build showed stored coding figures (CodeChef 2,034 solved, 1528) while the recording showed newer ones (2,128, 1472).
- No horizontal overflow was found at 1440 or 390. Keep it that way.

## 0.7 Install skills and tools first (Phase 0)
Third-party skills are instructions and code from other people. Open each `SKILL.md` and any script before using it, commit the installed copy so it cannot change under you, and if a command fails read that repo's README instead of guessing.

```bash
npx skills add anthropics/skills --skill frontend-design --skill webapp-testing -a claude-code
npx skills add vercel-labs/agent-skills --skill web-design-guidelines --skill vercel-react-best-practices --skill vercel-react-view-transitions -a claude-code
npx skills add addyosmani/web-quality-skills -a claude-code
claude mcp add playwright npx @playwright/mcp@latest
npx playwright install chromium firefox webkit
```
| Tool | Use it when |
|---|---|
| frontend-design | planning and critiquing each section |
| webapp-testing + Playwright MCP | looking at your own screenshots and clicking through |
| web-design-guidelines | review at the end of every phase |
| vercel-react-best-practices | before merging React or Next changes |
| vercel-react-view-transitions | route transitions and filter reorder |
| web-quality-skills (accessibility, performance, core-web-vitals) | the quality gates |

Optional, only if a phase proves CSS and the Web Animations API are not enough: `npx skills add greensock/gsap-skills`.
Priority when advice conflicts: this prompt, then the repo's security and factual rules, then the skills. A skill must never change the locked theme.

---

## 1. Goal
A recruiter or interviewer must, within 30 seconds: see the name and target role (SDE / Java backend intern), see 3 strong projects with one engineering decision each, reach a résumé, and feel that the site was built with care. The person is a 2nd-year B.Tech CSE student (KL University, 2025–2029). Do NOT imitate seniority with titles or big claims. Show maturity through decisions, trade-offs, tests, architecture and honest limits.

Art concept (one sentence): **a climber's journey up a living mountain**. Each page is a different place on the same mountain, painted in the same hand, with the same wind.

## 2. Defect register (fix every row; report status per ID)

### A. Liveness (highest priority)
| ID | Defect | Evidence | Required fix |
|---|---|---|---|
| L1 | Tree looks like a still image | `branch-groups-mask.png` covers about 0.5% of the 1536×1024 painting; most of the crown never moves | Layer separation + whole-canopy wind (section 4) |
| L2 | Warp is a per-pixel loop on the CPU, main thread, capped near 24 fps | `tree-rig-remap.js` `remap()` | Move to a fragment shader |
| L3 | Growth "sprouts" are two tiny 46×34 px crops, barely visible | `DESKTOP_SPROUTS` | Remove sprouts |
| L4 | Only falling leaf: one cluster, first visible about 13 s after start | `.leafDrift`, 42 s `leaf-release` | 26 small leaves (10 on mobile), continuous |
| L5 | Fog drifts only a few px over 27–64 s: imperceptible | atmosphere CSS | Mist in the same shader, visible within 3 s |
| L6 | No reaction to pointer or scroll that a viewer can notice | rig, `PortfolioMotion.tsx` | Gust impulse from pointer speed and scroll speed |
| L7 | Dead motion code: queries `.heroArt`, `.projectCard`, `.motionToggle`, `data-landscape-*`, none rendered by `HybridHome.tsx` | code | Delete controller branches and orphan CSS |
| L8 | Three tree rig files, only the remap one is imported | `components/hybrid/living/tree/` | Delete unused rigs and unused assets (crown-motion etc.) after grep proof |

### B. Layout and alignment
| ID | Defect | Required fix |
|---|---|---|
| A1 | Left content edge differs by page (h1 at 1440 px: 40, 60, 80, 86, 89, 100, 195) | One shared container and 12-column grid (section 3) |
| A2 | LifeLink card is pulled up (`margin-top:-78px`) over the hero art, cutting the ridge and path | Remove overlap; hero is a full first screen |
| A3 | Hero art ends in a hard edge with a dark strip at lower right | Fade with `mask-image` |
| A4 | "Pause tree motion" button floats on top of the artwork near the card | One small icon+label control, bottom-right of the hero, clear of art focal points |
| A5 | Red trail stroke appears as a stray scratch in empty space | Delete it, or replace with a path that visibly connects hero to project 1 |
| A6 | LifeLink workflow: heading block leaves a large empty area on the right; diagram starts far lower than its heading | Heading spans full width; stage list and diagram align on one top line |
| A7 | Workflow diagram labels are about 6–7 px, dotted lines nearly invisible | Labels ≥13 px, 1.5 px lines, active segment draws in |
| A8 | Stage numbers touch the active-item border | 16 px inner padding |
| A9 | Projects page: tall unequal cards packed with disclaimer text | Card = title, one-line problem, one decision, stack, 2 links. Move scope notes into a "Scope and limits" block in the case study. Keep a short truth label on the card |
| A10 | Coursework items are as large as flagship projects | Compact list under "Coursework" |
| A11 | Large blank gaps and pale empty bands between sections (GitHub, Coding, Contact) | Spacing tokens only |
| A12 | GitHub "atlas" is sparse tiny dots with labels of a few px | Larger labelled nodes, hover/focus card, or replace with a language-grouped list |
| A13 | Coding table repeats "Not reported" | Hide missing fields |
| A14 | Coding chart is a flat faint line | Draw on entry, visible points, tooltip, correct axis labels |

### C. Art and typography
| ID | Defect | Required fix |
|---|---|---|
| T1 | The same home painting is used on Home, Coding (`CodingRouteLive`) and About | Unique art per page (section 5) |
| T2 | No web fonts are loaded in production. `--font-space/-inter/-jetbrains` fall back to system fonts; headlines mix Georgia, Segoe UI and other serifs | Load Instrument Serif + Manrope (already in `public/fonts/studio-preview/`) with `next/font/local`; one mono. Exactly 3 families |
| T3 | Metadata labels are 8–11 px grey and unreadable | Minimum 12 px; body 16–18 px; contrast ≥4.5:1 |
| T4 | Contact "Copy address" shows two copy icons (`EmailCopyButton` adds one, the page passes another) | Keep one |

### D. Recruiter experience
| ID | Defect | Required fix |
|---|---|---|
| R1 | No résumé PDF anywhere (quick-review says none is listed) | Add `public/Shiva_Reddy_Resume.pdf` (I will supply a public version without phone number); button in nav and hero |
| R2 | Hero art and name compete with a very pale, small skills line | Line: "Java backend developer · Spring Boot · DSA" then "Open to SDE internships" |
| R3 | "Work in progress" timeline includes items such as account creation | Keep milestones that show capability |
| R4 | Vague headlines ("Time, made computable", "Open shelf", "Systems in public") | Plain headings: "Contest rating", "All repositories", "GitHub activity" |

### E. Found by building and capturing every route (1440 px and 390 px)
| ID | Defect | Required fix |
|---|---|---|
| E1 | Journey entry collapses to one word per line on mobile, labels overlap | Section 6.7 |
| E2 | 404 is dark, grey text unreadable, second button label invisible | 6.12 |
| E3 | Spring Boot and Docker shown both as used and as not-yet skills | 6.9 |
| E4 | `data/skills.ts` is rendered on no page | 6.1 item 7 |
| E5 | Seven projects are all labelled flagship | Three flagships |
| E6 | Journey, Skills map and Learning are not in nav or footer | 6.0 |
| E7 | Under 12 px text: see 0.6 for counts | Minimum 12 px everywhere |
| E8 | Many links and buttons under 32 px tall (see 0.6 for counts) | 44 px targets |
| E9 | Heading left edge at 1440 px ranges 40, 60, 80, 86, 89, 100, 195, 722 | One container |
| E10 | Mobile Home: LifeLink card covers the hero scene | No overlap |

### F. Found in the 23 Dec recording and build
| ID | Defect | Required fix |
|---|---|---|
| F1 | Nearly every page uses the same two-tone "plain + blue italic" headline and tiny caps eyebrow: it reads as a template | One plain serif h1 per page; keep the two-tone treatment nowhere but, if wanted, one place |
| F2 | GitHub shows the repositories three times (atlas, featured, full table) | One featured row, one searchable list |
| F3 | Case studies use huge all-caps words over small text and repeat the same disclaimer several times | Sentence-case h2; each limit stated once |
| F4 | Internal wording is visible to recruiters ("Codolio response", "Stored fallback", "Snapshot scope") | Plain wording: "Updated DATE" |

## 3. Design system (create `styles/tokens.css`, use everywhere)
```css
:root{
  --paper:#f9f9fc; --ink:#17181d; --ink-2:#4a4d5a; --cobalt:#2740d9;
  --lavender:#ece9fb; --coral:#e8849b; --crimson:#a3133c; --rule:#dfe0ea;
  --serif:var(--font-instrument),Georgia,serif; --sans:var(--font-manrope),system-ui,sans-serif;
  --fs-display:clamp(3.5rem,7.5vw,7rem); --fs-h2:clamp(2.25rem,4vw,3.5rem);
  --fs-h3:1.5rem; --fs-body:1.0625rem; --fs-meta:.8125rem;
  --gutter:clamp(20px,5vw,72px); --max:1240px;
  --s1:8px; --s2:16px; --s3:24px; --s4:40px; --s5:64px; --section:clamp(88px,11vw,144px);
  --ease-out:cubic-bezier(.22,1,.36,1); --ease-wind:cubic-bezier(.45,.05,.35,1);
  --t-micro:160ms; --t-ui:320ms; --t-reveal:700ms; --stagger:70ms;
}
.container{width:min(var(--max),100% - 2*var(--gutter));margin-inline:auto}
.grid-12{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:24px}
.section{padding-block:var(--section)}
```
Every page heading, paragraph, table, chart and the nav logo starts on the same left edge. Full-bleed art may break out; text may not.

## 4. The living tree (centrepiece). Tested reference: `upgrade/reference/`
| File | Copy to |
|---|---|
| `lib/wind.js`, `lib/wind.d.ts` | `components/living/` |
| `lib/LivingTree.tsx`, `.module.css` | `components/living/` |
| `lib/MotionProvider.tsx`, `lib/CountUp.tsx`, `lib/motion.css` | `components/living/` |
| `public-layers/*` | `public/assets/living/` |
| `tests/quality-gates.spec.ts` | `e2e/` |
| `make_layers.py` | `scripts/` |

These were typechecked, linted and built inside a copy of this repo, and run in headless Chromium: the crown moved on desktop and mobile, Pause froze it, reduced motion requested no canopy file. NOT yet verified: real GPU frame rate, real phones, Safari, Firefox, and 200% zoom edge quality. Verify those yourself.

Wiring: wrap the app once in `<MotionProvider>` (inside `SiteShell`), import `motion.css` from `app/globals.css`, render `<LivingTree />` inside a hero box that has a height, and replace the old "Pause tree motion" button with `<MotionToggle />`.

Layer order, back to front: poster `<img>` (LCP, and the no-JS / no-WebGL / reduced-motion result), WebGL canvas (base plate + moving canopy + mist), 2D canvas (falling leaves), HTML text. Never paint text into a canvas.

Motion is hierarchical: bough sway about 6 px / 5.5 s, branch about 3 px / 3 s, leaf flutter a few px, all scaled by distance from the trunk joint; a gust front crosses the crown; pointer and scroll add a gust that decays in under 2 s. Wind always blows right to left.

Second pass, after the owner approves the tree:
- Foreground flowers and grass: second keyed layer, sway weighted by height above the root, about 2 px.
- Climber: breathing of at most 1 px, only if it looks natural. If not, leave him still.
- Hero scroll story with CSS scroll-driven animation: art moves at 0.96x, text at 1.08x, a mist band rises over the bottom edge, the path leads into project 1.
- Then delete the old rigs in `components/hybrid/living/tree/`, after grep proves nothing imports them.

---

## 5. Art, liveness and content system (applies to every page)

### 5.1 Art rules
One hand, one mountain: loose watercolour and ink wash, cool white paper, cobalt foliage, grey granite, faint lavender sky, coral only for dawn. Same small climber. Wind blows right to left. No 3D renders, no glossy vector art.
Shared prompt suffix for any new image: "loose watercolour and ink wash on cool white paper, cobalt blue foliage, grey granite, faint lavender sky, large empty negative space on the [left|right] third, no text, no logos, no frame".
Every scene is delivered as layers where it must move: `base` + `foliage/water/light` (alpha). Page heroes 3:2 desktop and 4:5 mobile, each ≤220 KB; section spots ≤60 KB. Lazy-load below the fold. Decorative art has `alt=""`; meaningful art has real alt text. If you cannot generate an image, list the prompt and leave a clean empty space. Do not recycle another page's art.

### 5.2 Liveness budget
Every section has ONE ambient or responsive motion, never zero and never three. At most one canvas animating on screen. Text never loops. Everything obeys the single Pause control and `prefers-reduced-motion`.
Build these shared components once:
- `<LivingScene>`: generalise `LivingTree` + `wind.js` (layers, pivot, reach, amplitude) for other scenes.
- `<LeafDrift count>`: falling leaves.
- `<Mist>`: slow band between sections.
- `<InkRule>`: divider that draws as it enters view.
- `<Reveal>`: the `view()` rise from section 7.
- `<CountUp>`: final value in the HTML, counts once on view.
```css
.ink-rule{height:1.5px;background:var(--cobalt);transform-origin:left}
.mist{position:absolute;inset:auto -10% 0;height:180px;pointer-events:none;
  background:radial-gradient(60% 70% at 30% 70%,#fff 0,transparent 70%),radial-gradient(50% 60% at 75% 80%,#ece9fbcc 0,transparent 70%)}
.sway{transform-origin:50% 100%}
html[data-motion="paused"] *{animation-play-state:paused!important}
@media (prefers-reduced-motion:no-preference){
  .mist{animation:mist 18s ease-in-out infinite alternate}
  .sway{animation:sway 5.5s var(--ease-wind) infinite alternate}
  @supports (animation-timeline:view()){
    .ink-rule{animation:draw 1ms linear both;animation-timeline:view();animation-range:entry 0% cover 35%}
  }
}
@keyframes mist{from{transform:translateX(-4%)}to{transform:translateX(4%)}}
@keyframes sway{from{transform:rotate(-1.2deg)}to{transform:rotate(1.6deg)}}
@keyframes draw{from{transform:scaleX(0)}to{transform:scaleX(1)}}
```

### 5.3 Content rules
Plain, first-person, short. Heading says what the section is. Every section answers "what will a recruiter learn here?". One truth label per project, full limits only in the case study. Numbers come from the data layer with source and date. A local build showed fallback coding figures (for example CodeChef rating 1528) that differ from the live ones in the recording (1472): always label "snapshot, as of DATE" versus "live", and never hardcode.

## 5.4 Art bible: every picture, its composition, layers and motion
Master style line, prefix to EVERY image prompt:
"Hand-painted loose watercolour and ink wash on cool white cotton paper, visible pigment edges and dry-brush granite, saturated cobalt blue foliage, cool grey rock, faint lavender sky, one tiny coral accent at most, soft mist, generous empty paper, no text, no letters, no logo, no frame, no 3D render, no vector gloss, no photo."
Character lock: the same small climber every time, dark cobalt jacket, grey rucksack, one walking stick, seen from behind or side, never a visible face. Attach `hero-landscape.webp` as the style reference for each generation.

| File (`public/assets/scenes/`) | Page | Composition | Separate layers | Motion |
|---|---|---|---|---|
| hero (exists) | Home | tree upper right, path, climber, empty left | base, canopy, later grass | wind shader |
| bridge | Projects | rope bridge between two ledges, two lanterns, gorge mist; art right 55% | plate, bridge, lanterns, mist | bridge 0.4deg swing 7 s; lantern glow 0.85 to 1 opacity 3.2 s |
| stairway | Coding | carved stone stairway rising left to right, 5 cairns, climber halfway | plate, flags, cloud sea | flags flutter; cloud sea drifts 2% over 24 s |
| beacon | GitHub | dusk ridge (still pale paper), 3 beacon fires | plate, flames, haze | flames flicker out of phase |
| stream | About | climber seated with notebook beside a stream, young sapling | plate, water, sapling, grass | water shimmer mask; sapling sway |
| trail | Journey | winding trail seen from above, small markers | plate, mist | SVG trail inks downward with scroll |
| watershed | Skills map | one spring splitting into 6 streams | plate only; streams are SVG | selected stream flows (dash offset) |
| grove | Learning | 5 saplings of different heights | plate, 5 saplings | each sways with its own phase |
| dawn | Contact | dawn horizon, warm lavender, two tiny birds | plate, clouds, grass, sun, birds | clouds drift; birds cross once; sun rises 8 px |
| broken-bridge | 404 | broken bridge end in mist, climber looking across | plate, plank, mist | plank sways 1deg |
| cairn, sapling, notebook, ridge-line | spots | single small object on white, under 60 KB | none | once, on view |

Project paintings (10): keep the existing ones if their edges fade into paper; repaint only those that do not. Label each "Concept art".
Output: desktop 3:2 and mobile 4:5, WebP, plate at most 220 KB, alpha layers at most 90 KB. Mobile is its own composition, not a crop.
Acceptance per image: same hand and palette as the hero; climber consistent; text side has calm paper; no garbled lettering or extra limbs; layers line up to the pixel.
If you cannot generate images, DO NOT fake them with gradients, emoji or clip art. Write `upgrade/ASSETS_NEEDED.md` with the final prompt for each file, keep the layout ready, and ask the owner to generate them.

## 5.5 Effects recipes (use these, do not invent heavier ones)
```css
/* Water shimmer: a light band clipped to the water by a mask you export with the painting */
.water{mask:url(/assets/scenes/stream-water-mask.webp) center/cover;
  background:linear-gradient(100deg,transparent 40%,#ffffff80 50%,transparent 60%) 0 0/250% 100%}
/* Beacon / lantern */
.glow{background:radial-gradient(circle,#ffb27acc,transparent 65%);mix-blend-mode:multiply}
/* Flowing stream or ink path (SVG path with pathLength="100") */
.flow{stroke-dasharray:6 8}
.draw{stroke-dasharray:100;stroke-dashoffset:0}
@media (prefers-reduced-motion:no-preference){
  .water{animation:shimmer 7s linear infinite}
  .glow{animation:flicker 3.2s ease-in-out infinite alternate}
  .flow{animation:flow 2.4s linear infinite}
  @supports (animation-timeline:view()){
    .draw{animation:ink 1ms linear both;animation-timeline:view();animation-range:entry 20% cover 55%}
  }
}
html[data-motion="paused"] :is(.water,.glow,.flow){animation-play-state:paused}
@keyframes shimmer{to{background-position:-250% 0}}
@keyframes flicker{from{opacity:.55;transform:scale(.96)}to{opacity:1;transform:scale(1.04)}}
@keyframes flow{to{stroke-dashoffset:-28}}
@keyframes ink{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}
```
Project motifs are inline SVG on top of the painting, one per project, running only on hover, focus or first view.

---

## 6. Page by page, section by section
Format: **Content** / **Design** / **Art** / **Live**.

### 6.0 Global
**Nav.** Content: Home (logo), Work, Coding, GitHub, About, Contact, Résumé, Quick review. Design: 72 px, same container as page; solid paper with hairline after 24 px scroll. Art: small ink leaf beside the active item. Live: active underline slides between items; hides on scroll down, returns on scroll up.
**Mobile menu.** Content: all routes including Journey, Skills map, Learning. Design: light sheet (current one uses dark styling), 48 px rows, focus trap, Esc closes. Art: faint branch in a corner. Live: rows stagger 40 ms.
**Command palette.** Light theme, groups Pages / Projects / Links, arrow keys and Enter; restore focus on close.
**Footer.** Content: name, one line, all routes, email, GitHub, LinkedIn, Codolio, résumé, year. Design: 12-column, on the shared edge. Art: thin ink ridge silhouette across the top with one sapling. Live: ridge mist drifts; sapling sways.
**Route change.** View Transition: fade plus 12 px rise, ≤300 ms.
**Loading, error, 404.** See 6.12.

### 6.1 Home `/` (summit view)
1. **Hero.** Content: "Computer Science · KL University" / "Karkala Shiva Reddy" / "Java backend developer · Spring Boot · DSA" / "B.Tech CSE, expected 2029 · Open to SDE internships" / buttons: See my work, Résumé. Design: full screen (min 680 px), text in columns 1–6, art right and bleeding. Mobile: text, then the portrait scene, with no card overlapping it. Art: existing tree, ridge, path, climber. Live: section 4 in full.
2. **Proof strip** (new). Content: problems solved, best contest rating, project count, CGPA only if I approve; each with source and date. Design: 4 equal cells, hairlines. Art: tiny stone cairn above each. Live: CountUp once; cairn stones settle.
3. **Flagship: LifeLink.** Content: problem in one line, my decision, stack, "academic demo, not clinically validated", Case study, Source. Design: 7/5 split, no negative margin. Art: existing crimson drop and ribbon. Live: ribbon nodes pulse in order, drop breathes scale 1 to 1.015.
4. **Inside LifeLink workflow.** Content: 8 stages with participant, state, boundary. Design: heading full width; list columns 1–4, diagram 5–12, same top line; labels ≥13 px. On mobile a vertical stepper (current labels vanish). Art: the path drawn as a mountain trail with 8 stone markers. Live: a dot walks to the selected stage and the segment inks in; arrow keys work; no auto-play.
5. **Flagship: LogInsight and CloudResilience.** Design: alternating 5/7 and 7/5, equal heights, one mini architecture line each. Art: existing magnifier and cloud shield, repainted edges to fade into paper. Live: LogInsight: a light runs along the trace nodes; CloudResilience: clouds drift and the shield glints once on view.
6. **More projects** (CAPS, LLMQ, PharmaStock, ForgeSense). Design: 2×2, identical ratios. Art: existing thumbnails. Live: hover/focus: art 1.03, one motif moves (process dots, gauge, batch row, signal line).
7. **Skills** (new; `data/skills.ts` exists but no page renders it). Content: five groups; each skill with the project that proves it, linked. Design: five rows, chips. Art: ink branch whose five twigs point to the rows. Live: twigs draw on view; hovering a skill highlights its projects. No percentage bars.
8. **Coding and GitHub.** Content: two sentences, three links. Design: 6/6. Art: existing night coast. Live: beacon light glows, water shimmers.
9. **About.** Content: 3 sentences, links to About, Skills map, Journey. Art: climber resting (spot). Live: Reveal; grass sways.
10. **Contact band.** Content: "Open to internships", email, copy, résumé, GitHub, LinkedIn. Art: dawn horizon. Live: clouds drift; two distant birds cross once.

### 6.2 Projects `/projects` (the rope bridges)
1. **Header.** Content: "Projects" / "What I built, the decision behind it, and its limits." Art: rope bridge between ledges with lanterns. Live: bridge sways, lanterns flicker softly.
2. **Filters** (replaces the wrapped anchor list). All, Backend, Full-stack, Systems, Algorithms, with counts; state in the URL; announced to screen readers. Live: FLIP/View Transition reorder.
3. **Flagships** (choose THREE; the data currently labels seven "flagship"). Design: large alternating rows. Art: each project's own painting. Live: as on Home.
4. **Other projects.** Equal 3-column grid, 2 on tablet, 1 on mobile. Card: art 3:2, title, one-line problem, one decision, ≤4 stack chips, truth label, links. Move "My contribution" paragraphs to case studies. Live: hover/focus lift and motif.
5. **Coursework.** Compact rows (Hospital Bed, DSA-2, FWD). Art: small notebook spot. Live: row ink rule on hover.
6. **Other repositories.** Two-line list. Live: arrow nudge.

### 6.3 Case study `/projects/[slug]` (all 10, one template)
Current faults: huge all-caps words (PROBLEM, LIMITATIONS) over thin text, 8–11 px side notes, repeated disclaimer paragraphs, long empty bands, hero composition differs between projects.
1. **Hero.** Back link, title, one-line outcome, role/team/solo (only if documented), stack, Source. Same 6/6 layout for all. Art: project painting; "Concept art" label. Live: the project motif.
2. **Section nav.** Sticky: Problem, System, Decisions, Evidence, Limits. Live: progress line.
3. **Problem.** ≤80 words. Art: none; InkRule.
4. **System.** One readable architecture diagram (boxes ≥13 px), plus the existing interactive exhibit. Live: a request packet travels the path when the user presses Play; step, previous, reset.
5. **Decisions.** 2–3 cards: choice, alternative, why, cost. Mark any "alternative" not found in the repo as TODO for me to confirm. Live: Reveal.
6. **Evidence.** Test counts, CI link, screenshots if real. Label "repository-reported". Art: real screenshots only. Live: CountUp.
7. **Limits and what I learned.** One compact list each, stated once.
8. **Next project.** Large art card. Live: art parallax, arrow.
Per-project motif: LifeLink ribbon pulse · LogInsight trace scan · CloudResilience outbox packets through clouds · LLMQ two distributions and a gate opening or holding (illustrative, labelled) · CAPS tokens through a pipe into a process tree · PharmaStock oldest batch leaving first · ForgeSense telemetry wave, labelled synthetic · Hospital bed grid states (illustrative) · DSA-2 AVL rotation · FWD layers stacking.

### 6.4 Coding `/coding` (the stairway)
1. **Header.** "Coding practice". Remove the reused home tree and the floating "05 platform profiles" box. Art: carved stairway with cairns, climber halfway. Live: cloud sea drifts, flags on cairns flutter.
2. **Platforms.** One card each (CodeChef, LeetCode, GeeksforGeeks, HackerRank, Codeforces): solved, rating, peak, contests only when present, difficulty bar, profile link, as-of date. Art: a cairn whose height is decorative only. Live: CountUp; filter tabs slide.
3. **Contest rating.** Heading "CodeChef rating". Gridlines, real dates on the axis, peak marked, table alternative for screen readers. Art: chart line in ink over a faint ridge. Live: line draws once, tooltip on hover, focus and tap.
4. **How I practise** (new, text only if I supply it).
5. **Next step.** Link to LogInsight as DSA applied.

### 6.5 GitHub `/github` (beacon ridge)
Current faults: tiny atlas, 31 controls under 32 px, 160 text items under 12 px.
1. **Header.** "GitHub activity", repo count, snapshot time. Art: ridge at dusk with beacon fires. Live: beacons flicker in turn.
2. **Repository map.** Keep only if nodes are ≥44 px with readable names; group by language; else replace with language cards. Art: stars/lanterns joined by faint ink. Live: links light on hover/focus.
3. **Featured repositories.** 3–5 cards with description and case study link. Live: lift.
4. **All repositories.** Search, language filter, sort; 16 px names; fill in missing descriptions on GitHub itself (several say none published); 10 shown, then "Show all". Live: rows reorder smoothly.
5. **Languages.** One stacked bar with legend and the note that these are GitHub primary labels, not skill levels. Live: bar fills on view.

### 6.6 About `/about` (the stream)
1. **Header.** "About me", 2 short paragraphs. Remove vertical side text and "Field note 001". Art: climber with notebook beside a stream, young sapling. Live: water shimmer, grass sway.
2. **Education.** KL University 2025–2029; earlier schooling only if I approve. Design: compact fact table. Art: path marker spot. Live: InkRule.
3. **How I work.** Understand, build, verify, state limits: four steps. Art: four stepping stones. Live: stones ink in order.
4. **Currently learning.** From data, clearly separate from skills already used.
5. **Milestones.** Three, then link to Journey. Live: trail draws.

### 6.7 Journey `/journey` (the trail)
BROKEN on mobile: the Hospital Bed entry collapses to one word per line and its labels overlap (`.entry:nth-child(3n)` grid rule beats the mobile rule). Fix first.
1. **Header.** "Journey". Remove the large "07" and the faded home tree. Art: winding trail seen from above. Live: mist.
2. **Timeline.** One column of entries against a trail; one consistent indent (no zigzag); date, title, what I learned, source link. Drop "GitHub account created" as a lead item. Art: a small painted marker per entry type. Live: the trail inks downward with scroll (`view()`), markers bloom cobalt on arrival.
3. **End.** Link to Projects. Art: summit flag, flutters.

### 6.8 Skills map `/systems` (the watershed)
1. **Header.** "Skills map". One plain sentence.
2. **Map.** Root node plus six areas; lines must not cross cards; nodes keyboard operable; selecting one shows the proving projects in a side panel. Mobile: accordion, no absolute positioning. Art: streams flowing from a spring, one per area. Live: light flows along the selected stream; nodes float ≤2 px.
3. **Link** to Projects and Learning.

### 6.9 Learning `/learning` (the sapling grove)
CONTENT CONFLICT: Home and `data/skills.ts` present Spring Boot (and Docker Compose) as used in projects; this page, Quick review and `profile.goals` call them not-yet skills. Ask me, then use one wording: "Used in coursework projects; now studying in depth: ...".
1. **Header.** "What I am learning".
2. **Certificates.** Java (Basic), CSS (Basic) with links. Keep modest, lower on the page.
3. **Directions.** Five rows: topic, why, what I will build, status. Art: saplings at different heights (decorative, no fake progress). Live: saplings sway with different phases.

### 6.10 Contact `/contact` (dawn horizon)
1. **Scene.** Full height under the nav, no white bands. Content: "Let's build together", one paragraph, email, ONE copy icon, résumé. Art: dawn painting. Live: clouds drift, grass sways, sun rises 8 px on entry.
2. **Links panel.** GitHub, LinkedIn, Codolio. Remove the fake progress dots and "01–04". Solid paper, never covering the focal point; below text on mobile. Live: rows slide arrow.
3. **Copy feedback.** "Copied" toast, `aria-live`; one leaf falls.

### 6.11 Quick review `/quick-review` (the one-page brief)
Content order: name, target role, links, résumé, education, proven skills, 3 projects with one decision and one evidence line, coding snapshot with date, availability. Design: A4-like sheet on the shared container, prints to 1–2 clean pages. Art: one tiny sapling mark, hidden in print. Live: NONE; this is deliberate. Replace "Built to be examined" with "Selected work".

### 6.12 404, error, loading
404 is currently a dark page (off theme) with unreadable grey text and an invisible second button. Make it light. Content: "This path ends here", buttons Home and Projects. Art: broken rope bridge in mist, climber looking across. Live: mist drifts, bridge end sways. Error pages: same art family, Try again plus Home. Loading: a single ink stroke, only if a wait exceeds 300 ms.

### 6.13 Internal routes
`/admin/*`: no visual redesign; do not weaken auth. `/living-art-lab`, `/visual-lab`, `/studio-preview`: noindex, out of sitemap, removed or blocked in production (ask before deleting).

### 6.14 Sharing
Per-route title, description and a 1200×630 social image cut from that page's own art; keep JSON-LD accurate.

## 7. Motion specification
| Element | Motion | Timing |
|---|---|---|
| Hero name | lines rise 16 px and fade, once | 700 ms, 70 ms stagger |
| Section reveal | 24 px rise, tied to `view()` | range entry 10% → entry 60% |
| Project art | inner image parallax ±3% | `view()` cover |
| Card hover/focus | lift 4 px, art scale 1.03, arrow nudges 3 px | 320 ms ease-out |
| Buttons | press scale .98 | 160 ms |
| Workflow diagram | active segment draws, node pulses once | 500 ms |
| Charts | line draws on entry, then points | 900 ms |
| Route change | View Transitions API where supported, plain swap elsewhere | ≤300 ms |

```css
@media (prefers-reduced-motion:no-preference){
  @supports (animation-timeline:view()){
    .reveal{animation:rise 1ms var(--ease-out) both;animation-timeline:view();animation-range:entry 10% entry 60%}
  }
}
@keyframes rise{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
```
`animation-timeline` must come after the `animation` shorthand. Content is visible by default; never set `opacity:0` outside the `@supports` block. Scroll-driven animations only reached Firefox in version 159 (October 2026), so older browsers must look complete without them.
Animate `transform` and `opacity` only. No custom cursor, scroll-jacking, preloader, typing effect or bouncing. No GSAP unless a phase proves CSS cannot do it.
Accessibility: one visible Pause control that stops ALL ambient motion (canvas, leaves, mist, CSS loops) and remembers the choice; `prefers-reduced-motion` shows the static painting; canvases are `aria-hidden`.

## 7.1 Hero load choreography (runs once, never blocks reading)
| Time | What |
|---|---|
| 0 ms | poster and name are already visible in server HTML |
| 0 to 700 ms | name lines rise 16 px, 70 ms apart (transform only, opacity stays 1) |
| 150 to 800 ms | role line, then buttons, settle |
| after poster paint | canvases load and cross-fade in over 600 ms |
| within 3 s | first gust and first falling leaf are noticeable |

## 7.2 Every small element (implement all states)
| Element | Hover / focus | Press / change | Notes |
|---|---|---|---|
| Nav link | cobalt underline slides to it | active page keeps underline and ink leaf | `aria-current` |
| Nav bar | n/a | hairline after 24 px scroll; hides down, returns up | never hides while focused |
| Menu button | ring | icon morphs; rows stagger 40 ms | focus trap, Esc, focus returns |
| Primary button | darken 6%, arrow 3 px (only on real navigation) | scale .98 | 44 px high |
| Secondary button | border to cobalt | scale .98 | |
| Text link | underline thickens | visited same colour | |
| Project card | lift 4 px, art 1.03, motif runs | whole card clickable, Source link separate | same on keyboard focus |
| Filter chip | tint | selected fill slides; list reorders with View Transition | count announced |
| Workflow stage | marker grows | trail inks to it, dot walks 500 ms | arrow keys |
| Chart point | dot 4 to 6 px, tooltip | tap works on touch | table alternative |
| Copy email | tint | icon to check, "Copied" toast, one leaf falls | `aria-live="polite"` |
| Search field | cobalt ring | results update, "No repositories match. Clear search." | |
| External link | small icon once | | opens with `rel="noreferrer"` |
| Accordion | tint | height and chevron 320 ms | |
| Data fetch | n/a | thin ink line only after 300 ms; stale data shows "snapshot, DATE" | never a blank box |
| Error | n/a | what failed + Try again | |
| Focus ring | 2 px cobalt, 3 px offset, on everything | | never removed |
| Selection and scrollbar | lavender selection; native scrollbar | | |

## 7.3 Sound, cursor, haptics
None.

---

## 8. Quality gates (all must pass, with evidence)
Visual and liveness
- [ ] Two screenshots of the hero 0.6 s apart differ clearly across the whole crown; paused screenshots are identical.
- [ ] A viewer notices wind within 3 s without being told. No torn edges, ghost leaves or halos at 200% zoom.
- [ ] Same left edge on every route (Playwright compares `getBoundingClientRect().left` of each page's h1).
- [ ] No page reuses another page's hero art.
- [ ] Screenshots at 320, 390, 768, 1280×720, 1440, 1920 on every route; no overflow, clipping or overlap.
Performance
- [ ] Lighthouse mobile ≥90 performance, ≥95 accessibility, best practices and SEO.
- [ ] LCP ≤2.5 s, CLS ≤0.1, INP ≤200 ms.
- [ ] Hero holds about 60 fps on a mid-range laptop, ≥30 on a mid-range phone; rendering stops off-screen and in hidden tabs.
- [ ] Added hero JS ≤10 KB gzip; DPR capped at 1.5.
Accessibility and correctness
- [ ] axe: zero serious/critical. Full keyboard use, visible focus, targets ≥44 px.
- [ ] JS off and WebGL off both look finished.
- [ ] Chrome, Edge, Firefox, Safari checked (list which you could not test).
- [ ] `npm run lint && npm run typecheck && npm run build && npm run test:e2e` pass; tests updated, not deleted.
- [ ] No secrets, admin routes still protected, all external links work.

## 8.1 Extra gates
Run `npx playwright test e2e/quality-gates.spec.ts`. It checks overflow and 12 px text at 4 widths, one shared heading edge, real hero motion, Pause, and reduced motion. It is EXPECTED TO FAIL before the upgrade. Adjust its crown clip only if the layout moves, never loosen a threshold to pass.

Manual score, each 1 to 5, per page, with a screenshot; anything under 4 is rework:
1. Recruiter can say what this page tells them within 5 s.
2. Art looks hand-made and belongs to this page only.
3. One motion is noticeable and none distracts from text.
4. Alignment and spacing are exact.
5. Mobile feels designed, not squeezed.
6. Nothing sounds exaggerated.

Final two-pass check: run all gates, fix, then run ALL of them again from a clean clone (`npm ci`). Then check the deployed URL, not only localhost.

---

## 9. Phases (STOP after each; I approve before the next)
0. Section 0.5 and 0.7, baseline captures of every route, SOURCE_OF_TRUTH.md, PROGRESS.md, confirm every defect ID, ask me the open questions below.
1. Urgent bugs: E1, E2, E3, T4.
2. Tokens, fonts, container, type sizes, targets (A1, T2, T3, E7, E8, E9).
3. Living tree in the lab. I approve the motion. Then onto Home with mobile layers (L1–L8).
4. Shared motion components and Global (6.0).
5. Home sections 2–10.
6. Projects, then ONE case study as the template; after approval, the other nine.
7. Coding, GitHub.
8. About, Journey, Skills map, Learning.
9. Contact, Quick review, 404, internal routes, sharing images.
10. Full quality gates, before/after for every defect ID, deploy.

Open questions for me: show CGPA 9.64/10 (recommended)? which three flagships? public résumé file? wording for Spring Boot and Docker? team role on each team project?

Per-section definition of done: content final and factual; matches the layout at 390, 768, 1440; art unique and optimised; its one motion visible, pausable and reduced-motion safe; keyboard works; screenshot plus recording attached.

## 10. Report format after each phase
Files changed · defect IDs fixed (with before/after screenshot) · recording · command output · what is NOT finished · risks · question for me (only if blocking).

## 11. Start now
Do Phase 0 only. Reply with: tools installed (or what failed), baseline captures, the defect IDs you confirmed or could not reproduce, your open questions, and the Phase 1 plan. Then STOP.
