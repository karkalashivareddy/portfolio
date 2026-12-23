# POLISH PROMPT: from "nice pictures on a page" to a living, aligned, varied portfolio

You are working in my local portfolio repo (Next.js 16, React 19). Attached: `portfolio-polish-pack.zip`. Unzip it to `polish/` in the repo root.

## 0. Your roles and how you work
Act in this order for every section, and write one line for each in your report:
1. **Research engineer**: read the current component, data and CSS. Reproduce the problem. Find the root cause before changing anything.
2. **Art director**: decide the one idea of this section, its accent colour, its layout, and how it differs from the sections before and after.
3. **Motion engineer**: give it arrive, breathe, answer and connect (defined in section 3).
4. **Presentation engineer**: ask what an interviewer understands in 5 seconds. Remove what does not help.
5. **Tester**: screenshots and a recording at 1440, 1910 and 390, keyboard, Pause, reduced motion.

Rules that are never broken: keep the watercolour mountain identity and the home hero painting; do not invent data, skills or results; content visible without JavaScript; text never moves continuously; no scroll-jacking, preloader, custom cursor or sound; no new dependency without stating its gzip cost; never say "done" without the recording; stop after each phase and keep `polish/PROGRESS.md` so a new session can resume.
My latest local code is not on GitHub (GitHub `main` is at afd5092). Work from the local files, commit them on a branch first, and push it.

## 1. Audit of my 144 s recording (23 Dec, window 1910 px). Reproduce each, then fix.
| ID | Sev | What is wrong | Evidence and cause | Fix |
|---|---|---|---|---|
| P1 | Blocker | Numbers contradict each other | Home shows 2,745 solved and CodeChef 1,528, dated 2026-10-06. Coding shows newer records: CodeChef 1,472; platform counts add to 2,960. `data/coding.ts` hardcodes `totalSolved: 2745` | One selector reads one snapshot; home, coding and quick review use it. Compute totals, never type them |
| P2 | Blocker | Broken characters "Â·" under the home numbers | Encoding damage in a source or data string | `grep -rnE "Â|â€" app components data lib`, fix, save as UTF-8 |
| P3 | Blocker | Rating chart line is in disconnected pieces | `CodingRouteLive.tsx` draws a `polyline pathLength="1"` with `stroke-dasharray` while the CSS sets `vector-effect: non-scaling-stroke` on a stretched SVG (`preserveAspectRatio="none"`), so dashes are measured wrongly | Replace with `RatingChart.tsx` |
| P4 | High | Chart points stack on top of each other | Position is by month | x = contest order |
| P5 | High | No shared left edge | Approximate text edges at 1910 px: GitHub 88, Home hero 267, chart 326, Projects and footer 347, About 352 | `align.css`: `.u-container` and `data-align` on every section |
| P6 | High | Two typography systems | Home uses a serif; Projects, Coding, GitHub, case study and quick review use a system sans for headings | Self-host one serif for headings and one sans for text with `next/font`; no system-font headings |
| P7 | High | Two art styles | Watercolour scenes next to glossy digital project art, a photo-like hospital room and a dark diagram | Repaint project art in the hero style (section 6) |
| P8 | High | Pages look like copies | Projects, Coding, GitHub and About use the same opening: small blue label, black line plus blue italic line, picture on the right | A different opening per page (section 5) |
| P9 | High | Paintings are placed, not alive | GitHub and About openings barely change while idle | `LivingPainting` |
| P10 | Medium | Plain stacked rows | Coding shows five identical boxes; GitHub long lists and bars; case study seven numbered text blocks | Section 5 designs |
| P11 | Medium | Footer is flat clip art | Wave lines and a flat plant do not match the paintings | Painted or ink ridge using `LivingPainting` mist, or a quiet SVG ridge in the same hand |
| P12 | Medium | Case study hero art is dim | Dark overlay on the LifeLink image | Remove overlay |
| P13 | Medium | Home LifeLink card has a hard shadow band between text and art, and a red line floats above it, attached to nothing | Panel shadow and decorative path | Soft paper edge; the line must start and end on something |
| P14 | Low | "More about my approach" and "How I learn" run together | No gap | 24 px gap or separate rows |

## 2. Colour: cobalt stays, but each place gets its own accent
All pass 4.5:1 on `#f9f9fc`.
```css
:root{--paper:#f9f9fc;--ink:#17181d;--ink-2:#4a4d5a;--cobalt:#2740d9;
  --crimson:#a3133c;--apricot:#a94a1c;--pine:#1f6f5c;--amber:#8a5a00;--plum:#5b3d9e}
[data-accent="crimson"]{--accent:var(--crimson)} [data-accent="apricot"]{--accent:var(--apricot)}
[data-accent="pine"]{--accent:var(--pine)} [data-accent="amber"]{--accent:var(--amber)} [data-accent="plum"]{--accent:var(--plum)}
```
Cobalt: navigation, primary buttons, focus. Accent: that section's label, rule, chart, chip and glow. Never more than cobalt plus one accent in view.

