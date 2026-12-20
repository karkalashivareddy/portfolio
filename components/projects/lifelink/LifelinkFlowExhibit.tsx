"use client";

import { useState, useSyncExternalStore } from "react";
import styles from "./LifelinkFlowExhibit.module.css";

export interface LifelinkFlowExhibitProps {
  /** URL of the project source, used by the small source link. */
  githubUrl: string;
  /** Status line for the exhibit (for example: "Academic local demonstration"). */
  projectStatus: string;
}

interface Stage {
  id: string;
  name: string;
  detail: string;
}

interface Point {
  x: number;
  y: number;
}

const STAGES: Stage[] = [
  {
    id: "appointments",
    name: "Appointments",
    detail: "The project documents appointments as an entry into the donor and collection workflow.",
  },
  {
    id: "donation",
    name: "Donation",
    detail: "A donation record advances through the documented collection process before screening and inventory handling.",
  },
  {
    id: "screening",
    name: "Screening",
    detail: "Screening is recorded before inventory handling. The application is not a clinically validated decision system.",
  },
  {
    id: "inventory",
    name: "Inventory",
    detail: "Inventory state connects screened donations with emergency requests; allocation suggestions remain advisory.",
  },
  {
    id: "emergency-requests",
    name: "Emergency requests",
    detail: "Hospital emergency requests are processed within role and organization boundaries enforced by the backend.",
  },
  {
    id: "reservations",
    name: "Reservations",
    detail: "The documented reservation state connects an advisory allocation to the inventory workflow.",
  },
  {
    id: "dispatch",
    name: "Dispatch",
    detail: "Dispatch is a documented handoff state after request and inventory coordination.",
  },
  {
    id: "delivery",
    name: "Delivery",
    detail: "Delivery completes the documented request lifecycle, with audit records supporting traceability.",
  },
];

const ARCHITECTURE: string[] = [
  "Java 21 / Spring Boot backend",
  "React 19 / TypeScript client",
  "MongoDB 7 replica-set storage",
  "Authenticated STOMP notifications",
  "Server-side role and organization checks",
  "Audit records",
  "Docker-based local orchestration",
];

const PATH_DESCRIPTION =
  "The documented operational path connects appointments, donation, screening, inventory, emergency requests, reservations, dispatch and delivery.";

// Desktop pathway geometry: the node x positions span the drawing width and
// the y positions keep the editorial line continuous.
const DESKTOP_POINTS: Point[] = [
  { x: 70, y: 96 },
  { x: 223, y: 176 },
  { x: 376, y: 106 },
  { x: 529, y: 196 },
  { x: 682, y: 126 },
  { x: 835, y: 216 },
  { x: 988, y: 86 },
  { x: 1141, y: 166 },
];

// Compact geometry for narrow viewports (390px phones).
const MOBILE_POINTS: Point[] = [
  { x: 40, y: 110 },
  { x: 95, y: 200 },
  { x: 150, y: 110 },
  { x: 205, y: 200 },
  { x: 260, y: 110 },
  { x: 315, y: 200 },
  { x: 370, y: 110 },
  { x: 410, y: 200 },
];

function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (listener) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", listener);
      return () => media.removeEventListener("change", listener);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

function pointsToString(points: Point[]): string {
  return points.map((point) => `${point.x},${point.y}`).join(" ");
}

export default function LifelinkFlowExhibit({
  githubUrl,
  projectStatus,
}: LifelinkFlowExhibitProps) {
  const isCompact = useMediaQuery("(max-width: 640px)");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const points = isCompact ? MOBILE_POINTS : DESKTOP_POINTS;
  const viewBox = isCompact ? "0 0 420 260" : "0 0 1200 260";
  const pathPoints = pointsToString(points);

  const selectedIndex =
    selectedId === null
      ? -1
      : STAGES.findIndex((stage) => stage.id === selectedId);
  const selected = selectedIndex >= 0 ? STAGES[selectedIndex] : null;

  // The signal is drawn along the segment that leads into the selected
  // stage, so the emphasis travels toward the selection.
  let signalPoints: string | null = null;
  if (selectedIndex > 0) {
    const from = points[selectedIndex - 1];
    const to = points[selectedIndex];
    signalPoints = `${from.x},${from.y} ${to.x},${to.y}`;
  }

  return (
    <section className={styles.exhibit} aria-labelledby="lifelink-flow-exhibit-title">
      <header className={styles.masthead}>
        <p className={styles.eyebrow}>LifeLink case study</p>
        <h2 className={styles.title} id="lifelink-flow-exhibit-title">
          A local workflow, drawn as one continuous path
        </h2>
        <p className={styles.statusline}>{projectStatus}</p>
      </header>

      <div className={styles.workbench}>
        <nav className={styles.stageNav} aria-label="Workflow stages">
          <p className={styles.navHeading}>Workflow stages</p>
          <ul>
            {STAGES.map((stage, index) => {
              const isSelected = stage.id === selectedId;
              return (
                <li key={stage.id}>
                  <button
                    type="button"
                    className={styles.stageButton}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(isSelected ? null : stage.id)}
                  >
                    <span className={styles.stageIndex} aria-hidden="true">
                      {index + 1}
                    </span>
                    <span className={styles.stageName}>{stage.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.stageArea}>
          <div className={styles.pathStage}>
            <svg
              className={styles.path}
              viewBox={viewBox}
              role="img"
              aria-label="Continuous pathway through the workflow stages"
            >
              <polyline className={styles.flowLine} points={pathPoints} />
              {signalPoints ? (
                <polyline className={styles.signalSegment} points={signalPoints} />
              ) : null}
              {points.map((node, index) => {
                const isSelected = index === selectedIndex;
                const stage = STAGES[index] ?? STAGES[0];
                return (
                  <g
                    key={index}
                    className={isSelected ? `${styles.node} ${styles.nodeSelected}` : styles.node}
                  >
                    <circle className={styles.nodeCircle} cx={node.x} cy={node.y} r={4} />
                    <text className={styles.nodeLabel} x={node.x} y={node.y + 16}>
                      {stage.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <aside className={styles.explanation} aria-live="polite">
            {selected ? (
              <>
                <p className={styles.explanationStep}>
                  Step {selectedIndex + 1} of {STAGES.length}
                </p>
                <h2 className={styles.explanationTitle}>{selected.name}</h2>
                <p className={styles.explanationText}>{selected.detail}</p>
              </>
            ) : (
              <p className={styles.explanationText}>
                Select a stage to see its place in the pathway.
              </p>
            )}
            <p className={styles.explanationNote}>{PATH_DESCRIPTION}</p>
          </aside>
        </div>
      </div>

      <section className={styles.archStrip} aria-label="Architecture">
        <p className={styles.archHeading}>Architecture</p>
        <ul className={styles.archList}>
          {ARCHITECTURE.map((item) => (
            <li key={item} className={styles.archItem}>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <p className={styles.finePrint}>
        LifeLink is an academic local demonstration; allocation suggestions are
        advisory; it is not clinically validated and is not a production
        deployment.
      </p>

      <p className={styles.sourceRow}>
        <a
          className={styles.sourceLink}
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Source on GitHub
        </a>
      </p>
    </section>
  );
}
