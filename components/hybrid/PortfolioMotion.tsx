"use client";

import { useEffect } from "react";
import { useMotion } from "../living/MotionProvider";
import styles from "./HybridHome.module.css";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

const documentTop = (element: HTMLElement) => {
  let top = 0;
  let current: HTMLElement | null = element;
  while (current && current !== document.body) {
    top += current.offsetTop;
    current = current.offsetParent instanceof HTMLElement ? current.offsetParent : null;
  }
  return top;
};

/** Scroll-linked work stays reversible and runs only while motion is allowed. */
export default function PortfolioMotion() {
  const { paused, reduced } = useMotion();

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".hybrid-home");
    if (!root || paused || reduced) return;
    const featured = root.querySelector<HTMLElement>(`.${styles.featured}`);
    const folio = root.querySelector<HTMLElement>(`.${styles.folio}`);
    const trail = root.querySelector<SVGPathElement>(`.${styles.trailBridge} path`);
    const projects = [...root.querySelectorAll<HTMLElement>(`.${styles.projectCard}, .${styles.projectFeature}`)];
    if (!featured || !folio) return;
    root.dataset.motionReady = "true";

    let frame = 0;
    let featuredTop = documentTop(featured);
    let cardTops = projects.map(documentTop);
    const update = () => {
      frame = 0;
      const viewport = window.innerHeight || 1;
      const start = Math.max(0, featuredTop - viewport * 0.88);
      const progress = clamp((window.scrollY - start) / (viewport * 0.64));
      folio.style.setProperty("--folio-progress", progress.toFixed(4));
      if (trail) trail.style.strokeDashoffset = String(1 - progress);
      projects.forEach((card, index) => {
        const value = clamp((viewport * 0.84 - (cardTops[index] - window.scrollY) - 14) / (viewport * 0.48 - 14));
        card.style.setProperty("--project-reveal", value.toFixed(4));
      });
    };
    const requestUpdate = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    const measure = () => {
      featuredTop = documentTop(featured);
      cardTops = projects.map(documentTop);
      requestUpdate();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(featured);
    projects.forEach((card) => observer.observe(card));
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", measure, { passive: true });
    void document.fonts.ready.then(measure);
    update();

    return () => {
      observer.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", measure);
      folio.style.removeProperty("--folio-progress");
      delete root.dataset.motionReady;
      projects.forEach((card) => card.style.removeProperty("--project-reveal"));
      if (trail) trail.style.strokeDashoffset = "0";
    };
  }, [paused, reduced]);

  return null;
}
