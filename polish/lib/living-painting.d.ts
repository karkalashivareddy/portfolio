export type PaintingConfig = {
  sway?: { rect: number[]; px: number; still?: number[] };
  water?: { rect: number[]; px: number };
  mist?: { rect: number[]; strength: number };
  glows?: number[][];
  drift?: { kind: "leaf" | "petal" | "bird"; count: number; rect: number[] };
};
export function livingPainting(
  gl: HTMLCanvasElement, fx: HTMLCanvasElement, src: string, config: PaintingConfig,
): Promise<{ setPaused(v: boolean): void; destroy(): void } | null>;
