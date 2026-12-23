# Architecture

The application remains on Next.js 16 App Router, React 19, TypeScript and Tailwind CSS 4. Home data is loaded server-side from the existing Codolio snapshot flow and passed into the homepage.

app/page.tsx renders WorldHome: semantic eight-chapter HTML, accessible native controls and one dynamically imported canvas. components/studio/studio-scene.ts owns one Three.js 0.187 scene, one camera, procedural core groups, lighting, resize and context lifecycle. Native scroll progress is mapped to typed camera/object/material keyframes; no scroll interception, GSAP, Lenis, Theatre.js or R3F is installed.

```mermaid
flowchart TD
  P[app/page.tsx] --> D[Codolio snapshot loader]
  P --> W[WorldHome semantic chapters]
  W --> R[dynamic Three.js scene]
  R --> G[authored procedural geometry]
  W --> I[BFS, inventory/retry, CAPS layer explorer]
  Q[/quick-review] --> T[typed profile and project data]
  X[/projects and case studies] --> T
  API[existing admin/data APIs] --> SEC[existing auth, validation and storage]
```

/studio-preview remains a separate three-moment technical scene lab. /quick-review, project archive/case studies, coding, GitHub, about, journey, learning, systems, contact, visual lab and existing admin/API routes remain. Scene-specific geometry does not replace source evidence. CaseStudyVisual is an authored HTML/CSS source-informed diagram; the app does not claim that it is a screenshot of the project UI.

Data freshness/caching and protected admin services remain in the existing modules. No new production API call or secret was added. A full manual authentication, webhook, fixture-guard and deployment-security review is still a release gate.
