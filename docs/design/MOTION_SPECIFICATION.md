# Motion Specification — The Invisible Engineer

## Shared engine

One persistent Three.js 0.187.0 canvas is dynamically imported for `/`. Native document scroll and one passive listener schedule a single `requestAnimationFrame`; actual section offsets map to normalized 0–1 progress. A typed keyframe registry interpolates camera position and target, field of view, core position/rotation, structural spread, light intensity and scene background. Core shell panels separate with progress. Copper pulses move deterministically along authored curves. The camera `lookAt` is currently used rather than quaternion slerp. No scroll hijacker, GSAP, Lenis, Theatre.js or multiple RAF controllers are installed.

The user motion button and OS `prefers-reduced-motion` set scene progress to the opening pose and stop the animation loop; semantic chapters and controls remain available. Tab-hidden state stops rendering. Context loss records `data-context=lost` and returns to the poster/HTML fallback; restoration resumes the renderer. ResizeObserver updates aspect/FOV/DPR. A low DPR cap is used (1.15 mobile, 1.55 desktop) and may step down when long frames persist. The scene is not benchmarked on physical devices yet.

| Chapter | Scene state / transition | Camera and geometry behavior | Text and interaction | Reduced-motion / fallback |
|---|---|---|---|---|
| Awakening 0/7 | Complete opening state | Camera `(0.2,0.15,8.15)`, open-loop core at right, closed shell | Name, degree, links immediately visible | Poster + semantic HTML; motion stops at this state |
| Origin 1/7 | Dark environment interpolates to warm ivory | Camera `(0.6,0.25,7.55)`, yaw toward open aperture; small component spread | Editorial identity and focus | Same HTML and poster |
| Logic 2/7 | Warm stone/ivory | Camera `(-0.35,0.2,6.9)`; small structural separation | BFS step/reset controls and live textual state | Controls remain usable; static graph/step list |
| Invisible World 3/7 | Ivory to obsidian | Camera approaches to z≈6.45, lattice and shell separate | CAPS layer selector and source link | Accessible text layers; scene frozen |
| Forge 4/7 | Restrained ember/dark warm | Camera passes to z≈6.4; ribs spread and light rises | Stock/retry conceptual experiments | Deterministic outcomes remain textual |
| Exhibition 5/7 | Dark neutral gallery | Camera recedes; core moves to far right and shrinks to protect project evidence | Distinct source-informed project diagrams and links | Projects stay in document flow |
| Evolution 6/7 | Warm ivory | Camera pulls back; structure regathers | Dated coding snapshot and chronology | Static chronology |
| Beyond 7/7 | Dark horizon | Camera settles; structure opens and copper illumination remains | Contact links, Quick Review, back-to-top | Static composition and links |

## Input and timing

No compulsory intro, pinned section or forced wheel handling. Anchor links and browser history are native. Pointer interaction is not required for scene access. UI state transitions are approximately 120–250ms; scene travel is directly scroll controlled, with no delayed smoothing. Fast/reverse scroll samples any intermediate interpolation state. No audio or autoplay media is present.

## Verification

Playwright checks renderer initialization, nonzero draw calls/triangles, camera and object changes across chapters, reverse scroll, pause behavior, no-WebGL fallback and responsive overflow. Browser capture helper records normalized progress, camera/object values, draw calls and triangles, plus an actual forward/reverse WebM. Exact percentages and production-mode outputs are pending final capture. No physical GPU frame-time or repeated-navigation memory benchmark has been recorded; see `docs/portfolio/PERFORMANCE.md`.
