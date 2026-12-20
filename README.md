# Karkala Shiva Reddy — The Invisible Engineer

A Next.js portfolio built as an eight chapter engineering story. The home route pairs semantic HTML with one persistent Three.js WebGL scene: an authored procedural metal-and-ceramic core, original geometry, physical materials, camera keyframes and group transforms driven by native document scroll. The graphics are decorative; the profile, projects, chapter navigation and experiments remain usable without WebGL.

**Deployment:** local production preview only. No public deployment URL is verified or advertised. **Résumé:** no approved PDF was found; `/quick-review` provides a verified print-friendly profile.

## Experience and routes

- `/` — Awakening, Origin, Logic, Invisible World, Forge, Exhibition, Evolution and Beyond.
- `/studio-preview` — three-moment scene prototype and normalized progress controls.
- `/quick-review` — fast recruiter view, source links, contact and print/save-to-PDF.
- `/projects` and `/projects/[slug]` — archive and evidence-led case studies.
- `/coding`, `/github`, `/about`, `/journey`, `/learning`, `/systems`, `/visual-lab`, `/contact` — supporting routes.
- Existing admin and API routes remain in place and require their configured server-side credentials.

The BFS example is a deterministic traversal of its displayed graph. The stock/retry example is a conceptual simulation; it does not execute database code. CAPS means **Command Argument Passing System** and is not a sandbox. ForgeSense telemetry and model metrics are synthetic and do not establish live-plant performance. Project status, stack and attribution are in `data/projects.ts` and linked case studies.

## Rendering and interaction

```mermaid
flowchart LR
  S[Native document scroll] --> P[Normalized journey progress]
  P --> K[Typed camera and scene keyframes]
  K --> C[Persistent Three.js renderer]
  C --> G[Camera, core groups, shells, lights]
  H[Semantic chapter HTML] --> I[Accessible navigation and experiments]
  P --> H
```

The scene uses custom `BufferGeometry` ribbons, cross-braces and split shell panels; Three.js physical/standard materials; a generated room environment; directional and point lighting; ACES tone mapping; adaptive pixel ratio; tab-visibility suspension; context-loss fallback; and disposal on unmount. Reduced motion and the pause control freeze the scene while document navigation continues. The visual measurements on the capture build reported 17–41 draw calls and approximately 26k–55k triangles depending on the chapter and visibility state; these are browser diagnostics, not frame-rate or device-performance claims.

The model is procedural Three.js geometry, not a Blender-authored GLB. The project diagrams are explicitly labeled system visualizations, not screenshots of running products. Generated concept studies are kept separate from implementation evidence. See `docs/design/ASSET_MANIFEST.md` and the captured review frames.

## Local development

Requirements: Node.js 20+ and npm.

```powershell
npm ci
npm run dev
```

Open `http://localhost:3000`. For production-mode review:

```powershell
npm run build
$env:PORT = '3211'
npm run start
```

Open `http://localhost:3211/` and `http://localhost:3211/quick-review`.

```powershell
npm run lint
npm run typecheck
npm run build
npm run test:e2e
npm audit
```

The Playwright suite starts its own production server on port 3210 and uses deterministic fixtures. It does not represent live Codolio/GitHub service availability. Two opt-in live upstream contract checks are skipped unless explicitly enabled. Do not set `PORTFOLIO_TEST_FIXTURES=1` in a deployment.

## Data, privacy and configuration

Coding and GitHub snapshots carry source, timestamp and freshness state. Upstream data failures fall back to dated committed snapshots; the home hero does not wait for them. Metrics retain source scope and should not be interpreted as independent measures of skill.

Configuration defaults are safe in `.env.example` and `lib/config.ts`:

- `GITHUB_TOKEN` raises the GitHub API rate limit when configured.
- `ADMIN_TOKEN` enables the protected admin session. With it unset, admin functionality stays disabled.
- `GITHUB_WEBHOOK_SECRET` enables signature-verified webhook deliveries.
- `NEXT_PUBLIC_SITE_URL` must only be set to a verified public host; it is currently unset.
- `CODOLIO_TTL_MS` and `GITHUB_TTL_MS` adjust cache freshness windows.
- `PORTFOLIO_TEST_FIXTURES` and `PORTFOLIO_FIXTURE_DIR` are test-only controls.

Never commit `.env`, real tokens, private project material or personal records. Current audit and review scope is recorded in `docs/portfolio/QA_REPORT.md`; clean npm audit results do not replace manual application-security testing.

## Design, evidence and review

- [Creative constitution](docs/design/CREATIVE_CONSTITUTION.md)
- [Visual specification](docs/design/VISUAL_SPECIFICATION.md)
- [Storyboard](docs/design/STORYBOARD.md)
- [Motion specification](docs/design/MOTION_SPECIFICATION.md)
- [Reference analysis](docs/design/REFERENCE_ANALYSIS.md)
- [Asset manifest](docs/design/ASSET_MANIFEST.md)
- [Visual review](docs/design/VISUAL_REVIEW.md)
- [Implementation status](docs/design/IMPLEMENTATION_STATUS.md)
- [Local review index and captures](docs/portfolio/review/index.html)
- [QA report](docs/portfolio/QA_REPORT.md)
- [Performance report](docs/portfolio/PERFORMANCE.md)
- [Release checklist](docs/portfolio/RELEASE_CHECKLIST.md)

The reference notes distinguish direct browser observation from pages that could not be loaded or motion that was not verified. No external site assets are included in the portfolio. See the review report for exact browser, screenshot, performance and accessibility limitations.
