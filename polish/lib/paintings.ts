import type { PaintingConfig } from "./living-painting";

/** Starting values measured on screen crops. Re-tune each rect on the real source file. */
export const PAINTINGS: Record<"about" | "github" | "coding", PaintingConfig> = {
  about: {
    sway: { rect: [0.45, 0, 0.55, 0.62], px: 3, still: [0.76, 0.34, 0.24, 0.26] }, // the climber never moves
    water: { rect: [0.1, 0.66, 0.8, 0.34], px: 2 },
    mist: { rect: [0, 0.3, 0.6, 0.4], strength: 0.55 },
    drift: { kind: "leaf", count: 10, rect: [0.55, 0.05, 0.4, 0.3] },
  },
  github: {
    mist: { rect: [0, 0.38, 0.85, 0.5], strength: 0.7 },
    glows: [[0.882, 0.713, 0.03], [0.694, 0.438, 0.02], [0.844, 0.27, 0.018]],
    drift: { kind: "bird", count: 3, rect: [0.05, 0.08, 0.5, 0.25] },
  },
  coding: {
    mist: { rect: [0, 0.45, 0.8, 0.5], strength: 0.65 },
    drift: { kind: "bird", count: 4, rect: [0, 0.05, 0.45, 0.3] },
  },
};
