"use client";

import { useState } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import styles from "./ForgeSenseEvidenceExhibit.module.css";

const stages = [
  { id: "simulator", label: "Simulator", note: "Synthetic source", detail: "Telemetry and training samples come from the repository simulator. The provenance stays visible through the exhibit.", boundary: "Generated values only; not a live plant feed." },
  { id: "transport", label: "Event path", note: "Kafka · STOMP", detail: "Repository documentation describes Kafka transport and STOMP/WebSocket updates between operations services and the interface.", boundary: "Transport is part of the documented project architecture, not a public live service." },
  { id: "services", label: "Operations API", note: "Spring Boot", detail: "Spring Boot services connect the telemetry path to operational state and workflow views.", boundary: "This exhibit does not call the project backend." },
  { id: "inference", label: "Inference", note: "FastAPI · scikit-learn", detail: "A FastAPI/scikit-learn service evaluates synthetic signals; a labelled heuristic fallback is also documented.", boundary: "Grouped holdout results remain synthetic-data metrics." },
  { id: "views", label: "Operator views", note: "Alerts · maintenance · twin", detail: "The project documents alerts, maintenance workflows, scenario injection, and a Three.js digital twin driven by simulated state.", boundary: "The software does not control physical equipment." },
] as const;

export interface ForgeSenseEvidenceExhibitProps { sourceHref?: string; }

export default function ForgeSenseEvidenceExhibit({ sourceHref = "https://github.com/karkalashivareddy/forgesense-industrial-intelligence" }: ForgeSenseEvidenceExhibitProps) {
  const [active, setActive] = useState(0);
  const stage = stages[active];
  return <section className={styles.exhibit} aria-labelledby="forgesense-evidence-title">
    <header className={styles.header}><div><p className={styles.eyebrow}>Synthetic telemetry · academic system</p><h2 id="forgesense-evidence-title">Follow the signal’s provenance.</h2></div><p>Inspect how simulator-generated data is documented through the platform. The displayed path is architectural evidence, not a live factory feed.</p></header>
    <div className={styles.pipeline} aria-label="Documented synthetic telemetry path">{stages.map((item,index)=><button key={item.id} type="button" aria-pressed={active===index} aria-controls="forgesense-stage-detail" className={styles.node} onClick={()=>setActive(index)}><span>{String(index+1).padStart(2,"0")}</span><strong>{item.label}</strong><small>{item.note}</small>{index<stages.length-1&&<i aria-hidden="true"/>}</button>)}</div>
    <div className={styles.signalMap} data-stage={stage.id} role="img" aria-label="Schematic path for synthetic telemetry: simulator, event transport, operations API, inference and operator views. The curve is illustrative, not recorded sensor data.">
      <p>Synthetic signal / conceptual trace</p>
      <svg viewBox="0 0 1000 168" preserveAspectRatio="none" aria-hidden="true">
        <path className={styles.signalBase} d="M0 88 H1000" />
        <path className={styles.signalWave} d="M0 88 C34 88 34 62 68 62 S102 116 136 116 S170 78 204 78 S238 52 272 52 S306 105 340 105 S374 84 408 84 S442 68 476 68 S510 119 544 119 S578 82 612 82 S646 43 680 43 S714 102 748 102 S782 86 816 86 S850 58 884 58 S918 113 952 113 S986 88 1000 88" />
      </svg>
      <ol>{stages.map((item,index)=><li key={item.id} data-active={active===index}><span>{String(index+1).padStart(2,"0")}</span><strong>{item.label}</strong></li>)}</ol>
      <small>Illustrative trace only · all project telemetry shown here is synthetic</small>
    </div>
    <div className={styles.detail} id="forgesense-stage-detail" aria-live="polite" aria-atomic="true"><div><span>Selected path segment</span><h3>{stage.label}</h3><p>{stage.detail}</p></div><aside><b>Evidence boundary</b><p>{stage.boundary}</p></aside><button className={styles.reset} type="button" disabled={active===0} onClick={()=>setActive(0)}><RotateCcw size={15} aria-hidden="true"/> Reset view</button></div>
    <footer className={styles.footer}><p>All telemetry is synthetic; held-out synthetic metrics do not establish real-plant predictive validity.</p><a href={sourceHref} target="_blank" rel="noopener noreferrer">Inspect source <ArrowUpRight size={16} aria-hidden="true"/></a></footer>
  </section>;
}
