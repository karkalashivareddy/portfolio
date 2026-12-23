# Motion Specification

Canonical scene architecture and chapter keyframes are maintained in docs/design/MOTION_SPECIFICATION.md.

The main route uses native document scroll, one progress source, one Three.js renderer, and typed interpolated camera/object/material keyframes. No GSAP, Lenis or Theatre.js was added. Mobile/OS reduced motion freezes the scene at the opening pose; no-WebGL keeps semantic content and the poster.
