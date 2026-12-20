"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { StudioSceneHandle } from "./studio-scene";

type MotionPreference = "system" | "on" | "off";
type SceneDiagnostics = { progress: number; chapter: string; camera: string; ready: boolean; cameraQuaternion: string; fov: number; objectPosition: string; objectRotation: string; geometryGroups: string[]; drawCalls: number; triangles: number };

declare global {
  interface Window {
    __ARCHITECT_SCENE__?: {
      getState: () => SceneDiagnostics;
      setProgress: (progress: number) => void;
    };
  }
}

const panelOpacity = (progress: number) => {
  const smooth = (value: number) => {
    const n = Math.max(0, Math.min(1, value));
    return n * n * (3 - 2 * n);
  };
  return [
    1 - smooth((progress - 0.08) / 0.16),
    smooth((progress - 0.08) / 0.16) * (1 - smooth((progress - 0.55) / 0.16)),
    smooth((progress - 0.55) / 0.16),
  ];
};

export default function StudioPrototype() {
  const experienceRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<StudioSceneHandle | null>(null);
  const progressRef = useRef(0);
  const reducedRef = useRef(false);
  const rafRef = useRef(0);
  const [sceneStatus, setSceneStatus] = useState<"loading" | "ready" | "fallback">("loading");
  const [systemReduced, setSystemReduced] = useState(false);
  const [motionPreference, setMotionPreference] = useState<MotionPreference>("system");
  const reducedMotion = motionPreference === "off" || (motionPreference === "system" && systemReduced);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setSystemReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    reducedRef.current = reducedMotion;
    sceneRef.current?.update({ progress: progressRef.current, reducedMotion, timeline: "prototype" });
  }, [reducedMotion]);

  useEffect(() => {
    const experience = experienceRef.current;
    const canvas = canvasRef.current;
    if (!experience || !canvas) return;
    let cancelled = false;
    const inspectMode = process.env.NODE_ENV === "development" && new URLSearchParams(window.location.search).has("inspect");
    const panels = Array.from(experience.querySelectorAll<HTMLElement>("[data-studio-copy]"));
    const scene = canvas.closest<HTMLElement>("[data-studio-scene]");

    const updateCopy = (progress: number) => {
      const opacities = panelOpacity(progress);
      const chapters = ["awakening", "origin", "architecture"];
      let active = chapters[0];
      for (let index = 0; index < panels.length; index++) {
        const panel = panels[index];
        const opacity = opacities[index] ?? 0;
        panel.style.opacity = String(opacity);
        const isActive = opacity >= 0.5;
        panel.setAttribute("aria-hidden", String(!isActive));
        panel.inert = !isActive;
        panel.style.pointerEvents = isActive ? "auto" : "none";
        if (isActive) active = chapters[index] ?? chapters[0];
      }
      experience.dataset.chapter = active;
      if (scene) scene.dataset.chapter = active;
      experience.style.setProperty("--progress", String(progress));
      return active;
    };

    const updateProgress = () => {
      rafRef.current = 0;
      const rect = experience.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / total));
      progressRef.current = progress;
      const active = updateCopy(progress);
      sceneRef.current?.update({ progress, reducedMotion: reducedRef.current, timeline: "prototype" });
      experience.dataset.progress = progress.toFixed(3);
      const state = sceneRef.current?.getState().camera ?? canvas.dataset.camera ?? "pending";
      if (inspectMode) {
        const output = experience.querySelector<HTMLOutputElement>("[data-studio-debug]");
        if (output) output.textContent = `${Math.round(progress * 100)}% / ${active.toUpperCase()} / CAMERA ${state}`;
      }
    };
    const schedule = () => {
      if (!rafRef.current) rafRef.current = requestAnimationFrame(updateProgress);
    };
    const onHash = () => schedule();
    const onScroll = () => schedule();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", onHash);
    updateProgress();

    void import("./studio-scene").then(({ createStudioScene }) => {
      if (cancelled) return;
      try {
        const mounted = createStudioScene(canvas, (detail) => {
          if (detail.context === "lost") setSceneStatus("fallback");
          if (detail.context === "restored") setSceneStatus("loading");
          if (detail.assets === "ready") {
            canvas.dataset.ready = "true";
            setSceneStatus("ready");
          }
          if (detail.assets === "error") {
            canvas.dataset.ready = "false";
            setSceneStatus("fallback");
          }
          if (detail.camera && experience) {
            experience.dataset.camera = String(detail.camera);
            experience.dataset.drawCalls = String(detail.meshes ?? 0);
          }
          if (detail.rotation) canvas.dataset.rotation = String(detail.rotation);
          if (detail.object) canvas.dataset.object = String(detail.object);
        });
        sceneRef.current = mounted;
        mounted.update({ progress: progressRef.current, reducedMotion: reducedRef.current, timeline: "prototype" });
        updateProgress();
      } catch (error) {
        console.error("Architect WebGL initialization failed", error);
        canvas.dataset.ready = "false";
        setSceneStatus("fallback");
      }
    }).catch((error: unknown) => {
      console.error("Architect scene module failed to load", error);
      setSceneStatus("fallback");
    });

    if (inspectMode) {
      experience.classList.add("is-inspecting");
      window.__ARCHITECT_SCENE__ = {
        getState: () => ({
          progress: progressRef.current,
          chapter: experience.dataset.chapter ?? "awakening",
          ...(sceneRef.current?.getState() ?? { camera: canvas.dataset.camera ?? "pending", cameraQuaternion: "", fov: 0, objectPosition: "", objectRotation: "", geometryGroups: [], drawCalls: 0, triangles: 0 }),
          ready: canvas.dataset.ready === "true",
        }),
        setProgress: (value) => {
          const rect = experience.getBoundingClientRect();
          const start = rect.top + window.scrollY;
          const distance = Math.max(1, rect.height - window.innerHeight);
          window.scrollTo({ top: start + Math.max(0, Math.min(1, value)) * distance, behavior: "instant" });
          schedule();
        },
      };
    }

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onHash);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      sceneRef.current?.dispose();
      sceneRef.current = null;
      delete window.__ARCHITECT_SCENE__;
    };
  }, []);

  const nextMotion = () => setMotionPreference((current) => current === "system" ? "off" : current === "off" ? "on" : "system");
  const motionLabel = motionPreference === "system" ? `MOTION / ${systemReduced ? "REDUCED" : "SYSTEM"}` : `MOTION / ${motionPreference.toUpperCase()}`;

  return (
    <div className="studio-preview-root" data-studio-experience ref={experienceRef}>
      <div className="studio-sticky-world">
        <div className="studio-stage" data-studio-scene data-chapter="awakening">
          <picture className={`studio-static-poster ${sceneStatus === "ready" ? "is-hidden" : ""}`}>
            <source media="(max-width: 700px)" srcSet="/assets/portfolio/architect/architect-mobile-poster-v64.webp" />
            <Image src="/assets/portfolio/architect/architect-desktop-poster-v64.webp" alt="" width={1440} height={828} sizes="100vw" preload fetchPriority="high" />
          </picture>
          <canvas ref={canvasRef} className="studio-webgl" aria-hidden="true" />
          <div className="studio-vignette" aria-hidden="true" />
          {sceneStatus === "fallback" && <p className="studio-fallback-status" role="status">Realtime graphics are unavailable. The text journey and navigation remain available.</p>}
        </div>

        <header className="studio-topline">
          <Link href="/" className="studio-wordmark" aria-label="Return to the portfolio home">THE INVISIBLE ENGINEER <span>/ 00—02</span></Link>
          <nav className="studio-chapter-nav" aria-label="Prototype chapters">
            <a href="#studio-awakening" aria-label="Awakening chapter">00</a>
            <a href="#studio-origin" aria-label="Origin chapter">01</a>
            <a href="#studio-architecture" aria-label="Architectural entry chapter">02</a>
          </nav>
          <div className="studio-top-actions">
            <button type="button" onClick={nextMotion} aria-pressed={!reducedMotion} title="Change motion preference">{motionLabel}</button>
            <Link href="/quick-review">QUICK REVIEW <span aria-hidden="true">↗</span></Link>
          </div>
        </header>

        <div className="studio-copy-layer">
          <section className="studio-copy studio-copy-awakening" data-studio-copy="awakening" aria-labelledby="studio-title" aria-hidden="false">
            <p className="studio-index">00 <span>/</span> AWAKENING</p>
            <h1 id="studio-title">THE INVISIBLE<br/><em>ENGINEER.</em></h1>
            <p className="studio-owner">KARKALA SHIVA REDDY</p>
            <p className="studio-signature">Beyond the interface.<br/>Beneath the surface.</p>
            <p className="studio-role">COMPUTER SCIENCE / JAVA / BACKEND SYSTEMS</p>
            <p className="studio-scroll-cue"><span /> SCROLL TO ENTER</p>
          </section>

          <section className="studio-copy studio-copy-origin" data-studio-copy="origin" aria-labelledby="studio-origin-title" aria-hidden="true" inert>
            <p className="studio-index">01 <span>/</span> ORIGIN</p>
            <h2 id="studio-origin-title">A system begins<br/>with a <em>decision.</em></h2>
            <p className="studio-owner">KARKALA SHIVA REDDY</p>
            <p className="studio-body">Computer Science undergraduate at KL University. I use Java, algorithms and backend projects to understand what software does beneath its interface.</p>
            <p className="studio-role">B.TECH CSE / CLASS OF 2029 / INDIA</p>
          </section>

          <section className="studio-copy studio-copy-architecture" data-studio-copy="architecture" aria-labelledby="studio-architecture-title" aria-hidden="true" inert>
            <p className="studio-index">02 <span>/</span> ARCHITECTURAL ENTRY</p>
            <h2 id="studio-architecture-title">Walk inside<br/>the <em>system.</em></h2>
            <p className="studio-body">The visible product is one surface. Behind it: an interface, rules, access boundaries, persistent state, and the runtime that connects them.</p>
            <div className="studio-layer-map" aria-label="Conceptual software layers">
              <span>01 / INTERFACE</span><i aria-hidden="true">↘</i><span>02 / RULES</span><i aria-hidden="true">↘</i><span>03 / STATE</span><i aria-hidden="true">↘</i><span>04 / RUNTIME</span>
            </div>
            <p className="studio-role">A CONCEPTUAL MAP / EACH PROJECT HAS ITS OWN ARCHITECTURE</p>
          </section>
        </div>
        <output className="studio-debug" data-studio-debug aria-live="off">SCENE DIAGNOSTICS</output>
        <div id="studio-awakening" className="studio-anchor studio-anchor-start" aria-hidden="true" />
      </div>
      <div id="studio-origin" className="studio-anchor studio-anchor-origin" aria-hidden="true" />
      <div id="studio-architecture" className="studio-anchor studio-anchor-architecture" aria-hidden="true" />
      <div className="studio-progress-rail" aria-hidden="true"><span /></div>
    </div>
  );
}
