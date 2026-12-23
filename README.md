# Karkala Shiva Reddy — Engineering Portfolio

A responsive portfolio for Karkala Shiva Reddy, a Computer Science undergraduate at KL University (B.Tech CSE, expected 2029). The experience follows the approved Hybrid 09 + 10 direction: editorial type and warm paper surfaces with the original cobalt landscape, restrained crimson project accents, and project-specific engineering exhibits.

## Routes

- `/` — profile introduction, selected LifeLink work, project exhibition, engineering links and contact.
- `/projects` — curated archive.
- `/projects/[slug]` — case studies and evidence exhibits for LifeLink, LogInsight, CloudResilience, LLM Quality Monitoring, CAPS, PharmaStock, ForgeSense and supporting coursework.
- `/coding` — dated platform records, verified achievements and coding history.
- `/github` — searchable and inspectable repository snapshot.
- `/about`, `/journey`, `/learning`, `/systems` — personal narrative, dated milestones, learning status and engineering relationships.
- `/contact` — direct email and profile links in the approved sunset landscape.
- `/quick-review` — compact recruiter profile with print support.

## Project evidence

The project pages distinguish repository-backed implementation from explanatory artwork. Concept artwork is labeled and is not presented as a product screenshot. Project status, contribution scope, technical decisions, testing notes and limitations are drawn from the project records in `data/projects.ts` and the corresponding case-study content.

The seven flagship exhibits show different documented flows: LifeLink request and fulfillment, LogInsight event analysis, CloudResilience service topology, LLM evaluation and quality gates, CAPS process execution, PharmaStock inventory and FEFO, and ForgeSense synthetic telemetry analysis. Simulated or synthetic states are labeled; they do not claim live production execution.

## Motion and accessibility

The home and Coding routes use the approved landscape artwork with a source-coordinate 2D canvas rig, source-derived foliage and a pause control. Valley atmosphere is clipped to traced regions of the source composition. These effects remain under visual refinement: the current raster artwork does not provide independent trunk, branch, foliage or mountain layers, so the full living-tree motion requirement is not yet accepted. Reduced-motion users receive a static landscape and the pause control is disabled.

The site keeps native scrolling, direct route access, semantic headings, keyboard-accessible project controls and responsive navigation. Full manual screen-reader and physical-device verification has not been recorded.

## Local development

Requirements: Node.js 20+ and npm.

```powershell
npm ci
npm run dev
```

Open `http://localhost:3000`.

For a production build and preview:

```powershell
npm run build
npm run start
```

The production server uses port 3000 unless `PORT` is set.

## Checks

```powershell
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

`npm run test:e2e` starts an isolated production server on port 3210 and uses deterministic fixtures. Two optional upstream contract checks are skipped unless live checks are explicitly enabled. Fixture mode must not be enabled in deployment.

## Configuration and data

Coding and GitHub records retain their source and retrieval date. Project descriptions avoid combining platform totals or claiming unsupported deployment and performance results.

Configuration defaults are in `.env.example` and `lib/config.ts`:

- `GITHUB_TOKEN` optionally raises the GitHub API rate limit.
- `ADMIN_TOKEN` enables the protected admin session; admin functionality stays disabled when unset.
- `GITHUB_WEBHOOK_SECRET` enables signature-verified GitHub webhook deliveries.
- `NEXT_PUBLIC_SITE_URL` should only be set to a verified public host. No public deployment URL is currently claimed.
- `CODOLIO_TTL_MS` and `GITHUB_TTL_MS` adjust cache freshness windows.
- `PORTFOLIO_TEST_FIXTURES` and `PORTFOLIO_FIXTURE_DIR` are test-only settings.

Never commit `.env` files, real tokens, private project material or personal records.

## Design and review records

- [Creative specification](docs/design/CREATIVE_SPECIFICATION.md)
- [Visual contract](docs/design/VISUAL_CONTRACT.md)
- [Acceptance matrix](docs/design/ACCEPTANCE_MATRIX.md)
- [Motion specification](docs/design/MOTION_SPECIFICATION.md)
