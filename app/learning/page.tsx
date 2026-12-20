import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "../../data/profile";
import styles from "./learning.module.css";

const notes: Record<string, string> = {
  "Spring Boot": "Service boundaries, REST APIs and persistence.",
  Docker: "Repeatable builds and local container workflows.",
  "Distributed systems": "How queues, retries, state and failure interact.",
  "System design": "Trade-offs around load, state and reliability.",
  Cloud: "Deployment, configuration and operations fundamentals.",
};

export const metadata: Metadata = {
  title: "Learning",
  description: "The current learning horizon for Karkala Shiva Reddy.",
  alternates: { canonical: "/learning" },
};

export default function LearningPage() {
  return (
    <main className={styles.page}>
      <header className={styles.head}>
        <p className={styles.kicker}>08 / Learning · current horizon</p>
        <div className={styles.intro}>
          <h1 className={styles.title}>
            Still <em>becoming.</em>
          </h1>
          <div className={styles.summary}>
            <p className={styles.dek}>
              The next questions on the workbench. Each is an active direction,
              not a claimed skill; evidence from a project, course or public
              artifact is what moves it into the engineering map.
            </p>
            <p className={styles.status}>
              <span className={styles.statusMark} aria-hidden="true" />
              {profile.goals.length} active directions
            </p>
          </div>
        </div>
        <div className={styles.rule} aria-hidden="true">
          <span>Learning ledger</span>
          <span>In progress / evidence pending</span>
        </div>
      </header>

      <ol className={styles.ledger} aria-label="Current learning goals">
        {profile.goals.map((goal, index) => (
          <li className={styles.entry} key={goal}>
            <span className={styles.index} aria-label={`Direction ${index + 1}`}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2 className={styles.goal}>{goal}</h2>
            <p className={styles.note}>
              {notes[goal] ?? "On the roadmap — shipped work lands here."}
            </p>
            <span className={styles.entryState}>Active study</span>
          </li>
        ))}
      </ol>

      <footer className={styles.foot}>
        <p>Goals stay distinct from verified skills.</p>
        <Link href="/systems">Explore the engineering map <span aria-hidden="true">↗</span></Link>
      </footer>
    </main>
  );
}
