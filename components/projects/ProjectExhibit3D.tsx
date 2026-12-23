"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type SceneHandle = { setStage: (stage: number) => void; setPointer: (x: number, y: number) => void; setReduced: (reduced: boolean) => void; setActive: (active: boolean) => void; dispose: () => void };
const exhibitStages: Record<string, [string, string, string]> = {
  "lifelink-blood-network": ["NETWORK", "REQUEST PATH", "ALLOCATION"],
  "loginsight-analyzer": ["TRACE", "SEARCH PATH", "REPLAY"],
  "cloudresilience-commerce": ["SERVICES", "EVENT FLOW", "COMMIT"],
  "llm-quality-monitoring-silent-regression": ["BASELINE", "COMPARE", "QUALITY GATE"],
  "pharmastock-medicine-stock-management": ["BATCHES", "FEFO PICK", "COMMIT"],
  "forgesense-industrial-intelligence": ["MACHINE", "SYNTHETIC SIGNAL", "ALERT STATE"],
  "command-argument-passing-system": ["INVOCATION", "PROCESS PATH", "EXIT EVENT"],
};
const stageActions: Record<string, [string, string, string]> = {
  "lifelink-blood-network": ["Trace request", "Allocate advisory", "Return to network"],
  "loginsight-analyzer": ["Run search", "Replay trace", "Return to trace"],
  "cloudresilience-commerce": ["Follow event", "Inspect commit", "Return to services"],
  "llm-quality-monitoring-silent-regression": ["Compare signals", "Apply gate", "Return to baseline"],
  "pharmastock-medicine-stock-management": ["Pick by FEFO", "Commit allocation", "Return to batches"],
  "forgesense-industrial-intelligence": ["Follow telemetry", "Inspect alert", "Return to machine"],
  "command-argument-passing-system": ["Follow process", "Record exit", "Return to invocation"],
};

