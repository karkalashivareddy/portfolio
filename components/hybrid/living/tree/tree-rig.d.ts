export type LivingTreeRigOptions = {
  base: string;
  fallback?: string;
  groups: Array<{ src: string }>;
  pauseButton?: HTMLButtonElement | null;
  onPauseChange?: (paused: boolean) => void;
  reducedMotion?: boolean;
};

export class LivingTreeRig {
  constructor(canvas: HTMLCanvasElement, options: LivingTreeRigOptions);
  readonly ready: Promise<void>;
  readonly initError?: Error;
  readonly startedAt: number;
  paused: boolean;
  draw(now?: number): void;
  setPaused(value: boolean): void;
  setScrollProgress(progress: number): void;
  destroy(): void;
}
