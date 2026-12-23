"use client";

import { useEffect, useRef, useState } from "react";
import { SCENES, livingTree } from "./wind";
import { useMotion } from "./MotionProvider";
import styles from "./LivingTree.module.css";

const DIR = "/assets/living";
const MOBILE = "(max-width: 700px)";

export default function LivingTree() {
  const root = useRef<HTMLDivElement>(null);
  const gl = useRef<HTMLCanvasElement>(null);
  const leaves = useRef<HTMLCanvasElement>(null);
  const api = useRef<{ setPaused(value: boolean): void; destroy(): void } | null>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [mobile, setMobile] = useState(false);
  const { paused, reduced } = useMotion();

  useEffect(() => {
    const media = window.matchMedia(MOBILE);
    const update = () => setMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.01 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const glCanvas = gl.current;
    const leafCanvas = leaves.current;
    if (!visible || paused || reduced || !glCanvas || !leafCanvas) {
      api.current?.destroy();
      api.current = null;
      setReady(false);
      return;
    }

    let cancelled = false;
    let instance: { setPaused(value: boolean): void; destroy(): void } | null = null;
    const timer = window.setTimeout(() => {
      void livingTree(glCanvas, leafCanvas, {
        base: `${DIR}/${mobile ? "mobile" : "desktop"}-base.webp`,
        canopy: `${DIR}/${mobile ? "mobile" : "desktop"}-canopy.webp`,
        scene: mobile ? SCENES.mobile : SCENES.desktop,
        onLost: () => { if (!cancelled) setReady(false); },
      }).then((tree) => {
        if (cancelled) { tree?.destroy(); return; }
        instance = tree;
        api.current = tree;
        if (tree) setReady(true);
      }).catch(() => setReady(false));
    }, 120);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      instance?.destroy();
      if (api.current === instance) api.current = null;
      setReady(false);
    };
  }, [visible, paused, reduced, mobile]);

  return (
    <div ref={root} className={styles.viewport} aria-hidden="true">
      <div className={styles.stage}>
        <picture>
          <source media={MOBILE} srcSet={`${DIR}/mobile-hero.webp`} />
          <img src={`${DIR}/hero-landscape.webp`} alt="" width="1536" height="1024" fetchPriority="high" decoding="async" />
        </picture>
        <canvas ref={gl} data-ready={ready} />
        <canvas ref={leaves} data-ready={ready} />
      </div>
    </div>
  );
}
