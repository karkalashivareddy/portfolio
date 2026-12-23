"use client";

import { useState } from "react";
import { engineeringGraph } from "../../data/engineeringGraph";
import styles from "../../app/systems/systems.module.css";

const root = engineeringGraph.nodes.find((node) => node.id === "me")!;
const areas = engineeringGraph.nodes.filter((node) => node.id !== "me");

export default function SkillsWatershed() {
  const [selected, setSelected] = useState(areas[0]);

  return (
    <div className={styles.watershed}>
      <div className={styles.spring} data-node-id="me">
        <span className={styles.springMark} aria-hidden="true"><span className="amb" /></span>
        <p><strong>{root.label}</strong><span>{root.sub}</span></p>
      </div>
      <div className={styles.branches} aria-label="Six engineering areas">
        {areas.map((area, index) => (
          <button
            className={styles.branch}
            type="button"
            key={area.id}
            aria-pressed={selected.id === area.id}
            aria-controls="skill-proof"
            onClick={() => setSelected(area)}
            style={{ "--branch-delay": `${index * -0.3}s` } as React.CSSProperties}
          >
            <svg className={`${styles.stream} ${selected.id === area.id ? styles.selected : ""}`} viewBox="0 0 44 12" aria-hidden="true"><path d="M1 6C14 6 24 6 43 6" /></svg>
            <span className={styles.branchCopy}><strong>{area.label}</strong><small>{area.sub}</small></span>
            <span className={styles.branchArrow} aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <aside className={styles.proof} id="skill-proof" aria-live="polite" aria-atomic="true">
        <p className={styles.proofKicker}>Project evidence</p>
        <h2>{selected.label}</h2>
        <p className={styles.proofSummary}>{selected.sub}</p>
        <ul>{selected.links.map((link) => <li key={link.href}>
          <a href={link.href} target={link.external ? "_blank" : undefined} rel={link.external ? "noreferrer" : undefined}>{link.label}<span aria-hidden="true">↗</span></a>
        </li>)}</ul>
      </aside>
    </div>
  );
}
