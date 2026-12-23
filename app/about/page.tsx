import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { profile } from "../../data/profile";
import { timeline } from "../../data/timeline";
import Scene from "../../components/living/Scene";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name}, a ${profile.degree} student at KL University.`,
  alternates: { canonical: "/about" },
};

const milestones = timeline.filter((entry) => entry.date !== "Ongoing" && entry.title !== "GitHub account created").slice(-3);
const steps = [
  ["Understand", "Trace the request, state, and failure cases."],
  ["Build", "Make the smallest useful system that solves the problem."],
  ["Verify", "Run tests and inspect what the repository can prove."],
  ["State limits", "Separate working evidence from assumptions and next work."],
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroCopy} data-align>
          <p className={styles.kicker}>About me</p>
          <h1 className={styles.title}>Learning by<br /><em>building.</em></h1>
          <p className={styles.intro}>I’m {profile.name}, a Computer Science student at {profile.university} who likes understanding what happens beneath an interface.</p>
          <p className={styles.intro}>I work across Java, C, backend services, algorithms, and data models. My projects are academic or personal builds, with their evidence and limits described on each page.</p>
        </div>
        <Scene className={styles.scene}>
          <picture className={styles.sceneImage}>
            <source media="(max-width: 700px)" srcSet="/assets/scenes/about/about-mobile.webp" />
            <Image src="/assets/scenes/about/about-desktop.webp" alt="A climber resting beside a stream with a notebook and a young sapling" fill sizes="(max-width: 700px) 100vw, 48vw" />
          </picture>
          <span className={`${styles.grass} amb sway`} aria-hidden="true">✳</span>
        </Scene>
      </header>

      <section className={styles.education} aria-labelledby="education-title">
        <div className={styles.sectionHead}><p className={styles.kicker}>Education</p><h2 id="education-title">Current ground</h2></div>
        <dl className={styles.facts}>
          <div><dt>University</dt><dd>{profile.universityLong}</dd></div>
          <div><dt>Programme</dt><dd>{profile.degree}</dd></div>
          <div><dt>Expected</dt><dd>{profile.graduationYear}</dd></div>
        </dl>
      </section>

      <section className={styles.method} aria-labelledby="method-title">
        <div className={styles.sectionHead}><p className={styles.kicker}>How I work</p><h2 id="method-title">A useful loop</h2></div>
        <ol className={styles.steps}>
          {steps.map(([title, detail], index) => <li key={title}>
            <span className={styles.stepNumber} aria-hidden="true">0{index + 1}</span>
            <h3>{title}</h3><p>{detail}</p>
          </li>)}
        </ol>
      </section>

      <section className={styles.learning} aria-labelledby="learning-title">
        <div><p className={styles.kicker}>Currently learning</p><h2 id="learning-title">Used in coursework projects;<br /><em>now studying in depth.</em></h2></div>
        <p>Spring Boot and Docker have appeared in coursework projects. I’m continuing to study service design, repeatable local environments, distributed systems, system design, and cloud fundamentals.</p>
        <Link href="/learning">See current learning directions <span aria-hidden="true">↗</span></Link>
      </section>

      <section className={styles.milestones} aria-labelledby="milestones-title">
        <div className={styles.sectionHead}><p className={styles.kicker}>Selected milestones</p><h2 id="milestones-title">Work in progress</h2></div>
        <ol>
          {milestones.map((entry) => <li key={`${entry.date}-${entry.title}`}>
            <time>{entry.date}</time><div><h3>{entry.title}</h3><p>{entry.detail}</p></div>
          </li>)}
        </ol>
        <Link href="/journey">Follow the dated trail <span aria-hidden="true">↗</span></Link>
      </section>
    </div>
  );
}