## 3. Motion system (four parts, every section)
| Part | Meaning | Timing | Tool |
|---|---|---|---|
| Arrive | composes once on scroll | 750 ms, 80 ms stagger | `Reveal` kinds rise, wash, left, right |
| Breathe | slow ambient life in the art | 5 to 20 s | `LivingPainting`, existing `LivingTree` |
| Answer | reacts to pointer, focus, tap | under 350 ms | `SpotlightCard`, `.linkline` |
| Connect | leads to the next section | scroll-driven | `.parallax`, ink rule, `.progress` |
Vary the reveal: headings rise, paintings wash on from the left, paired columns come from left and right. Do not give every block the same fade.
Limits: one WebGL painting visible at a time where possible, two at most; everything obeys the existing Pause button and reduced motion.

## 4. Code in the pack
| File in `polish/lib/` | Copy to | Use |
|---|---|---|
| `living-painting.js`, `.d.ts`, `LivingPainting.tsx`, `.module.css` | `components/living/` | animates ONE flat painting: blue leaves sway, water ripples, mist drifts, lanterns glow, birds or leaves cross |
| `paintings.ts` | `components/living/` | per-painting regions, as fractions of the image |
| `Reveal.tsx` | `components/living/` | safe scroll reveal |
| `RatingChart.tsx`, `.module.css` | `components/coding/` or `living/` | fixed chart |
| `SpotlightCard.tsx`, `.module.css` | `components/living/` | hover and focus effect |
| `scroll-effects.css`, `align.css` | import in `app/globals.css` | sticky stack, progress, parallax, underline, one left edge |
| `MotionProvider.tsx`, `motion.css` | only if you do not already have them | shared Pause state |
| `tests/polish-gates.spec.ts` | `e2e/` | broken characters, one left edge, consistent numbers |
Tested in a copy of the GitHub version of this repo: typecheck, lint, build; in headless Chromium the three paintings moved and stayed still under reduced motion, the reveal ran on scroll, and the chart drew one continuous line. NOT tested: `scroll-effects.css`, `align.css`, `SpotlightCard` behaviour, the gate tests, real phones, Safari, Firefox, frame rate. Test those yourself.

Example:
```tsx
<Reveal kind="wash">
  <LivingPainting src="/assets/.../about-stream.webp" alt="Climber reading beside a stream" width={1536} height={1024} config={PAINTINGS.about} />
</Reveal>
```
Tuning a painting: use the ORIGINAL file, not a screenshot. Draw each rect over it at 50% opacity and check. `sway` moves only blue pixels inside `rect`; put people and anything rigid inside `still`. Keep sway at 2 to 3 px and water at 1 to 2 px. Check edges at 200% zoom.
Numbers to tag for the tests: `data-metric="codechef-rating"`, `data-metric="solved-total"`.

## 5. Every page and section, step by step
Format: idea / layout / arrive / breathe / answer / connect.

### 5.1 Navigation and page change
Idea: calm and exact. Layout: logo on the shared left edge; merge "Search" and menu if they overlap in purpose. Arrive: none after first load. Answer: `.linkline`; the active item keeps its underline; scroll `.progress` under the bar on long pages. Connect: React `<ViewTransition>` between routes (check the guide for the installed Next version in `node_modules/next/dist/docs/`; older versions need a flag); the project thumbnail morphs into the case study art.

### 5.2 Home hero (I like it: protect it)
Keep art, tree wind and leaves. Add: name lines rise 16 px, 70 ms apart; a faint bird pair once every 20 s; hero art moves slightly slower than text (`.parallax` on a wrapper around the whole stage, never on one layer of it).

### 5.3 Home numbers: "stone ledger"
No box grid. Four numbers stand on four painted stones along the path that leaves the hero. Accent amber. Arrive: stones settle left to right, numbers count up once. Breathe: mist passes behind. Answer: hover or focus shows source and date. Connect: the path continues into LifeLink.

### 5.4 Home LifeLink flagship (crimson)
Full-width, not a card. Art 7 columns bleeding to the edge, text 5 on the shared edge. Arrive: art washes on, text rises. Breathe: petals drift (`drift.kind: "petal"`), mist. Answer: pointer near the drop makes it swell 2%. Connect: the crimson ribbon becomes the workflow trail.

### 5.5 Home workflow
Make the diagram large (at least 420 px high) on a painted mountain trail; labels 14 px. The list stays sticky while the trail panel scrolls; click or arrows move a walker along the path and ink the trail; details cross-fade. Autoplay only once, stoppable.

### 5.6 Home other projects (plum, amber, pine)
LogInsight and CloudResilience as two sticky cards that stack (`.stack`, `--i: 0` and `1`). The four smaller ones in `SpotlightCard`, each with one motif on hover or focus: two curves and a gate, tokens through a pipe, oldest batch leaving first, a signal wave labelled synthetic.

