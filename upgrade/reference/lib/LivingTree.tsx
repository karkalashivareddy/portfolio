"use client";

import { useEffect, useRef, useState } from "react";
import { useMotion } from "./MotionProvider";
import styles from "./LivingTree.module.css";

const DIR = "/assets/living"; // copy public-layers/* here
const MOBILE = "(max-width: 700px)";

export default function LivingTree() {
  const gl = useRef<HTMLCanvasElement>(null);
  const leaves = useRef<HTMLCanvasElement>(null);
  const api = useRef<{ setPaused(v: boolean): void; destroy(): void } | null>(null);
  const { paused } = useMotion();
  const pausedNow = useRef(paused);
  const [ready, setReady] = useState(false);
  const [wanted, setWanted] = useState(false);

  // Download nothing until motion is actually allowed (reduced-motion users get the poster only).
  if (!paused && !wanted) setWanted(true);

  useEffect(() => { pausedNow.current = paused; api.current?.setPaused(paused); }, [paused]);

  useEffect(() => {
    if (!wanted) return;
    let cancelled = false;
    const mq = window.matchMedia(MOBILE);
    const start = async () => {
      api.current?.destroy(); api.current = null; setReady(false);
      const kind = mq.matches ? "mobile" : "desktop";
      try {
        const { livingTree, SCENES } = await import("./wind");
        if (cancelled || !gl.current || !leaves.current) return;
        const tree = await livingTree(gl.current, leaves.current, {
          base: `${DIR}/${kind}-base.webp`, canopy: `${DIR}/${kind}-canopy.webp`,
          scene: SCENES[kind], onLost: () => setReady(false),
        });
        if (cancelled || mq.matches !== (kind === "mobile")) { tree?.destroy(); return; }
        api.current = tree;
        tree?.setPaused(pausedNow.current);
        setReady(Boolean(tree));
      } catch { setReady(false); /* poster stays */ }
    };
    void start();
    mq.addEventListener("change", start);
    return () => { cancelled = true; mq.removeEventListener("change", start); api.current?.destroy(); api.current = null; };
  }, [wanted]);

  return (
    <div className={styles.viewport}>
      <div className={styles.stage}>
        <picture>
          <source media={MOBILE} srcSet={`${DIR}/mobile-hero-cover.webp`} />
          <img src={`${DIR}/hero-landscape.webp`} alt="A climber on a mountain path below a blue tree" fetchPriority="high" />
        </picture>
        <canvas ref={gl} data-ready={ready} aria-hidden="true" />
        <canvas ref={leaves} data-ready={ready} aria-hidden="true" />
      </div>
    </div>
  );
}
