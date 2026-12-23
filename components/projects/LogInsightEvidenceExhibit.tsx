"use client";

import { useState } from "react";
import styles from "./LogInsightEvidenceExhibit.module.css";

const LAYERS = [
  {
    id: "inputs",
    label: "Inputs",
    kicker: "BOUNDARY / 01",
    title: "Two local input paths",
    body: "Dataset replay and generated simulation are separate paths in the documented project. Neither is external live telemetry.",
    facts: ["Dataset replay", "Generated simulation", "No external live source"],
  },
  {
    id: "catalogue",
    label: "Catalogue",
    kicker: "ACCOUNTING / 02",
    title: "Four counts, four meanings",
    body: "The repository documents the catalogue, UI reachability, dispatch keys and trace instrumentation as distinct subsets.",
    facts: ["42 catalogue entries", "36 reachable", "35 dispatch keys", "13 trace-instrumented"],
  },
  {
    id: "trace",
    label: "Trace and replay",
    kicker: "OBSERVABILITY / 03",
    title: "Recorded execution steps",
    body: "Selected execution paths emit intermediate state for the client to inspect and replay. This exhibit does not fabricate an algorithm run.",
    facts: ["Selected step traces", "Topology views", "In-memory state"],
  },
] as const;

export default function LogInsightEvidenceExhibit() {
  const [activeId, setActiveId] = useState<(typeof LAYERS)[number]["id"]>("inputs");
  const activeIndex = LAYERS.findIndex((layer) => layer.id === activeId);
  const active = LAYERS[activeIndex] ?? LAYERS[0];

  return (
    <section className={styles.exhibit} aria-labelledby="loginsight-evidence-title">
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>LOGINSIGHT / ENGINEERING RECORD</p>
          <h3 id="loginsight-evidence-title">Follow the evidence boundary</h3>
        </div>
        <p className={styles.disclosure}>Repository-documented system view · no external live logs</p>
      </header>

      <div className={styles.body}>
        <nav className={styles.layerNav} aria-label="LogInsight evidence layers">
          {LAYERS.map((layer, index) => (
            <button
              key={layer.id}
              className={activeId === layer.id ? styles.layerActive : styles.layerButton}
              type="button"
              aria-current={activeId === layer.id ? "step" : undefined}
              onClick={() => setActiveId(layer.id)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>{layer.label}
            </button>
          ))}
        </nav>

        <div className={styles.trace} aria-hidden="true">
          <span className={styles.traceLine} />
          {LAYERS.map((layer, index) => (
            <span key={layer.id} className={index <= activeIndex ? styles.traceNodeActive : styles.traceNode} />
          ))}
          <span className={styles.traceCursor} style={{ left: `${activeIndex * 50}%` }} />
        </div>

        <article className={styles.detail} aria-live="polite" aria-atomic="true">
          <div className={styles.detailHeading}>
            <span>{active.kicker}</span>
            <small>RECORD {String(activeIndex + 1).padStart(2, "0")} / 03</small>
          </div>
          <h4>{active.title}</h4>
          <p>{active.body}</p>
          <ul>{active.facts.map((fact) => <li key={fact}>{fact}</li>)}</ul>
        </article>
      </div>

      <footer className={styles.footer}>
        <span>Academic DSA platform · Spring Boot / Java · React / TypeScript</span>
        <span>Counts describe separate repository subsets</span>
      </footer>
    </section>
  );
}