export default function ProjectExhibit3D({ slug, title, poster, context = "case-study", decorative = false, artBackdrop = false }: { slug: string; title: string; poster: ReactNode; context?: "archive" | "case-study"; decorative?: boolean; artBackdrop?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<SceneHandle | null>(null);
  const [ready, setReady] = useState(false);
  const [stage, setStage] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [compact, setCompact] = useState(false);
  const [failed, setFailed] = useState(false);
  const stageNames = exhibitStages[slug] ?? ["STRUCTURE", "SIGNAL", "STATE"];
  const actions = stageActions[slug] ?? ["Trace system", "Inspect state", "Reset study"];
  const stageRef = useRef(stage);

  useEffect(() => { stageRef.current = stage; }, [stage]);

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const compactQuery = matchMedia("(max-width: 700px)");
    const update = () => setReduced(query.matches);
    const updateCompact = () => setCompact(compactQuery.matches);
    update();
    updateCompact();
    query.addEventListener("change", update);
    compactQuery.addEventListener("change", updateCompact);
    return () => { query.removeEventListener("change", update); compactQuery.removeEventListener("change", updateCompact); };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (artBackdrop) {
      // These three exhibits use the authored high-resolution illustration as
      // the only visible image layer. Their controls move the inspection crop;
      // a second 3D vessel/path scene made the same workflow appear doubled.
      canvas.dataset.renderer = "artwork-inspection-view";
      canvas.dataset.ready = "false";
      return () => { canvas.dataset.ready = "false"; };
    }
    const compactNow = matchMedia("(max-width: 700px)").matches;
    if (reduced || compact || compactNow) {
      canvas.dataset.renderer = reduced ? "reduced-motion-poster" : "mobile-poster";
      return;
    }
    let cancelled = false;
    let mounted: SceneHandle | undefined;
    let observer: IntersectionObserver | undefined;
    let visible = false;
    canvas.dataset.renderer = "deferred";
    const onContextLost = () => setFailed(true);
    const onContextRestored = () => setFailed(false);
    canvas.addEventListener("webglcontextlost", onContextLost);
    canvas.addEventListener("webglcontextrestored", onContextRestored);
    const boot = () => {
      if (cancelled || mounted) return;
      void import("./project-exhibit-3d-scene").then(({ createProjectExhibit }) => {
        // A fast scroll can leave the exhibit before this lazy chunk resolves.
        // Do not resurrect its old scene after the observer has already sent
        // it offscreen; a later intersecting callback will call boot again.
        if (cancelled || !visible) {
          canvas.dataset.renderer = "deferred";
          return;
        }
        try {
          canvas.style.opacity = "";
          mounted = createProjectExhibit(canvas, slug, reduced, visible);
          sceneRef.current = mounted;
          mounted.setStage(stageRef.current);
          mounted.setActive(visible);
          setReady(true);
        } catch {
          canvas.dataset.renderer = "fallback";
          setFailed(true);
        }
      }).catch(() => {
        if (cancelled) return;
        canvas.dataset.renderer = "fallback";
        setFailed(true);
      });
    };
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver((entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible) boot();
        if (visible) mounted?.setActive(true);
        else if (mounted) {
          // Clear the previous frame before the fallback poster returns.
          // This prevents a stale render from briefly doubling the artwork.
          canvas.style.opacity = "0";
          mounted.dispose();
          mounted = undefined;
          sceneRef.current = null;
          canvas.dataset.renderer = "deferred";
          setReady(false);
        }
      }, { rootMargin: "180px" });
      observer.observe(canvas);
    } else { visible = true; boot(); }
    return () => { cancelled = true; observer?.disconnect(); canvas.removeEventListener("webglcontextlost", onContextLost); canvas.removeEventListener("webglcontextrestored", onContextRestored); mounted?.dispose(); sceneRef.current = null; };
  }, [slug, reduced, compact, context, artBackdrop]);

  useEffect(() => { sceneRef.current?.setStage(stage); }, [stage]);
  useEffect(() => { sceneRef.current?.setReduced?.(reduced); }, [reduced]);

  return (
    <div className={`project-exhibit-3d${(artBackdrop || ready && !reduced && !compact && !failed) ? " is-ready" : ""}${context === "archive" ? " is-archive-exhibit" : ""}${artBackdrop ? " has-art-backdrop" : ""}`} aria-hidden={decorative || undefined} data-project-exhibit={slug} data-project={slug} data-context={context} data-ready={artBackdrop || ready && !reduced && !compact && !failed} data-stage={stage}
      onPointerMove={(event) => { const rect=event.currentTarget.getBoundingClientRect(); sceneRef.current?.setPointer(((event.clientX-rect.left)/rect.width)*2-1,((event.clientY-rect.top)/rect.height)*2-1); }}
      onPointerLeave={() => sceneRef.current?.setPointer(0,0)}>
      <div className="project-exhibit-poster" aria-hidden="true">{poster}</div>
      <canvas ref={canvasRef} className="project-exhibit-canvas" aria-hidden="true" data-project-exhibit-canvas />
      {!decorative && <div className="project-exhibit-caption"><span>ILLUSTRATIVE SYSTEM STUDY</span><b>{title}</b><small>{String(stage + 1).padStart(2, "0")} / {stageNames[stage]}</small></div>}
      {artBackdrop && !decorative && <span className="project-art-origin">Concept art — not product UI</span>}
      {!decorative && (artBackdrop || !reduced && !compact) && <div className="project-exhibit-controls" aria-label={`${title} exhibit controls`}>
        <button type="button" onClick={() => setStage((value) => (value + 1) % 3)} aria-label={`Advance ${title} exhibit state: ${actions[stage]}`}>{actions[stage]} <span aria-hidden="true">→</span></button>
        <button type="button" onClick={() => { setStage(0); sceneRef.current?.setPointer(0, 0); }} aria-label={`Reset study: ${title} exhibit`}>Reset study</button>
      </div>}
      {!decorative && <span className="project-exhibit-status" role="status" aria-live="polite">{artBackdrop ? `Concept illustration — ${stageNames[stage]} view ${stage + 1} of 3. Not product UI.` : ready && !reduced && !compact && !failed ? `Interactive exhibit ready. ${stageNames[stage]} / state ${stage + 1} of 3.` : reduced ? "Static project artwork is shown because reduced motion is enabled." : compact ? "Static project artwork is shown on this compact screen." : failed ? "Realtime graphics are unavailable; static project artwork and source evidence remain available." : "Illustrative project artwork. Realtime view is loading; text and source evidence remain available."}</span>}
    </div>
  );
}
