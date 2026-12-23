# Polish progress — 2026-12-23

## Approved scope completed

- Created and pushed restore branch `codex/polish-phase1-restore-2026-12-23`; baseline commit `11cf306`.
- Phase 1: Home, Coding and Quick Review now call the shared `getCodolioSnapshot()` selector. Fallback totals derive from platform records. `solved-total` and `codechef-rating` values match across the three pages and carry the snapshot source date.
- Phase 1: Replaced the old month-position polyline with the contest-order SVG chart. Kept the recorded milestone table and historical date note. Removed the old polyline, point-marker and trace CSS. Chart points work with keyboard focus and Space/Enter; reduced-motion and Pause show the complete line.
- Phase 1: Cleaned mojibake from source and data files. Source scan for the requested byte-artifact patterns passes.
- Phase 2: Added self-hosted Instrument Serif and Manrope, shared paper/ink/accent tokens, and a 1200 px alignment container. Eight routes align at 1440 and 1910. Quick Review remains its own print layout.
- No `app/effects.css` was added and no Home effects were started.

## Verification

- `npm run typecheck`: passed.
- Scoped ESLint on changed app/component files: passed.
- `npm run build` with isolated `.next-polish-final`: passed.
- `e2e/polish-gates.spec.ts`: encoding, shared metric, alignment (1440/1910), and chart keyboard/reduced-motion checks run against the final build; 13 passed against the final build.
- Visual captures at 1440 and 390 are in `.local-review/polish-2026-12-23/{before,after}`. `after/report.json` records route status, horizontal overflow, metric text and alignment edges.

## Next executable task

Continue with the Home effects only after owner review: implement one Home row at a time from the effects map, capture 1440/390 before and after, and review the recordings.
