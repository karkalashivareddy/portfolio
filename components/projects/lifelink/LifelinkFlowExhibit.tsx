"use client";

import { useState, useSyncExternalStore } from "react";
import styles from "./LifelinkFlowExhibit.module.css";

export interface LifelinkFlowExhibitProps {
  /** URL of the project source, used by the small source link. */
  githubUrl: string;
  /** Status line for the exhibit (for example: "Academic local demonstration"). */
  projectStatus: string;
  variant?: "case-study" | "home";
}

interface Stage {
  id: string;
  name: string;
  detail: string;
  participant: string;
  record: string;
  boundary: string;
  limitation: string;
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
    participant: "Donor and blood-bank workflows",
    record: "Appointment state",
    boundary: "Backend role and organization scope applies to protected operations.",
    limitation: "This is a documented path, not a running request in this exhibit.",
  },
  {
    id: "donation",
    name: "Donation",
    detail: "A donation record advances through the documented collection process before screening and inventory handling.",
    participant: "Donor and blood-bank workflows",
    record: "Donation record",
    boundary: "Authorization is enforced in the backend, not only by hiding client controls.",
    limitation: "No donor records or personal information are shown here.",
  },
  {
    id: "screening",
    name: "Screening",
    detail: "Screening is recorded before inventory handling. The application is not a clinically validated decision system.",
    participant: "Blood-bank workflow",
    record: "Screening state",
    boundary: "Organization-scoped actions are checked by the backend.",
    limitation: "The software does not make a validated clinical decision.",
  },
  {
    id: "inventory",
    name: "Inventory",
    detail: "Inventory state connects screened donations with emergency requests; allocation suggestions remain advisory.",
    participant: "Blood-bank inventory workflow",
    record: "Inventory and audit records",
    boundary: "MongoDB replica-set storage is the documented active local runtime.",
    limitation: "Allocation suggestions are advisory.",
  },
  {
    id: "emergency-requests",
    name: "Emergency requests",
    detail: "Hospital emergency requests are processed within role and organization boundaries enforced by the backend.",
    participant: "Hospital workflow",
    record: "Emergency request state",
    boundary: "Role and organization checks happen server-side.",
    limitation: "No patient details or production activity are represented.",
  },
  {
    id: "reservations",
    name: "Reservations",
    detail: "The documented reservation state connects an advisory allocation to the inventory workflow.",
    participant: "Authorized participating organizations",
    record: "Reservation state",
    boundary: "The interface does not establish access; backend checks remain authoritative.",
    limitation: "The suggested allocation is not a clinical recommendation.",
  },
  {
    id: "dispatch",
    name: "Dispatch",
    detail: "Dispatch is a documented handoff state after request and inventory coordination.",
    participant: "Authorized workflow participants",
    record: "Dispatch state",
    boundary: "Authenticated notifications use the documented WebSocket / STOMP channel.",
    limitation: "This diagram does not track a real shipment.",
  },
  {
    id: "delivery",
    name: "Delivery",
    detail: "Delivery completes the documented request lifecycle, with audit records supporting traceability.",
    participant: "Authorized workflow participants",
    record: "Delivery and audit state",
    boundary: "Audit records support traceability across the documented workflow.",
    limitation: "LifeLink is an academic local demonstration, not a production service.",
  },
];

const ARCHITECTURE = [
  { name: "React client", detail: "React 19 · TypeScript" },
  { name: "Application boundary", detail: "Spring Boot 4.2 · Java 21 · server-side scope" },
  { name: "Operational storage", detail: "MongoDB 7 replica set · local Compose runtime" },
  { name: "Events and traceability", detail: "Authenticated STOMP · outbox · audit records" },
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
  variant = "case-study",
}: LifelinkFlowExhibitProps) {
  const isCompact = useMediaQuery("(max-width: 640px)");
  const [selectedId, setSelectedId] = useState<string | null>(() =>
    variant === "home" ? STAGES[0]?.id ?? null : null,
  );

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
    <section className={`${styles.exhibit} ${variant === "home" ? styles.homeVariant : ""}`} aria-labelledby="lifelink-flow-exhibit-title">
      <header className={styles.masthead}>
        <p className={styles.eyebrow}>{variant === "home" ? "Inside LifeLink" : "LifeLink case study"}</p>
        <h2 className={styles.title} id="lifelink-flow-exhibit-title">
          {variant === "home" ? "Inspect the documented workflow" : "A local workflow, drawn as one continuous path"}
        </h2>
          <p className={styles.statusline}>{variant === "home" ? "Choose a documented stage to inspect its participant, state and backend boundary." : projectStatus}</p>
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
            <p className={styles.pathCaption}>Documented workflow · explanatory view, not a live transaction</p>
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
                    <circle className={styles.nodeCircle} cx={node.x} cy={node.y} r={isCompact ? 6 : 5} />
                    <text className={styles.nodeLabel} x={node.x} y={node.y + (isCompact ? 21 : 18)} textAnchor="middle">
                      {stage.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <aside className={styles.explanation} aria-live="polite" aria-atomic="true">
            {selected ? (
              <>
                <p className={styles.explanationStep}>
                  Step {selectedIndex + 1} of {STAGES.length}
                </p>
                <h3 className={styles.explanationTitle}>{selected.name}</h3>
                <p className={styles.explanationText}>{selected.detail}</p>
                <dl className={styles.stageEvidence}>
                  <div><dt>Participant</dt><dd>{selected.participant}</dd></div>
                  <div><dt>Recorded state</dt><dd>{selected.record}</dd></div>
                  <div><dt>Engineering boundary</dt><dd>{selected.boundary}</dd></div>
                  <div><dt>Scope</dt><dd>{selected.limitation}</dd></div>
                </dl>
                <div className={styles.traceControls} aria-label="Move through documented stages">
                  <button className={styles.traceButton} type="button" disabled={selectedIndex <= 0} onClick={() => setSelectedId(STAGES[Math.max(0, selectedIndex - 1)].id)}>Previous stage</button>
                  <button className={styles.traceButton} type="button" disabled={selectedIndex >= STAGES.length - 1} onClick={() => setSelectedId(STAGES[Math.min(STAGES.length - 1, selectedIndex + 1)].id)}>Next stage</button>
                  <button className={styles.clearSelection} type="button" onClick={() => setSelectedId(null)}>Reset view</button>
                </div>
              </>
            ) : (
              <div className={styles.emptyState}><p className={styles.explanationText}>Select a stage to inspect its documented state and boundary.</p><button className={styles.traceButton} type="button" onClick={() => setSelectedId(STAGES[0].id)}>Start at appointments</button></div>
            )}
            <p className={styles.explanationNote}>{PATH_DESCRIPTION}</p>
          </aside>
        </div>
      </div>

      {variant === "home" ? <section className={styles.archStrip} aria-label="Architecture">
        <p className={styles.archHeading}>Architecture</p>
        <ol className={styles.archList}>
          {ARCHITECTURE.map((item, index) => (
            <li key={item.name} className={styles.archItem}>
              <span className={styles.archIndex} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.name}</strong>
              <span>{item.detail}</span>
            </li>
          ))}
        </ol>
      </section> : null}

      {variant === "home" ? <p className={styles.finePrint}>Academic local demonstration. Allocation suggestions are advisory; this is not a clinically validated or production system.</p> : null}

      {variant === "home" ? <p className={styles.sourceRow}>
        <a
          className={styles.sourceLink}
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Source on GitHub
        </a>
      </p> : null}
    </section>
  );
}
