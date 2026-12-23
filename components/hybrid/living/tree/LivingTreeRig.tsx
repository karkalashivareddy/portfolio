'use client';

import { useEffect, useRef } from 'react';
import branchMaskAsset from './branch-groups-mask.png';
import mobileBranchMaskAsset from './mobile-branch-groups-mask.png';
import { LivingTreeRig as TreeRig } from './tree-rig-remap.js';
import styles from './LivingTreeRig.module.css';

type LivingTreeRigProps = {
  className?: string;
  label?: string;
  paused?: boolean;
  source?: string;
  mobileSource?: string;
  fallbackSource?: string;
  sproutSources?: string[];
  mobileSproutSources?: string[];
  onPauseChange?: (paused: boolean) => void;
  scrollProgress?: number;
  fit?: 'contain' | 'cover';
  objectPosition?: [number, number];
  mobileFit?: 'contain' | 'cover';
  mobileObjectPosition?: [number, number];
  canvasBackground?: string;
};

type ImageAsset = string | { src: string };
const assetUrl = (asset: ImageAsset) => typeof asset === 'string' ? asset : asset.src;
const assetRoot = '/assets/portfolio/hybrid-09-10/living/';
const defaultDesktopSprouts = [2, 1].map((n) => `${assetRoot}desktop-canopy-growth-leaf-${n}.webp`);
const defaultMobileSprouts = [2, 1].map((n) => `${assetRoot}mobile-canopy-growth-leaf-${n}.webp`);
const defaultObjectPosition: [number, number] = [0.5, 0.5];

export default function LivingTreeRig({
  className,
  label = 'Cobalt tree canopy with attached foliage forming and a gently moving peripheral branch',
  paused = false,
  source,
  mobileSource,
  fallbackSource,
  sproutSources,
  mobileSproutSources,
  onPauseChange,
  scrollProgress,
  fit = 'contain',
  objectPosition = defaultObjectPosition,
  mobileFit,
  mobileObjectPosition,
  canvasBackground = '#f7f4ed',
}: LivingTreeRigProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pauseRef = useRef<HTMLButtonElement>(null);
  const rigRef = useRef<TreeRig | null>(null);
  const pauseChangeRef = useRef(onPauseChange);
  const scrollProgressRef = useRef(scrollProgress);

  useEffect(() => { pauseChangeRef.current = onPauseChange; }, [onPauseChange]);
  useEffect(() => { scrollProgressRef.current = scrollProgress; }, [scrollProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const mobile = window.matchMedia('(max-width: 600px)').matches;
    const base = source ?? (mobile ? mobileSource : undefined) ?? (mobile ? '/assets/portfolio/hybrid-09-10/mobile-hero-cover.webp' : '/assets/portfolio/hybrid-09-10/hero-landscape.webp');
    const sprouts = (mobile ? mobileSproutSources : sproutSources) ?? (mobile ? defaultMobileSprouts : defaultDesktopSprouts);
    const rig = new TreeRig(canvas, {
      base,
      fallback: fallbackSource ?? (mobile ? '/assets/portfolio/hybrid-09-10/mobile-hero-cover.webp' : '/assets/portfolio/hybrid-09-10/hero-landscape.webp'),
      branchMask: assetUrl(mobile ? mobileBranchMaskAsset : branchMaskAsset),
      sprouts: sprouts.map((src) => ({ src })),
      fit: mobile ? (mobileFit ?? fit) : fit,
      objectPosition: mobile ? (mobileObjectPosition ?? objectPosition) : objectPosition,
      background: canvasBackground,
      pauseButton: pauseRef.current,
      onPauseChange: (value: boolean) => pauseChangeRef.current?.(value),
    });
    rigRef.current = rig;
    let frame = 0;
    const syncScroll = () => {
      if (scrollProgressRef.current !== undefined) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = canvas.getBoundingClientRect();
        const span = Math.max(1, window.innerHeight + rect.height);
        rig.setScrollProgress((window.innerHeight - rect.top) / span);
      });
    };
    window.addEventListener('scroll', syncScroll, { passive: true });
    syncScroll();
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', syncScroll); rig.destroy(); };
  }, [fallbackSource, fit, mobileFit, mobileObjectPosition, mobileSource, objectPosition, source, sproutSources, mobileSproutSources, canvasBackground]);

  useEffect(() => { rigRef.current?.setPaused(paused); }, [paused]);
  useEffect(() => { if (scrollProgress !== undefined) rigRef.current?.setScrollProgress(scrollProgress); }, [scrollProgress]);

  return (
    <figure className={[styles.frame, className].filter(Boolean).join(' ')}>
      <canvas ref={canvasRef} className={styles.canvas} role="img" aria-label={label} />
      <figcaption className={styles.description}>The approved original landscape stays intact while source-derived leaf clusters form from selected bare branch endpoints. The branches respond through a smooth, source-coordinate inverse warp and the added leaves sway from their attachment points.</figcaption>
      <button ref={pauseRef} className={styles.pause} type="button" aria-pressed={paused}>
        {paused ? 'Play tree motion' : 'Pause tree motion'}
      </button>
    </figure>
  );
}
