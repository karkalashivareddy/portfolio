"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./MobileSceneArtwork.module.css";

const assetRoot = "/assets/portfolio/architect/mobile-chapters-v28";
const sceneSource = (chapter: string) => chapter === "awakening"
  ? "/assets/portfolio/architect/architect-mobile-poster-v64.webp"
  : `${assetRoot}/${chapter}.webp`;

type Frame = { chapter: string; phase: "enter" | "leave" };

/**
 * Small-screen chapter artwork captured from the same authored Three.js world.
 * Desktop keeps the realtime renderer; this swaps lightweight scene plates as
 * the active semantic chapter changes, avoiding the multi-second mobile scene
 * initialization task while retaining the story's spatial color progression.
 */
export default function MobileSceneArtwork({ chapter }: { chapter: string }) {
  const activeRef = useRef("awakening");
  const requestRef = useRef(0);
  const [frames, setFrames] = useState<Frame[]>([{ chapter: "awakening", phase: "enter" }]);

  useEffect(() => {
    if (chapter === activeRef.current) return;
    const request = ++requestRef.current;
    let cancelled = false;
    const preload = new window.Image();
    preload.decoding = "async";
    preload.onload = () => {
      if (cancelled || request !== requestRef.current) return;
      const previous = activeRef.current;
      activeRef.current = chapter;
      setFrames([{ chapter: previous, phase: "leave" }, { chapter, phase: "enter" }]);
      window.setTimeout(() => {
        if (request === requestRef.current) setFrames([{ chapter, phase: "enter" }]);
      }, 520);
    };
    preload.onerror = () => {
      if (!cancelled && request === requestRef.current) {
        // Keep the last valid scene plate visible if a derivative is missing.
        console.error(`Mobile scene artwork failed to load: ${chapter}`);
      }
    };
    preload.src = sceneSource(chapter);
    return () => { cancelled = true; };
  }, [chapter]);

  return <div className={styles.stage} aria-hidden="true" data-mobile-scene-artwork>
    {frames.map((frame) => <Image
      key={frame.chapter}
      className={`${styles.frame} ${frame.phase === "enter" ? styles.entering : styles.leaving}`}
      src={sceneSource(frame.chapter)}
      alt=""
      width={390}
      height={844}
      sizes="100vw"
      unoptimized
      draggable={false}
    />)}
  </div>;
}
