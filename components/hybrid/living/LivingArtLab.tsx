"use client";

import { useEffect, useRef, useState } from "react";
import LivingTreeRig from "./tree/LivingTreeRig";
import ValleyAtmosphere from "./atmosphere/ValleyAtmosphere";
import styles from "./LivingArtLab.module.css";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

/** Private, no-index visual harness. The public homepage is not changed until
 * the new source-matched rendering passes a real browser comparison here. */
export default function LivingArtLab() {
  const sceneRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [mobileArtwork, setMobileArtwork] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 620px)");
    const updateMedia = () => setMobileArtwork(media.matches);
    updateMedia();
    media.addEventListener("change", updateMedia);
    return () => media.removeEventListener("change", updateMedia);
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const updateProgress = () => {
      const rect = scene.getBoundingClientRect();
      const travel = Math.max(1, scene.offsetHeight - window.innerHeight * 0.55);
        const next = clamp((window.innerHeight * 0.4 - rect.top) / travel);
        setProgress(Math.round(next * 100) / 100);
    };
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateProgress();
      });
    };
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.01 });
    observer.observe(scene);
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const onVisibility = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const suspendMotion = paused || !visible;

  return (
    <div className={styles.lab}>
      <header className={styles.intro}>
        <p>Rendering study · Hybrid 09 + 10</p>
        <h1>One landscape, in motion.</h1>
        <div className={styles.introRow}>
          <p>Source-coordinate branches, foliage and valley atmosphere are evaluated against the approved artwork before they enter the portfolio.</p>
          <button type="button" className={styles.pause} aria-pressed={paused} onClick={() => setPaused((value) => !value)}>
            {paused ? "Resume landscape" : "Pause landscape"}
          </button>
        </div>
      </header>

      <section className={styles.sceneSection} ref={sceneRef} aria-label="Living landscape prototype">
        <div className={styles.scene}>
          <LivingTreeRig
            className={styles.treeRig}
            label="Animated approved cobalt landscape"
            paused={paused}
            scrollProgress={progress}
            onPauseChange={setPaused}
          />
          <div className={styles.atmosphere} aria-hidden="true">
            <ValleyAtmosphere artwork={mobileArtwork ? "mobile" : "desktop"} progress={progress} paused={suspendMotion} />
          </div>
        </div>
        <div className={styles.sceneCaption}>
          <span>Scroll position</span>
          <progress value={progress} max={1} aria-label="Landscape scroll progression" />
          <span>{Math.round(progress * 100)}%</span>
        </div>
      </section>

      <section className={styles.afterScene} aria-label="Reverse-scroll motion area">
        <p>Scroll upward and downward through this field to inspect whether the landscape settles cleanly in both directions.</p>
        <span>Keep the original art recognizable at every point.</span>
      </section>
    </div>
  );
}
