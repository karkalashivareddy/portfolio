# Performance measurements

Date: 2026-12-17. These are local lab measurements, not real-user field data. No field INP data exists.

## Lighthouse mobile runs

Lighthouse 13.9.0, headless Chrome on localhost, default mobile emulation and simulated throttling. Three cold runs per route. Results are median and observed worst (the largest value for time metrics).

| Route | Performance (median / worst) | Accessibility | Best practices | SEO | LCP (median / worst) | TBT (median / worst) | CLS | Transferred bytes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | 70 / 69 | 100 | 100 | 100 | 801 / 1,074 ms | 2,394 / 2,630 ms | 0 | 492,434 |
| `/quick-review` | 100 / 100 | 100 | 100 | 100 | 1,062 / 1,069 ms | 37 / 39 ms | 0 | 255,071 |

## Lighthouse desktop runs

Same Lighthouse version and local browser, with Lighthouse desktop preset and three cold runs per route.

| Route | Performance (median / worst) | Accessibility | Best practices | SEO | LCP (median / worst) | TBT (median / worst) | CLS | Transferred bytes |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | 70 / 68 | 100 | 100 | 100 | 312 / 403 ms | 772 / 978 ms | 0.0016 | 521,084 |
| `/quick-review` | 100 / 100 | 100 | 100 | 100 | 299 / 307 ms | 6 / 11 ms | 0 | 285,908 |

These runs are from the production build after prioritizing the responsive poster and before the last small camera framing and CSS chapter-index placement adjustments. Those final adjustments do not change the scene chunk or payload. The Lighthouse measurements have not been repeated after them.

## Additional local production trace

HeadlessChrome 159, Windows, 390×844 CSS viewport, cold browser context, no CPU or network throttling. `/`: 24 resources, 447,521 transferred bytes, 314,851 JS bytes, LCP 860 ms, CLS 0, renderer `three-webgl`, no browser errors. `/quick-review`: 12 resources, 203,675 transferred bytes, 156,817 JS bytes, LCP 128 ms, CLS 0, no browser errors. This is a separate unthrottled browser trace and must not be compared directly to simulated Lighthouse results.

## Diagnosis and limits

The immersive route misses both requested Lighthouse performance targets: mobile median 70 (target 85) and desktop median 70 (target 90). TBT also exceeds the 200 ms diagnostic budget (mobile median 2,394 ms; desktop median 772 ms). Lighthouse attributed approximately 5.4 seconds of CPU time to the Three.js chunk in the sampled trace, with a 2,096 ms long task; this is consistent with the 573 KB raw scene chunk. Prioritizing the static poster improved cold transfer and first paint, but did not resolve main-thread scene initialization. Removing the WebGL experience would erase a mandatory creative requirement. The chunk has not been moved off the main thread or reduced sufficiently, so this gate remains open. Quick Review met its mobile and desktop targets in all six sampled runs.

No physical phone GPU, frame-time percentile, dropped-frame, memory-cycle, Firefox/WebKit, or field Core Web Vitals measurements were performed. Do not infer them from these lab results. Profile the scene chunk and retest after any further graphics changes before a public release.

## 2026-12-18 current-candidate attempt

After the stylesheet selector cleanup and mobile chapter observer changes, Lighthouse 13.9.0 was run against the production server at `http://localhost:3211/`, headless Chrome on Windows with Lighthouse mobile preset. One usable cold run measured performance **91**, LCP **2,437ms**, TBT **86ms**, CLS **0** (`.local-review/performance/current-mobile-home-1.json`). The second report had null performance score/TBT; the third raised `PROTOCOL_TIMEOUT` in `FullPageScreenshot._resizeViewport` (`current-mobile-home-2.json`, `current-mobile-home-3.json`). This batch is invalid for median/worst and stopped before desktop or Quick Review.


## 2026-12-19 production candidate v26

Lighthouse 13.9.1, headless Chrome on Windows, against `http://127.0.0.1:3257/` and `/quick-review`, before the v27 source changes. Three cold comparable runs per route and device; JSON reports are in `.local-review/performance/v26/`.

| Route/device | Performance median / worst | LCP median / worst | TBT median / worst | CLS median | Transferred bytes median |
|---|---:|---:|---:|---:|---:|
| `/` desktop | 100 / 91 | 331 / 430 ms | 14 / 246 ms | 0.0184 | 387,338 |
| `/` mobile | 57 / 45 | 2,769 / 3,824 ms | 2,085 / 2,266 ms | 0.0007 | 514,157 |
| `/quick-review` desktop | 100 / 100 | 330 / 333 ms | 2 / 17 ms | 0 | 279,371 |

The mobile homepage fails the score, LCP and TBT targets. The Lighthouse long-task audit attributes the largest task (1,309 ms) to the shared JavaScript chunk that includes the Three.js runtime; additional 363 ms script and 373 ms document tasks were recorded. This is current evidence for an initialization bottleneck, not a field measurement. Desktop and Quick Review medians meet the score/LCP targets, but desktop's worst TBT is above 200 ms. The v27 source includes avatar articulation and isolated CSS corrections, so these v26 measurements do not verify v27. Repeat current-build measurements after optimizing mobile scene startup. No field INP, physical-device frame pacing or memory profile is claimed.
