"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { StudioSceneHandle } from "../studio/studio-scene";

const chapters = [
  ["awakening", "Awakening"],
  ["origin", "Origin"],
  ["logic", "Logic"],
  ["invisible-world", "Invisible world"],
  ["forge", "The forge"],
  ["exhibition", "Exhibition"],
  ["evolution", "Evolution"],
  ["beyond", "Beyond"],
] as const;

type ExperimentKind = "logic" | "forge";
type SceneContextValue = { setExperiment: (kind: ExperimentKind, value: number) => void };
const SceneContext = createContext<SceneContextValue>({ setExperiment: () => undefined });

export function useWorldScene() {
  return useContext(SceneContext);
}

/** Native document scroll drives a single, reversible authored Three.js world. */
export default function WorldRuntime({ children }: { children: ReactNode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<StudioSceneHandle | null>(null);
  const progressRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const [systemReduced, setSystemReduced] = useState(false);
  const [indexVisible, setIndexVisible] = useState(true);
  const [sceneStatus, setSceneStatus] = useState<"loading" | "ready" | "fallback">("loading");
  const staticTier = systemReduced;
  const displayedSceneStatus = staticTier ? "static" : sceneStatus;
  const motionReduced = paused || systemReduced;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setSystemReduced(query.matches);
      if (!query.matches) setSceneStatus("loading");
    };
    update();
    query.addEventListener("change", update);
    return () => {
      query.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reducedNow = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (systemReduced || reducedNow) {
      canvas.dataset.renderer = "static-poster";
      canvas.dataset.ready = "false";
      return;
    }
    let cancelled = false;
    canvas.dataset.renderer = "pending";
    canvas.dataset.ready = "false";
    const setFallback = (message: string) => {
      if (cancelled) return;
      canvas.dataset.ready = "false";
      canvas.dataset.failure = message;
      setSceneStatus("fallback");
    };
    void import("../studio/studio-scene")
      .then(({ createStudioScene }) => {
        if (cancelled) return;
        try {
          const scene = createStudioScene(canvas, (detail) => {
            if (cancelled) return;
            Object.entries(detail).forEach(([key, value]) => {
              if (key.endsWith("Ms")) canvas.dataset[key] = String(value);
            });
            if (detail.context === "lost") setFallback("context-lost");
            if (detail.context === "restored") setSceneStatus("loading");
            if (detail.assets === "error") setFallback("render-failed");
            if (detail.assets === "ready") {
              canvas.dataset.ready = "true";
              canvas.dataset.failure = "";
              setSceneStatus("ready");
            }
          });
          sceneRef.current = scene;
          scene.update({ progress: progressRef.current, reducedMotion: motionReduced, timeline: "journey" });
        } catch (error) {
          console.error("The Architect scene could not start", error);
          setFallback("initialization-failed");
        }
      })
      .catch((error: unknown) => {
        console.error("The Architect scene module could not load", error);
        setFallback("scene-module-failed");
      });

    return () => {
      cancelled = true;
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
    // The scene lifetime is the home route lifetime; motion updates are handled separately.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [systemReduced]);

  useEffect(() => {
    sceneRef.current?.update({ progress: progressRef.current, reducedMotion: motionReduced, timeline: "journey" });
  }, [motionReduced]);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".invisible-engineer");
    if (!root) return;
    const sections = Array.from(root.querySelectorAll<HTMLElement>("[data-chapter]"));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = (section: HTMLElement) => section.setAttribute("data-motion-entered", "true");
    let revealObserver: IntersectionObserver | undefined;
    if (reduced || !("IntersectionObserver" in window)) {
      sections.forEach(reveal);
      root.dataset.chapterMotion = "static";
    } else {
      // Keep server content visible. Once hydrated, mark the opening chapter as
      // already entered and animate each later chapter once as it approaches.
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < innerHeight * 0.85 && rect.bottom > 0) reveal(section);
      });
      root.dataset.chapterMotion = "enabled";
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          reveal(entry.target as HTMLElement);
          revealObserver?.unobserve(entry.target);
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      sections.filter((section) => section.dataset.motionEntered !== "true").forEach((section) => revealObserver?.observe(section));
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = scrollY + Math.min(innerHeight * 0.2, 160);
      let current = 0;
      while (current < sections.length - 1 && (sections[current + 1].getBoundingClientRect().top + scrollY) <= marker) current++;
      const section = sections[current];
      const start = section ? section.getBoundingClientRect().top + scrollY : 0;
      const next = sections[current + 1];
      const end = next ? next.getBoundingClientRect().top + scrollY : root.getBoundingClientRect().bottom + scrollY;
      const local = Math.max(0, Math.min(1, (scrollY - start) / Math.max(1, end - start)));
      const progress = Math.max(0, Math.min(1, (current + local) / Math.max(1, sections.length - 1)));
      progressRef.current = progress;
      const active = section?.dataset.chapter ?? "awakening";
      root.dataset.activeChapter = active;
      root.dataset.sceneProgress = progress.toFixed(3);
      root.style.setProperty("--ie-journey-progress", progress.toFixed(3));
      root.style.setProperty("--ie-hero-drift", (motionReduced ? 0 : (progress - 0.5) * 18).toFixed(1));
      sceneRef.current?.update({ progress, reducedMotion: motionReduced, timeline: "journey" });
      root.querySelectorAll<HTMLAnchorElement>(".ie-chapter-index a").forEach((anchor) =>
        anchor.hash.slice(1) === active ? anchor.setAttribute("aria-current", "location") : anchor.removeAttribute("aria-current"),
      );
      window.dispatchEvent(new CustomEvent("worldchapterchange", { detail: { chapter: active } }));
    };
    const onScroll = () => {
      setIndexVisible(false);
      if (!frame) frame = requestAnimationFrame(update);
    };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll, { passive: true });
    update();
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      revealObserver?.disconnect();
      delete root.dataset.chapterMotion;
      if (frame) cancelAnimationFrame(frame);
    };
  }, [motionReduced]);

  const setExperiment = useCallback((kind: ExperimentKind, value: number) => {
    sceneRef.current?.setExperiment(kind, value);
  }, []);
  const revealChapterIndex = () => setIndexVisible(true);

  return (
    <SceneContext.Provider value={{ setExperiment }}>
      <div
        id="main-content"
        className="invisible-engineer"
        data-active-chapter="awakening"
        data-art-tier={displayedSceneStatus === "ready" ? "realtime-three" : displayedSceneStatus === "static" ? "static-poster" : "poster-fallback"}
        data-motion-paused={motionReduced}
        data-scene-status={displayedSceneStatus}
      >
        <div className="ie-live-world" aria-hidden="true" data-scene-status={displayedSceneStatus}>
          <canvas ref={canvasRef} className="ie-live-canvas" data-world-renderer="three-webgl" />
        </div>
        {displayedSceneStatus === "fallback" && (
          <p className="ie-scene-fallback" role="status">Realtime graphics are unavailable; the static study and interactive chapters remain available.</p>
        )}
        <nav
          className="ie-chapter-index"
          aria-label="Chapter index"
          data-visible={indexVisible}
          onMouseEnter={revealChapterIndex}
          onMouseLeave={() => setIndexVisible(false)}
          onFocusCapture={revealChapterIndex}
        >
          <span className="ie-index-label">CHAPTERS</span>
          {chapters.map(([id, label], index) => (
            <a key={id} href={`#${id}`} data-label={label}>
              <span>{String(index).padStart(2, "0")}</span>{label}
            </a>
          ))}
          <button type="button" className="ie-motion-toggle" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>
            {paused ? "RESUME MOTION" : "PAUSE MOTION"}
          </button>
          <Link className="ie-index-review" href="/quick-review">QUICK REVIEW <ArrowUpRight size={13} /></Link>
        </nav>
        {!indexVisible && <button type="button" className="ie-index-reopen" onClick={revealChapterIndex}>CHAPTERS <span aria-hidden="true">↑</span></button>}
        {children}
      </div>
    </SceneContext.Provider>
  );
}
