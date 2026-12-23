import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ArrowRight } from "lucide-react";
import { additionalProjects, projects } from "../../data/projects";
import styles from "./projects.module.css";
import ProjectArtwork from "../../components/projects/ProjectArtwork";

export const metadata: Metadata = {
  title: "Projects",
  description: "A curated exhibition of Shiva Reddy’s software engineering projects.",
  alternates: { canonical: "/projects" },
};

function shortTitle(title: string) {
  return title.replace(/\s+[—–-]\s+.*/, "");
}

const projectAccents: Record<string, string> = {
  "lifelink-blood-network": "#b91f35",
  "loginsight-analyzer": "#7050c7",
  "cloudresilience-commerce": "#3f78d8",
  "llm-quality-monitoring-silent-regression": "#7460bd",
  "command-argument-passing-system": "#3859bf",
  "pharmastock-medicine-stock-management": "#408c87",
  "forgesense-industrial-intelligence": "#b17a39",
};

function archiveTitle(project: (typeof projects)[number]) {
  const labels: Record<string, string> = {
    "lifelink-blood-network": "LifeLink",
    "cloudresilience-commerce": "CloudResilience",
    "llm-quality-monitoring-silent-regression": "LLM Quality Monitoring",
    "pharmastock-medicine-stock-management": "PharmaStock",
    "forgesense-industrial-intelligence": "ForgeSense",
    "command-argument-passing-system": "Command Argument Passing",
  };
  return labels[project.slug] ?? shortTitle(project.title);
}

function Artwork({ project, index, featured = false }: { project: (typeof projects)[number]; index: number; featured?: boolean }) {
  const diagram = <ProjectArtwork project={project} />;
  return (
    <div className={`${styles.art} ${featured ? styles.artFeatured : ""}`} data-artwork-kind="illustrative-system-study">
      {diagram}
      <div className={styles.artLabel} aria-hidden="true">
        <span>System study / {String(index + 1).padStart(2, "0")}</span>
        <span>Illustration · not a product screenshot</span>
      </div>
    </div>
  );
}

function ProjectLinks({ project, featured = false }: { project: (typeof projects)[number]; featured?: boolean }) {
  return (
    <div className={styles.links}>
      <Link href={`/projects/${project.slug}`} className={styles.caseLink}>
        {featured ? "Open case study" : "Case study"}<ArrowUpRight size={17} aria-hidden="true" />
      </Link>
      {project.github && (
        <a href={project.github} target="_blank" rel="noreferrer" className={styles.sourceLink}>
          Source <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function ProjectFeature({ project, index }: { project: (typeof projects)[number]; index: number }) {
  return (
    <article
      id={project.slug}
      className={styles.feature}
      data-project-index={index + 1}
      style={{ "--project-accent": projectAccents[project.slug] ?? "#2345e8" } as CSSProperties}
    >
      <Artwork project={project} index={index} featured={index === 0} />
      <div className={styles.featureCopy}>
        <p className={styles.meta}>{project.class} <span>·</span> {project.status} <span>·</span> {project.type}</p>
        <h2><Link href={`/projects/${project.slug}`}>{archiveTitle(project)}</Link></h2>
        <p className={styles.tagline}>{project.tagline}</p>
        <p className={styles.summary}>{project.summary}</p>
        {project.statusNote && <p className={styles.limit}>{project.statusNote}</p>}
        {project.contribution && <p className={styles.contribution}><strong>My contribution</strong>{project.contribution}</p>}
        <ul className={styles.stack} aria-label={`${project.title} technology stack`}>
          {project.stack.slice(0, 5).map((item) => <li key={item}>{item}</li>)}
        </ul>
        <ProjectLinks project={project} featured={index === 0} />
      </div>
    </article>
  );
}

function IndexItem({ project, index }: { project: (typeof projects)[number]; index: number }) {
  return <a href={`#${project.slug}`}><span>{String(index + 1).padStart(2, "0")}</span>{shortTitle(project.title)}<ArrowDown size={14} aria-hidden="true" /></a>;
}

export default function ProjectsPage() {
  const [lead, ...rest] = projects;
  const primary = rest.slice(0, 6);
  const supporting = rest.slice(6);
  return (
    <div className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.intro}>
          <div className={styles.introText}>
            <p className={styles.kicker}>Selected engineering work <span>{String(projects.length).padStart(2, "0")} projects</span></p>
            <h1>Systems made<br /><em>inspectable.</em></h1>
          <p>Java, backend, algorithms and full-stack builds, shown through the decisions that make them work. Project artwork is an explanatory system study, not an application screenshot.</p>
          </div>
          <Link className={styles.reviewLink} href="/quick-review">Recruiter quick review <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <div className={styles.introIndex} aria-hidden="true"><span>PROJECT ARCHIVE</span><span>KL UNIVERSITY · CSE</span></div>
        </header>

        <ProjectFeature project={lead} index={0} />

        <nav className={styles.index} aria-label="Jump to a project">
          <span className={styles.indexHeading}>Explore the work</span>
          <div className={styles.indexItems}>{projects.map((project, index) => <IndexItem key={project.slug} project={project} index={index} />)}</div>
        </nav>

        <section className={styles.collection} aria-label="More project case studies">
          {primary.map((project, index) => <ProjectFeature key={project.slug} project={project} index={index + 1} />)}
        </section>

        {supporting.length > 0 && <section className={styles.supporting} aria-labelledby="supporting-heading">
          <div className={styles.supportingHead}><p className={styles.kicker}>More from the workbench</p><h2 id="supporting-heading">Coursework &amp; focused builds</h2><p>Smaller projects are kept in proportion to their scope, with their source easy to inspect.</p></div>
          <div className={styles.supportingList}>{supporting.map((project, index) => <ProjectFeature key={project.slug} project={project} index={index + 7} />)}</div>
        </section>}

        <section className={styles.repositoryShelf} aria-labelledby="repository-heading">
          <div><p className={styles.kicker}>Additional repositories</p><h2 id="repository-heading">Practice, kept visible.</h2></div>
          <div className={styles.repositoryList}>{additionalProjects.map((item) => <article key={item.name}>
            <div><h3>{item.name}</h3><p>{item.scope} · {item.language}</p><small>{item.note}</small></div>
            {item.url && <a href={item.url} target="_blank" rel="noreferrer" aria-label={`Open source: ${item.name} repository`}>Open source <ArrowUpRight size={16} aria-hidden="true" /></a>}
          </article>)}</div>
        </section>
        <footer className={styles.end}><span>Shiva Reddy · Engineering portfolio</span><Link href="/quick-review">Quick review <ArrowRight size={16} aria-hidden="true" /></Link></footer>
      </div>
    </div>
  );
}
