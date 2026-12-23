import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { profile, socials } from "../../data/profile";
import { timeline } from "../../data/timeline";
import EmailCopyButton from "../../components/ui/EmailCopyButton";
import styles from "./about.module.css";

const datedTimeline = timeline.filter((entry) => entry.date !== "Ongoing");

export const metadata: Metadata = {
  title: "About",
  description: `The story behind ${profile.name} — ${profile.degree} at KL University and builder of academic software systems.`,
  alternates: { canonical: "/about" },
};

const facts = [
  ["Education", profile.universityLong],
  ["Degree", profile.degree],
  ["Graduating", String(profile.graduationYear)],
  ["Based in", profile.location],
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <header className={styles.opening}>
        <div className={styles.mastline}>
          <span>Personal record <span aria-hidden="true">/</span> 01</span>
          <span>Computer science <span aria-hidden="true">·</span> India</span>
        </div>

        <div className={styles.openingBody}>
          <div className={styles.identity}>
            <p className={styles.kicker}>Karkala Shiva Reddy</p>
            <h1 className={styles.title}>A mind for<br /><em>systems.</em></h1>
            <p className={styles.signature}>I learn by making systems explain themselves.</p>
          </div>
          <aside className={styles.lead} aria-label="Introduction">
            <span className={styles.sectionIndex}>FIELD NOTE <b>001</b></span>
            <p>{profile.headline}</p>
            <span className={styles.leadRule} aria-hidden="true" />
            <p className={styles.bio}>{profile.shortBio}</p>
          </aside>
          <div className={styles.axis} aria-hidden="true"><span>ABOUT THE ENGINEER</span><span>01 — 04</span></div>
        </div>

        <div className={styles.openingFoot}>
          <span>Beyond the interface. Beneath the surface.</span>
          <Link href="/projects">Explore selected work <span aria-hidden="true">↗</span></Link>
        </div>
      </header>

      <figure className={styles.landscape}>
        <Image
          src="/assets/portfolio/hybrid-09-10/hero-landscape.webp"
          alt="A cobalt tree and distant mountain ridges above a quiet valley"
          fill
          sizes="(max-width: 700px) 100vw, 1280px"
          priority
        />
        <figcaption>
          <span>FIELD NOTE / 02</span>
          <span>Learn the terrain. Then build with it.</span>
        </figcaption>
      </figure>

      <section className={styles.record} aria-labelledby="record-title">
        <div className={styles.recordIntro}>
          <span className={styles.sectionIndex}>THE RECORD <b>02</b></span>
          <h2 id="record-title">Grounded<br />in <em>practice.</em></h2>
          <p>Academic context, stated plainly.</p>
        </div>
        <dl className={styles.factList}>
          {facts.map(([label, value], index) => (
            <div className={styles.fact} key={label}>
              <dt><span>0{index + 1}</span>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className={styles.practice} aria-labelledby="practice-title">
        <div className={styles.practiceHeading}>
          <span className={styles.sectionIndex}>WORKING METHOD <b>03</b></span>
          <h2 id="practice-title">Understand<br />the parts.<br /><em>Build the whole.</em></h2>
          <p className={styles.marginNote}>LEARNING<br />IN PUBLIC</p>
        </div>
        <div className={styles.practiceCopy}>
          <p>I&apos;m a B.Tech Computer Science student at <strong>{profile.university}</strong>, building in Java and C. I gravitate toward work where the important part sits below the screen: how a request is checked, how state changes, and what happens when a step fails.</p>
          <p>That interest runs through algorithm practice, Linux process work, backend services and data models. The projects here are academic, local or team builds; each page separates repository evidence from claims the work does not support.</p>
          <div className={styles.direction}>
            <span className={styles.sectionIndex}>CURRENT DIRECTION</span>
            <p>{profile.goals.join(" / ")}</p>
            <small>Learning goals, not claims of completed expertise. Seeking a software engineering internship to build practical experience through reviewed work.</small>
          </div>
          <nav className={styles.socials} aria-label="Social profiles">
            <a href={socials.github.url} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
            <a href={socials.linkedin.url} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href={socials.codolio.url} target="_blank" rel="noreferrer">Codolio <span aria-hidden="true">↗</span></a>
            {socials.email && <a href={`mailto:${socials.email}`}>Email <span aria-hidden="true">↗</span></a>}
          </nav>
        </div>
      </section>

      <section className={styles.trajectory} aria-labelledby="trajectory-title">
        <div className={styles.trajectoryHead}>
          <div><span className={styles.sectionIndex}>A PUBLIC RECORD <b>04</b></span><h2 id="trajectory-title">Work in<br /><em>progress.</em></h2></div>
          <Link className={styles.journeyLink} href="/journey">Open the full journey <span aria-hidden="true">↗</span></Link>
        </div>
        <ol className={styles.list}>
          {datedTimeline.slice(0, 4).map((entry, index) => (
            <li className={styles.item} key={`${entry.date}-${entry.title}`}>
              <span className={styles.itemNo} aria-hidden="true">0{index + 1}</span>
              <time className={styles.date}>{entry.date}</time>
              <div className={styles.itemBody}><h3>{entry.title}</h3><p>{entry.detail}</p><small>{entry.kind} <span aria-hidden="true">·</span> {entry.source}</small></div>
              <span className={styles.itemArrow} aria-hidden="true">↗</span>
            </li>
          ))}
        </ol>
      </section>

      <footer className={styles.foot}>
        <span>Engineering direction <b>/</b> Java · algorithms · backend systems</span>
        {socials.email && <EmailCopyButton>Copy email</EmailCopyButton>}
      </footer>
    </div>
  );
}
