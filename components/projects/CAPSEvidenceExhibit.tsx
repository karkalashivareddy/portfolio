"use client";

import { useState } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import styles from "./CAPSEvidenceExhibit.module.css";

const steps = [
  { id: "argv", title: "Structured argv", tag: "Validated input", event: "Command and arguments arrive as separate values.", rule: "The gateway checks the allowlist and validates argv; no shell is used.", result: "One lexer remains responsible for command parsing." },
  { id: "engine", title: "C process lifecycle", tag: "fork → execvp → waitpid", event: "The compiled C11/POSIX engine runs the allowed command.", rule: "The gateway supplies an already verified absolute executable path.", result: "The actual child lifecycle is observed, not simulated." },
  { id: "observe", title: "Observe one child", tag: "/proc sampling", event: "The gateway samples the tracked child’s process data.", rule: "Identity uses PID plus kernel start time to guard against PID reuse.", result: "Values are classified as observed, derived, or unavailable." },
  { id: "replay", title: "Persist and replay", tag: "SQLite + SSE", event: "Validated events are stored and streamed to the React console.", rule: "Replay reconstructs persisted events; it does not execute the command again.", result: "The event stream is checked against documented invariants." },
] as const;

export interface CAPSEvidenceExhibitProps { sourceHref?: string; }

export default function CAPSEvidenceExhibit({ sourceHref = "https://github.com/karkalashivareddy/Command-Argument-Passing-System" }: CAPSEvidenceExhibitProps) {
  const [active, setActive] = useState(0);
  const step = steps[active];
  return <section className={styles.exhibit} aria-labelledby="caps-evidence-title">
    <header className={styles.header}><div><p className={styles.eyebrow}>One tracked child · academic systems project</p><h2 id="caps-evidence-title">Make the process observable.</h2></div><p>CAPS follows a real allowlisted command through a C process lifecycle and a persisted event stream. Inspect the documented path; this exhibit does not start a process.</p></header>
    <div className={styles.flow} aria-label="CAPS process observation path">{steps.map((item, index) => <button type="button" key={item.id} aria-pressed={active === index} aria-controls="caps-evidence-detail" className={styles.node} onClick={() => setActive(index)}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item.title}</strong><small>{item.tag}</small>{index < steps.length - 1 && <i aria-hidden="true" />}</button>)}</div>
    <div className={styles.processMap} data-step={step.id} role="img" aria-label="Schematic process path: structured arguments pass through the validated gateway, C child process, process observation, and event replay. This exhibit does not execute commands.">
      <p className={styles.mapLabel}>Tracked child / documented path</p>
      <svg viewBox="0 0 920 156" preserveAspectRatio="none" aria-hidden="true">
        <path className={styles.track} d="M82 77 H838" />
        <path className={styles.trackActive} d="M82 77 H838" pathLength="1" />
      </svg>
      <div className={styles.processNodes}>
        <div className={styles.processNode} data-active={active === 0}><span>Input</span><strong>argv</strong><small>separate values</small></div>
        <div className={styles.processNode} data-active={active === 1}><span>Execution</span><strong>fork · exec · wait</strong><small>C11 / POSIX child</small></div>
        <div className={styles.processNode} data-active={active === 2}><span>Observation</span><strong>PID + start time</strong><small>/proc sample</small></div>
        <div className={styles.processNode} data-active={active === 3}><span>Replay</span><strong>SQLite · SSE</strong><small>persisted events</small></div>
      </div>
      <p className={styles.mapNote}>A verified executable path feeds one tracked child; the replay view reads persisted events rather than running the command again.</p>
    </div>
    <div className={styles.detail} id="caps-evidence-detail" aria-live="polite" aria-atomic="true"><div className={styles.detailTitle}><span>Selected system boundary</span><h3>{step.title}</h3><button type="button" className={styles.reset} disabled={active === 0} onClick={() => setActive(0)}><RotateCcw size={15} aria-hidden="true"/> Reset view</button></div><dl><div><dt>Event</dt><dd>{step.event}</dd></div><div><dt>Rule</dt><dd>{step.rule}</dd></div><div><dt>Result</dt><dd>{step.result}</dd></div></dl></div>
    <footer className={styles.footer}><p>Scope: observes one reported child only. It is not a process-tree monitor, sandbox, or production security boundary.</p><a href={sourceHref} target="_blank" rel="noopener noreferrer">Inspect source <ArrowUpRight size={16} aria-hidden="true"/></a></footer>
  </section>;
}
