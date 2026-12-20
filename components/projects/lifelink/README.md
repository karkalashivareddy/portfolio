# LifeLink Flow Exhibit

Self-contained React/TypeScript exhibit for the LifeLink case study. It is an
editorial, single-path visualization of the documented LifeLink operational
path. The component is a feature for later manual integration; it is not an
entire route replacement.

## Design

Light warm-mineral canvas, dark graphite typography, fine lines, and restrained
LifeLink crimson. One continuous SVG polyline spans the composition, with a
node and label at each stage position. The layout recomposes for narrow
viewports: below 640px the SVG switches to a compact geometry set (viewBox
`0 0 420 260`) and the surrounding layout stacks. `prefers-reduced-motion`
disables the flow, signal and node animations.

## Files

- `LifelinkFlowExhibit.tsx`: component (React + TypeScript only; imports the
  CSS module; no Next.js APIs, no dependencies).
- `LifelinkFlowExhibit.module.css`: CSS module (no remote assets, no inline
  event handlers).
- `README.md`: this file.

## Integration

```tsx
import LifelinkFlowExhibit from "./LifelinkFlowExhibit";

<LifelinkFlowExhibit
  githubUrl="https://github.com/example/lifelink"
  projectStatus="Academic local demonstration"
/>
```

### Props

| Prop            | Type   | Required | Purpose                                                              |
| --------------- | ------ | -------- | -------------------------------------------------------------------- |
| `githubUrl`     | string | yes      | URL used by the small source link ("Source on GitHub").             |
| `projectStatus` | string | yes      | Status line shown in the masthead (for example, the value above).  |

## Behavior

- The documented operational path connects appointments, donation, screening,
  inventory, emergency requests, reservations, dispatch and delivery.
- Workflow stages are exposed as real buttons (mouse, touch, Enter, Space).
  The selected stage is announced through `aria-pressed` on the button, and
  clicking the active stage again clears the selection.
- The pathway is one continuous SVG polyline spanning the composition, with
  a node and label at each stage position.
- Selecting a stage highlights its node (crimson) and draws a signal along
  the segment that leads into it.
- The adjacent explanation region (`aria-live="polite"`) shows the selected
  stage's step, name and detail, or a prompt when nothing is selected.
- An architecture strip lists the verified architecture facts.
- The small source link uses `githubUrl`.
- `prefers-reduced-motion` disables the flow, signal and node animations.

## Verified limitations

- LifeLink is an academic local demonstration.
- Allocation suggestions are advisory; the exhibit makes no clinical claim.
- It is not clinically validated and is not a production deployment.
- The public README does not establish an individual or team contribution
  split; do not claim solo ownership or a team split.
- Nothing in this exhibit is described as reviewed in a browser; browser QA
  and integration are the responsibility of the lead agent.
