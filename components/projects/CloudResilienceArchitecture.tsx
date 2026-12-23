"use client";

import { useState } from "react";
import styles from "./CloudResilienceArchitecture.module.css";

const COMPONENTS = [
  {
    id: "storefront",
    name: "Storefront",
    type: "CLIENT / 01",
    summary: "React and TypeScript storefront requests pass into a Spring Boot modular monolith.",
    boundary: "Presentation and API request boundary",
    evidence: "React 19 · TypeScript · Vite",
  },
  {
    id: "application",
    name: "Application",
    type: "SERVICE / 02",
    summary: "The Spring Boot application owns the documented account and order workflows.",
    boundary: "Authentication, authorization and domain operations",
    evidence: "Spring Boot 4.1 · Java 25 · Spring Security",
  },
  {
    id: "postgres",
    name: "PostgreSQL",
    type: "STATE / 03",
    summary: "Business state is authoritative here. A database transaction stores the domain change and an outbox record together.",
    boundary: "Committed business row + transactional outbox row",
    evidence: "PostgreSQL 17 · Flyway · local primary V10 runtime",
  },
  {
    id: "rabbitmq",
    name: "RabbitMQ",
    type: "DELIVERY / 04",
    summary: "The publisher delivers outbox events asynchronously. Delivery is at least once, so duplicate delivery is possible.",
    boundary: "Commit and message delivery are separate guarantees",
    evidence: "RabbitMQ · at-least-once delivery",
  },
  {
    id: "redis",
    name: "Redis sessions",
    type: "SESSION / 05",
    summary: "Redis backs server-managed sessions. It is not the source of catalog or order business state.",
    boundary: "Session storage only",
    evidence: "Redis-backed sessions",
  },
] as const;

export default function CloudResilienceArchitecture() {
  const [selectedId, setSelectedId] = useState<(typeof COMPONENTS)[number]["id"]>("postgres");
  const selected = COMPONENTS.find((item) => item.id === selectedId) ?? COMPONENTS[2];

  return (
    <section className={styles.exhibit} aria-labelledby="cloudresilience-architecture-title">
      <header className={styles.header}>
        <div>
          <p className={styles.eyebrow}>CLOUDRESILIENCE / LOCAL ARCHITECTURE</p>
          <h3 id="cloudresilience-architecture-title">Inspect the state and delivery boundaries</h3>
        </div>
        <p className={styles.scope}>Team course project · payment simulated · local Compose runtime</p>
      </header>

      <div className={styles.landscape}>
        <div className={styles.path} aria-hidden="true"><i /><i /><i /><i /></div>
        {COMPONENTS.map((item, index) => (
          <button
            key={item.id}
            className={item.id === selectedId ? styles.nodeSelected : styles.node}
            type="button"
            aria-pressed={item.id === selectedId}
            onClick={() => setSelectedId(item.id)}
          >
            <span className={styles.nodeIndex}>{String(index + 1).padStart(2, "0")}</span>
            <strong>{item.name}</strong>
            <small>{item.type}</small>
          </button>
        ))}
      </div>

      <article className={styles.inspector} aria-live="polite" aria-atomic="true">
        <div>
          <p className={styles.inspectorType}>{selected.type} · DOCUMENTED COMPONENT</p>
          <h4>{selected.name}</h4>
          <p className={styles.summary}>{selected.summary}</p>
        </div>
        <dl>
          <div><dt>Boundary</dt><dd>{selected.boundary}</dd></div>
          <div><dt>Repository evidence</dt><dd>{selected.evidence}</dd></div>
        </dl>
      </article>

      <footer className={styles.footer}>
        <span>Outbox delivery is not exactly-once; recovery objectives are unmeasured.</span>
        <span>Documented responsibilities are focus areas, not exclusive ownership of team features.</span>
      </footer>
    </section>
  );
}