### 5.7 Home coding and GitHub strip, About, Connect
Coding strip: night coast with water shimmer and a beacon glow. About: living stream painting at least half width. Connect: the dawn painting full width; sun rises on arrive, birds cross, mist drifts.

### 5.8 Projects page: "the bridge walk"
Opening: centred heading over a FULL-WIDTH living bridge (not the right-column template). Flagships: three full-width sticky stacked panels, each with its own accent; art and text swap sides. Filter: chips reorder with a view transition and announce the count. Rest: 2-column spotlight grid. Long disclaimers move into an "Evidence and limits" disclosure: one visible line, full text on open.

### 5.9 Case studies (accent of the project)
Opening: large undimmed art behind a paper panel. Then a two-column story: LEFT sticky system diagram, RIGHT the sections. As each section reaches the middle, its part of the diagram lights and a packet travels there. Problem as one big sentence; decisions as three flip-open cards (choice, why, cost); evidence as a ledger; limits once, in one calm box. Remove the large 01 to 07 numerals unless it is a real sequence. End: next project art that grows into the next page.

### 5.10 Coding page: "the stairway" (amber)
Opening: stairway painting full height on the LEFT, text right. Platforms are not five equal boxes: the main one (CodeChef) large, four stations up a stair line, each with a flag that rises on arrive and a small difficulty bar only where data exists. Chart: `RatingChart`, continuous, points selectable, latest value large. Below it the milestone table inside a disclosure. Say the date and source once.

### 5.11 GitHub page: "lantern timeline" (pine)
Opening: living beacon painting full width with the heading on the sky. Featured: three repositories in spotlight cards with real language and last push. Then a horizontal lantern timeline built from the real push dates; a lantern lights when selected. Then one searchable list with rows that stagger in. Language bars grow on arrive and filter the list on click. Do NOT draw a contribution heatmap unless you fetch real contribution data.

### 5.12 About page: "stepping stones" (pine)
Opening: living stream painting wide, text below on the left. "How I work" becomes four stepping stones across the water: Understand, Build, Verify, State limits; each opens on tap. Education as one clean line. Milestones along the riverbank, revealing alternately.

### 5.13 Journey, Skills map, Learning
Journey: one winding trail, entries alternate on desktop, one column on mobile, markers bloom on arrive. Skills map: one spring, six streams; selecting a stream makes it flow and lists the proof projects. Learning: five saplings with honest status words, no percentages.

### 5.14 Contact (apricot)
Keep the dawn art you have. Add `LivingPainting` birds, mist and sun glow. Email: one large button, copy gives "Copied" and one falling leaf.

### 5.15 Quick review (the page recruiters read)
Clean, not animated: a one-screen summary at 1440 (name, role, education, three projects with one result or decision each, skills, links), a small sticky index, one small painted mark. Hover and focus states only. Print CSS: one page, black on white, no nav or art. Check in print preview.

### 5.16 Footer and 404
Footer: ink ridge in the painting style with drifting mist; columns on the shared edge. 404: broken bridge in mist, two clear buttons, light theme.

## 6. Artwork to produce
Style line before every prompt: "Loose watercolour and ink wash on cool white cotton paper, visible pigment edges, dry-brush granite, cobalt blue foliage, soft mist, large calm paper, no text, no logo, no frame, not 3D, not vector, not photo." Attach the home hero as style reference.
Needed: LifeLink (crimson ribbon over a mountain valley), LogInsight (lens over a plum ink contour map), CloudResilience (stone tower above clouds with a blue shield banner), LLMQ (two streams meeting at a sluice gate), PharmaStock (mountain apothecary shelves, oldest jar in front), ForgeSense (water mill with amber signal ribbons), CAPS (stone aqueduct carrying lanterns), Hospital (hillside rest house), DSA (branching pine), FWD (stone steps under construction), footer ridge.
Each: 3:2 at 1536x1024 or larger, WebP under 220 KB, calm edges that fade to paper, lower third free enough for mist. Label "Concept art". If you cannot generate images, list every prompt in `polish/ASSETS_NEEDED.md` and ask me; do not fake them with gradients or clip art.

## 7. Order of work (stop after each)
1. P1 to P4: truth and bugs.
2. Alignment, fonts, colour tokens.
3. Motion files wired; home page.
4. Projects and case studies.
5. Coding and GitHub.
6. About, Journey, Skills, Learning, Contact, footer, 404.
7. Quick review, accessibility, performance, final two-pass check from a clean `npm ci`.

## 8. Accepted only when
- All P-items closed with before and after pictures.
- `polish-gates.spec.ts` passes without loosening it.
- No two pages share an opening layout.
- Each page shows visible life within 3 s (except Quick review); text is steady.
- No sideways scroll at 320, 390, 768, 1440, 1910; no text under 12 px.
- Lighthouse mobile: performance 85 or more, accessibility 95 or more; no layout shift; smooth scrolling on my laptop.
- You list what you could not test.

Start now with phase 1: reproduce P1 to P4, show me the causes and your fix plan, then wait.
