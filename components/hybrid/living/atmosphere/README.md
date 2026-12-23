# Source-coordinate valley atmosphere

`ValleyAtmosphere` is a transparent overlay intended to occupy exactly the same CSS box as one approved landscape image. It does not load, crop, recolor, or replace that image. Desktop coordinates map to `hero-landscape.webp` (1536×1024); mobile coordinates map to `mobile-hero-cover.webp` (780×600). Keep `preserveAspectRatio="none"` and the overlay/image box edges aligned. If the image uses `object-fit: cover`, the overlay must share that same crop box; the preferred integration is a wrapper whose aspect ratio matches the source art.

## Source map

The clip paths are hand-traced in the native coordinate system after inspecting both source plates. They describe atmospheric channels inside visible valleys, and stop at the foreground ridge edges so fog is not painted across the near rock faces or path.

| Layer | Desktop coordinates / visual region | Mobile coordinates / visual region | Relative movement |
| --- | --- | --- | --- |
| Far | roughly x 0–1240, y 488–643; behind the distant central ridge chain | x 0–540, y 310–410; low left horizon behind the first ridge | 27 s, ±8 px vertical scroll response |
| Middle | x 0–1095, y 606–786; central valley below the middle ridge crest | x 0–462, y 375–495; channel between distant ridge and central slope | 19 s, ±14 px |
| Near | x 0–704, y 737–1024; left foreground valley, ending before the path/rock face | x 0–414, y 448–600; left basin ending before the main rock slope | 13 s, ±22 px |

Each clip region is an SVG path. A low-contrast lavender-white directional gradient remains inside it; three independently phased layers move slowly in opposite directions. The fog stays geographically constrained by the clip paths. The scroll response is an explicit normalized `progress` input rather than a document listener in this component.

## Integration contract

```tsx
<div className="artwork-wrapper">
  <img className="artwork" src="/assets/portfolio/hybrid-09-10/hero-landscape.webp" alt="" />
  <ValleyAtmosphere artwork="desktop" progress={progress} paused={paused} />
</div>
```

The wrapper must be positioned; the image and SVG both fill it. Pass `artwork="mobile"` alongside the mobile art source. Keep the existing page's reduced-motion and hidden-tab policy in its caller; this component independently disables ambient animation under `prefers-reduced-motion`. Set `paused` while offscreen, hidden, or user-paused. `progress` is clamped 0–1 and shifts near layers more than distant layers. The SVG is decorative and hidden from assistive technology; retain all landscape meaning in adjacent page content.

## Limits

This is an atmospheric overlay prototype, not a depth reconstruction of the painting. The masks are authored against visible silhouette contours; they do not infer mountain depth from a depth map. Review the source swap at the exact final image crop before integration. If any path crosses a ridge after cropping, adjust the path or wrapper mapping rather than raising opacity.
