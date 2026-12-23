export type CanvasRigOptions = {
  base: string;
  fallback?: string;
  groups: Array<{ src: string }>;
  sprouts: Array<{ src: string }>;
  pauseButton?: HTMLButtonElement | null;
  onPauseChange?: (paused: boolean) => void;
  reducedMotion?: boolean;
};

export class LivingTreeRig {
  constructor(canvas: HTMLCanvasElement, options: CanvasRigOptions);
  readonly ready: Promise<void>;
  readonly initError?: Error;
  paused: boolean;
  setPaused(value: boolean): void;
  setScrollProgress(progress: number): void;
  destroy(): void;
}
