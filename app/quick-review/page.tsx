import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Printer, Sprout } from "lucide-react";
import PrintButton from "./print-button";
import styles from "./quick-review.module.css";
import { profile, socials } from "../../data/profile";
import { projects } from "../../data/projects";
import { getCodolioSnapshot } from "../../lib/codolio";

export const metadata: Metadata = {
  title: "Quick Review | Karkala Shiva Reddy",
  description:
    "A concise, source-linked engineering portfolio summary for Karkala Shiva Reddy.",
  robots: { index: true, follow: true },
};

const reviewOrder = [
  "lifelink-blood-network",
  "loginsight-analyzer",
  "cloudresilience-commerce",
  "llm-quality-monitoring-silent-regression",
];
const selectedProjects = reviewOrder
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is (typeof projects)[number] => Boolean(project));
const reviewLimits: Record<string, string> = {
  "lifelink-blood-network": "Academic local demo; allocation suggestions are not clinically validated.",
  "loginsight-analyzer": "Academic DSA build; state is in memory and no external live telemetry is ingested.",
  "cloudresilience-commerce": "Team academic build; payments are simulated, deployment is local and recovery is unmeasured.",
  "llm-quality-monitoring-silent-regression": "v0.1.0; benchmark figures are repository-reported and not reproduced here.",
};

export const dynamic = "force-dynamic";

export default async function QuickReviewPage() {
  const codingSnapshot = await getCodolioSnapshot();
  const codechef = codingSnapshot.platforms.find((platform) => platform.platform.toLowerCase() === "codechef");
  const sourceLabel = codingSnapshot.meta.origin === "snapshot" ? "Codolio fallback" : "Codolio";
  return (
    <div className={`${styles.page} quick-review`}>
      <div className={styles.sheet}>
        <section className={styles.intro} aria-labelledby="profile-name">
          <p className={styles.eyebrow}><span>ENGINEERING PORTFOLIO</span><span>QUICK REVIEW / 2026</span><span className={styles.saplingMark} aria-hidden="true"><Sprout size={17} strokeWidth={1.5} /></span></p>
          <h1 id="profile-name">Karkala<br />Shiva Reddy<span className={styles.period}>.</span></h1>
          <div className={styles.introDetails}>
            <p className={styles.role}>{profile.role} <span aria-hidden="true">/</span> {profile.university} <span aria-hidden="true">/</span> Class of {profile.graduationYear}</p>
            <p className={styles.summary}>{profile.headline} Seeking software engineering internship opportunities.</p>
            <p className={styles.codingSnapshot} aria-label="Dated coding profile snapshot">
              <span><strong data-metric="solved-total">{codingSnapshot.aggregate.totalSolved.toLocaleString("en-IN")}</strong> recorded problems</span>
              <span><strong data-metric="codechef-rating">{codechef?.rating === undefined ? "Not reported" : codechef.rating.toLocaleString("en-IN")}</strong> CodeChef rating</span>
              <small>{sourceLabel} · {codingSnapshot.aggregate.asOf}</small>
            </p>
          </div>
          <div className={styles.contactBar} aria-label="Contact and professional profiles">
            <a href={`mailto:${socials.email}`}>Email <ArrowUpRight aria-hidden="true" size={14} /></a>
            <a href={socials.github.url} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight aria-hidden="true" size={14} /></a>
            <a href={socials.linkedin.url} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight aria-hidden="true" size={14} /></a>
            <a href={socials.codolio.url} target="_blank" rel="noopener noreferrer">Codolio <ArrowUpRight aria-hidden="true" size={14} /></a>
            <PrintButton />
          </div>
        </section>

        <section className={styles.bodyGrid} aria-label="Profile details">
          <aside className={styles.profileRail}>
            <section className={styles.detailBlock}>
              <h2>Education</h2>
              <p className={styles.detailTitle}>B.Tech, Computer Science</p>
              <p>{profile.universityLong}</p>
              <p>Expected graduation {profile.graduationYear}</p>
            </section>
            <section className={styles.detailBlock}>
              <h2>Engineering focus</h2>
              <ul className={styles.focusList}>
                {profile.current.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
            <section className={styles.detailBlock}>
              <h2>Developing toward</h2>
              <ul className={styles.focusList}>
                {profile.goals.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>
          </aside>

          <section className={styles.work} aria-labelledby="selected-work">
            <div className={styles.sectionHeading}>
              <div><p className={styles.sectionIndex}>01 / SELECTED WORK</p><h2 id="selected-work">Selected work.</h2></div>
              <Link className={styles.allWork} href="/projects">Explore all work <ArrowUpRight aria-hidden="true" size={15} /></Link>
            </div>
            <ol className={styles.projectList}>
              {selectedProjects.map((project, index) => (
                <li className={styles.project} key={project.slug}>
                  <span className={`${styles.projectIndex} ${index === 0 ? styles.projectIndexLead : ""}`}>{String(index + 1).padStart(2, "0")}</span>
                  <div className={styles.projectMain}>
                    <p className={styles.projectType}>{project.type} <span aria-hidden="true">/</span> {project.status.replaceAll("-", " ")}</p>
                    <h3>{project.title}</h3>
                    <p className={styles.projectSummary}>{project.summary.split(/\.(?:\s|$)/, 1)[0]}.</p>
                    <ul className={styles.tags} aria-label={`${project.title} technologies`}>
                      {project.stack.slice(0, 5).map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                    <p className={styles.scope}>{reviewLimits[project.slug] ?? project.status.replaceAll("-", " ")}</p>
                    <div className={styles.projectLinks}>
                      <Link href={`/projects/${project.slug}`}>Read case study <ArrowUpRight aria-hidden="true" size={14} /></Link>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">View source <ArrowUpRight aria-hidden="true" size={14} /></a>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
            <p className={styles.disclosure}>Academic and local demonstrations are labeled individually; none is presented as a commercial deployment.</p>
          </section>
        </section>

        <footer className={styles.footer}>
          <p><span>OPEN TO</span> Software engineering internship opportunities</p>
          <a href={`mailto:${socials.email}`}>Start a conversation <ArrowUpRight aria-hidden="true" size={15} /></a>
        </footer>
        <p className={styles.printNote}><Printer aria-hidden="true" size={13} /> No separate résumé PDF is listed. Use Print / Save to export this verified profile.</p>
      </div>
    </div>
  );
}
