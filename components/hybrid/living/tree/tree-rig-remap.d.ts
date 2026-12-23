export type RemapRigOptions = {
  base: string;
  fallback?: string;
  branchMask: string;
  sprouts: Array<{ src: string }>;
  pauseButton?: HTMLButtonElement | null;
  onPauseChange?: (paused: boolean) => void;
  fit?: 'contain' | 'cover';
  objectPosition?: [number, number];
  background?: string;
  reducedMotion?: boolean;
};

export class LivingTreeRig {
  constructor(canvas: HTMLCanvasElement, options: RemapRigOptions);
  readonly ready: Promise<void>;
  readonly initError?: Error;
  setPaused(value: boolean): void;
  setScrollProgress(progress: number): void;
  destroy(): void;
}
