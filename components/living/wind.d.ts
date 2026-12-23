export type Scene = { size: number[]; pivot: number[]; reach: number[]; amp: number; mist: number; spawn: number[]; leaves: number; leafSize: number[] };
export const SCENES: { desktop: Scene; mobile: Scene };
export function livingTree(
  gl: HTMLCanvasElement, leaves: HTMLCanvasElement,
  options: { base: string; canopy: string; scene?: Scene; onLost?: () => void },
): Promise<{ setPaused(v: boolean): void; destroy(): void } | null>;
