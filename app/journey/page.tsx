import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Scene from "../../components/living/Scene";
import { timeline } from "../../data/timeline";
import styles from "./journey.module.css";

export const metadata: Metadata = {
  title: "Journey",
  description: "A dated trail through Karkala Shiva Reddy’s public projects, coursework, and coding practice.",
  alternates: { canonical: "/journey" },
};

const entries = timeline.filter((entry) => entry.date !== "Ongoing" && entry.title !== "GitHub account created");

export default function JourneyPage() {
  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <div className={styles.headCopy} data-align>
          <p className={styles.kicker}>A dated record of learning and building</p>
          <h1 className={styles.title}>The work<br /><em>so far.</em></h1>
          <p className={styles.dek}>Coursework and personal projects, with dates and sources. These milestones describe public artifacts, not professional employment.</p>
        </div>
        <Scene className={styles.heroScene}>
          <picture>
            <source media="(max-width: 700px)" srcSet="/assets/scenes/journey/journey-mobile.webp" />
            <Image src="/assets/scenes/journey/journey-desktop.webp" alt="A winding mountain trail seen from above, marked by small stones" fill sizes="(max-width: 700px) 100vw, 48vw" priority />
          </picture>
          <span className={`${styles.mist} amb drift`} aria-hidden="true" />
        </Scene>
      </header>

      <Scene className={styles.trailScene}>
        <section className={styles.rail} aria-label="Dated engineering and learning milestones">
          <svg className={styles.trail} viewBox="0 0 24 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M12 0 C18 8 6 12 12 20 S18 32 12 40 S6 52 12 60 S18 72 12 80 S6 92 12 100" pathLength="100" />
          </svg>
          {entries.map((entry) => (
            <article className={styles.entry} key={`${entry.date}-${entry.title}`}>
              <span className={styles.marker} aria-hidden="true" />
              <time className={styles.date}>{entry.date}</time>
              <div className={styles.entryBody}><h2>{entry.title}</h2><p>{entry.detail}</p></div>
              <p className={styles.meta}><span>{entry.kind}</span><span>{entry.source}</span></p>
            </article>
          ))}
        </section>
      </Scene>

      <footer className={styles.end}>
        <p>Next: connect the trail of work to the projects themselves.</p>
        <Link href="/projects">Explore projects <span aria-hidden="true">↗</span></Link>
      </footer>
    </div>
  );
}
