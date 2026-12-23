import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Scene from "../../components/living/Scene";
import { profile } from "../../data/profile";
import { codingPlatformsFallback, SNAPSHOT_DATE } from "../../data/coding";
import styles from "./learning.module.css";

const hackerRank = codingPlatformsFallback.find((platform) => platform.platform === "HackerRank");

const notes: Record<string, { why: string; build: string; status: string }> = {
  "Spring Boot": { why: "Deepen the service patterns already used in coursework projects.", build: "A small service with explicit validation, persistence, and tests.", status: "Used in coursework; studying in depth" },
  Docker: { why: "Make local multi-service work repeatable.", build: "A documented local environment for a coursework service.", status: "Used in coursework; studying in depth" },
  "Distributed systems": { why: "Understand retries, consistency, and partial failure.", build: "A small event flow with observable failure cases.", status: "Active study" },
  "System design": { why: "Reason about state, load, and operational trade-offs.", build: "A written design with explicit alternatives and limits.", status: "Active study" },
  Cloud: { why: "Learn deployment configuration and service operations.", build: "A small deployment exercise with a clear runbook.", status: "Active study" },
};

export const metadata: Metadata = {
  title: "Learning",
  description: "Current study directions and verified certificates for Karkala Shiva Reddy.",
  alternates: { canonical: "/learning" },
};

export default function LearningPage() {
  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <div className={styles.headCopy}>
          <p className={styles.kicker}>Learning directions</p>
          <h1 className={styles.title}>Keep<br /><em>growing.</em></h1>
          <p className={styles.dek}>These are active questions and study goals, separate from the skills already used in projects. Sapling height is decorative; it does not rate progress.</p>
        </div>
        <Scene className={styles.grove}>
          <picture>
            <source media="(max-width: 700px)" srcSet="/assets/scenes/grove/grove-mobile.webp" />
            <Image src="/assets/scenes/grove/grove-desktop.webp" alt="A small grove of five young saplings on pale mountain ground" fill sizes="(max-width: 700px) 100vw, 48vw" priority />
          </picture>
        </Scene>
      </header>

      <Scene className={styles.ledgerScene}>
      <section className={styles.ledger} aria-labelledby="ledger-title">
        <div className={styles.ledgerHead}><p className={styles.kicker}>The next questions</p><h2 id="ledger-title">Five directions</h2></div>
        <ol aria-label="Current learning goals">
          {profile.goals.map((goal, index) => {
            const item = notes[goal] ?? { why: "On the current learning roadmap.", build: "A small project with tests and a written trade-off.", status: "Active study" };
            return <li className={styles.entry} key={goal}>
              <span className={styles.index} aria-hidden="true">0{index + 1}</span>
              <div className={styles.goalBlock}><h3>{goal}</h3><p>{item.why}</p></div>
              <p className={styles.build}><strong>Next build</strong>{item.build}</p>
              <span className={styles.status}>{item.status}</span>
              <svg className={`${styles.leaves} amb sway`} viewBox="0 0 36 24" aria-hidden="true"><path d="M17 20C5 18 4 10 5 4c8 0 13 4 12 16Zm2 0C19 10 24 4 32 3c1 8-4 15-13 17Z" /></svg>
            </li>;
          })}
        </ol>
      </section>
      </Scene>

      {hackerRank?.certificates?.length ? <section className={styles.credentials} aria-labelledby="credentials-title">
        <div><p className={styles.kicker}>Verified platform record</p><h2 id="credentials-title">Verified certificates</h2></div>
        <ul>{hackerRank.certificates.map((certificate) => <li key={certificate}>{certificate}</li>)}</ul>
        <p className={styles.source}>HackerRank profile snapshot · {SNAPSHOT_DATE}</p>
        <a href={hackerRank.url} target="_blank" rel="noreferrer">View HackerRank profile <span aria-hidden="true">↗</span></a>
      </section> : null}

      <footer className={styles.foot}>
        <p>When a direction has project evidence, it belongs on the engineering map.</p>
        <Link href="/systems">Explore the skills map <span aria-hidden="true">↗</span></Link>
      </footer>
    </div>
  );
}
