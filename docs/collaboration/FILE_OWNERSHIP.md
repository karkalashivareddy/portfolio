# File ownership and integration boundary

## Lead ownership — active

Codex exclusively owns the existing dirty portfolio tree and any integration: components/world/**, components/studio/**, components/experience/**, pp/globals.css, pp/layout.tsx, components/layout/**, all pp/projects/** and components/projects/**, components/coding/**, components/github/**, all data and lib/**, API/admin/proxy/config, lockfiles, e2e/**, release/acceptance docs and current production routes. Workers must not edit these files or run build/test commands against the main .next directory.

## Active isolated workers

- P1-01 Antigravity writes only to C:\Users\karka\portfolio-workers\run-20261218-185838\antigravity-architect-model\output\. Its inputs are four visual-master images, four current route captures, the locally licensed Three.js 0.187 module, and a scoped task file. It does not receive repository source or credentials. Draft outputs are not runtime-imported.
- P1-02 Kilo is a screenshot-only reviewer in C:\Users\karka\portfolio-workers\run-20261218-185838\kilo-visual-critique\. It runs the read-only sk agent; no file writes or shell are authorized by its task. Windows OS sandbox is unavailable in Kilo, so no repository source is supplied. Returned critique is reviewed as untrusted text.

## Shared contracts and handoff

- Creative target: docs/design/VISUAL_CONTRACT.md, CREATIVE_SPECIFICATION.md, STORYBOARD.md, MOTION_SPECIFICATION.md, ACCEPTANCE_MATRIX.md; latest owner attachment Section 11 refines pixel and motion targets.
- Scene/runtime: StudioSceneHandle, one persistent home renderer and native normalized page progress. Codex owns adapters and integration.
- Project contract: exact verified project slug/source/status/role/limitations from data/projects.ts, data/caseStudies.ts and repository evidence. No real user/donor data, fake UI screenshots or invented metrics.
- Asset contract: each model/artwork needs editable source, provenance/license, dimensions/size, intended placement and a rendered browser/prototype comparison. Concept artwork is never a model or app screenshot.

No wholesale folder copy, merge or automatic import. Compare the worker's actual output file list to its allowlist, inspect the code/assets in a separate preview, verify provenance and hashes, then integrate individual accepted files. Rejected drafts remain isolated. No commit, push, merge or deployment is authorized by the collaboration prompt.

Checkpoint and worker ledger: .local-review/orchestration/run-20261218-185838/ (ignored local review artifacts). See ORCHESTRATION_STATE.md and TASK_REGISTRY.md for current process state.
