"use client";

import { useEffect, useRef, useState } from "react";
import { useMotion } from "./MotionProvider";
import type { PaintingConfig } from "./living-painting";
import styles from "./LivingPainting.module.css";

type Props = { src: string; alt: string; width: number; height: number; config: PaintingConfig };

/** Real <img> first. WebGL only when near the screen and motion is allowed; freed when far away. */
export default function LivingPainting({ src, alt, width, height, config }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const layers = useRef<HTMLDivElement>(null);
  const api = useRef<{ setPaused(v: boolean): void; destroy(): void } | null>(null);
  const { paused } = useMotion();
  const pausedNow = useRef(paused);
  const [near, setNear] = useState(false);
  const [wanted, setWanted] = useState(false);
  if (!paused && !wanted) setWanted(true);

  useEffect(() => { pausedNow.current = paused; api.current?.setPaused(paused); }, [paused]);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const host = layers.current;
    if (!near || !wanted || !host) return;
    let cancelled = false;
    const gl = document.createElement("canvas"), fx = document.createElement("canvas");
    for (const c of [gl, fx]) { c.setAttribute("aria-hidden", "true"); host.appendChild(c); }
    void import("./living-painting").then(async ({ livingPainting }) => {
      const scene = await livingPainting(gl, fx, src, config);
      if (cancelled) { scene?.destroy(); return; }
      api.current = scene;
      scene?.setPaused(pausedNow.current);
      if (scene) host.dataset.ready = "true";
    }).catch(() => { /* the painting stays */ });
    return () => { cancelled = true; api.current?.destroy(); api.current = null; delete host.dataset.ready; gl.remove(); fx.remove(); };
  }, [near, wanted, src, config]);

  return (
    <div ref={box} className={styles.box} style={{ aspectRatio: `${width} / ${height}` }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      <div ref={layers} className={styles.layers} />
    </div>
  );
}
