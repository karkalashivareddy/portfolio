import type { Metadata } from "next";
import Link from "next/link";
import styles from "./journey.module.css";
import { timeline } from "../../data/timeline";

export const metadata: Metadata = {
  title: "Journey",
  description: "A factual trajectory through Karkala Shiva Reddy's public projects, coursework and coding practice.",
  alternates: { canonical: "/journey" },
};

// Dated milestones form this route's evidence trail. Undated platform
// snapshots belong on /coding, where their source and as-of date are visible.
const datedTimeline = timeline.filter((entry) => entry.date !== "Ongoing");

export default function JourneyPage() {
  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <div>
          <p className={styles.kicker}>07 / Journey · dated work and learning</p>
          <h1 className={styles.title}>The path<br /><i>leaves traces.</i></h1>
        </div>
        <div>
          <div className={styles.count} aria-hidden="true">{String(datedTimeline.length).padStart(2, "0")}</div>
          <p className={styles.dek}>A factual trajectory through public repositories and coursework. These dates describe what was built or learned, not professional employment. Coding figures have their own source and as-of date.</p>
        </div>
      </header>
      <section className={styles.rail} aria-label="Dated engineering and learning milestones">
        {datedTimeline.map((entry, index) => (
          <article
            className={`${styles.entry} ${index === 0 ? styles.origin : ""} ${index === datedTimeline.length - 1 ? styles.latest : ""}`}
            key={`${entry.date}-${entry.title}`}
          >
            <span className={styles.date}>{entry.date}<span aria-hidden="true"> / {String(index + 1).padStart(2, "0")}</span></span>
            <div><h2>{entry.title}</h2><p>{entry.detail}</p></div>
            <small className={styles.meta}>{entry.kind}<br />{entry.source}</small>
          </article>
        ))}
      </section>
      <footer className={styles.end}>
        <span>Academic work · public artifacts · ongoing practice</span>
        <Link href="/projects">Explore the projects ↗</Link>
      </footer>
    </div>
  );
}
