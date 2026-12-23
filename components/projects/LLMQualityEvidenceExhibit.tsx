"use client";

import { useState } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import styles from "./LLMQualityEvidenceExhibit.module.css";

const stages = [
  {
    id: "setup",
    number: "01",
    title: "Set up a comparison",
    short: "Dataset + configuration",
    detail: "An evaluation run compares paired baseline and candidate outputs inside a project. A deterministic mock provider is available for reproducible local evaluation.",
    evidence: [
      ["Input", "Project-scoped evaluation and comparison records"],
      ["Boundary", "Configured providers are external; mock runs are deterministic"],
      ["Decision", "Keep the comparison tied to its project scope"],
    ],
  },
  {
    id: "run",
    number: "02",
    title: "Observe the run",
    short: "Bounded job + SSE",
    detail: "The application documents bounded evaluation jobs, progress over Server-Sent Events, and cancellation support. This exhibit describes that path; it does not start a provider request.",
    evidence: [
      ["Progress", "Server-Sent Events"],
      ["Control", "Cancellation support is documented"],
      ["Boundary", "No live run or model output is shown here"],
    ],
  },
  {
    id: "compare",
    number: "03",
    title: "Read paired evidence",
    short: "Estimate + uncertainty",
    detail: "The Java statistics module documents paired comparisons, exact McNemar tests, paired bootstrap intervals, Wilson intervals, Holm–Bonferroni correction, and power analysis.",
    evidence: [
      ["Tests", "Exact McNemar and corrected significance"],
      ["Intervals", "Paired bootstrap and Wilson intervals"],
      ["Sample size", "Power analysis identifies underpowered evidence"],
    ],
  },
  {
    id: "gate",
    number: "04",
    title: "Make a bounded decision",
    short: "Gate + in-app alert",
    detail: "Documented verdicts distinguish regression, improvement, pass, and inconclusive outcomes. Alerts are available in-app; webhook delivery is not implemented.",
    evidence: [
      ["Possible verdicts", "Regression · improvement · pass · inconclusive"],
      ["Alerting", "In-app alerts"],
      ["Not available", "Webhook delivery is not implemented"],
    ],
  },
] as const;

export interface LLMQualityEvidenceExhibitProps {
  sourceHref?: string;
}

/** A source-grounded walkthrough of the documented LLMQ pipeline, not a live evaluation. */
export default function LLMQualityEvidenceExhibit({
  sourceHref = "https://github.com/karkalashivareddy/LLM-Quality-Monitoring-for-Silent-Regression-Detection",
}: LLMQualityEvidenceExhibitProps) {
  const [selected, setSelected] = useState(0);
  const active = stages[selected];

  return (
    <section className={styles.exhibit} aria-labelledby="llmq-evidence-title">
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>Documented evaluation path</p>
          <h2 id="llmq-evidence-title">Quality needs evidence at each step.</h2>
        </div>
        <p className={styles.intro}>
          Follow the project’s comparison pipeline. The control changes what you inspect; it does not run an evaluation or display model scores.
        </p>
      </header>

      <div className={styles.pipeline} aria-label="LLMQ evaluation pipeline">
        {stages.map((stage, index) => (
          <button
            className={styles.stage}
            type="button"
            key={stage.id}
            aria-pressed={selected === index}
            aria-controls="llmq-stage-detail"
            onClick={() => setSelected(index)}
          >
            <span className={styles.stageNumber}>{stage.number}</span>
            <span className={styles.stageTitle}>{stage.title}</span>
            <span className={styles.stageShort}>{stage.short}</span>
            {index < stages.length - 1 && <span className={styles.connector} aria-hidden="true" />}
          </button>
        ))}
      </div>

      <div className={styles.comparisonMap} data-stage={active.id} role="img" aria-label="Schematic: a baseline output and candidate output feed paired statistics before a quality gate">
        <span className={styles.mapEyebrow}>Paired evidence path / schematic</span>
        <svg className={styles.signalBridge} viewBox="0 0 960 172" preserveAspectRatio="none" aria-hidden="true">
          <path className={styles.bridgeTrack} d="M24 54 C150 54 168 83 292 83 S442 82 570 82 S738 82 936 82" />
          <path className={styles.baselineTrace} d="M24 54 C150 54 168 83 292 83 S442 82 570 82 S738 82 936 82" />
          <path className={styles.candidateTrace} d="M24 112 C150 112 168 83 292 83 S442 82 570 82 S738 82 936 82" />
        </svg>
        <div className={styles.pairInputs}>
          <div className={styles.baselineLane}><span>Control</span><strong>Baseline output</strong></div>
          <div className={styles.candidateLane}><span>Candidate</span><strong>Candidate output</strong></div>
        </div>
        <div className={styles.pairedTest}><span>Paired statistics</span><small>Estimate + uncertainty</small></div>
        <div className={styles.decisionGate}><span>Quality gate</span><small>Regression · pass · inconclusive</small></div>
      </div>

      <div className={styles.detail} id="llmq-stage-detail" aria-live="polite" aria-atomic="true">
        <div className={styles.detailHeading}>
          <p className={styles.step}>Step {active.number} of 04</p>
          <h3>{active.title}</h3>
          <p>{active.detail}</p>
          <button className={styles.reset} type="button" onClick={() => setSelected(0)} disabled={selected === 0}>
            <RotateCcw size={15} aria-hidden="true" /> Reset view
          </button>
        </div>
        <dl className={styles.evidence}>
          {active.evidence.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <footer className={styles.footer}>
        <p>Academic project · deterministic mock provider · no benchmark results reproduced here</p>
        <a href={sourceHref} target="_blank" rel="noopener noreferrer">
          Inspect source <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </footer>
    </section>
  );
}
