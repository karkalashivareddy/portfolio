import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { additionalProjects, projects } from "../../data/projects";
import type { Project } from "../../lib/types";
import ProjectArtwork from "../../components/projects/ProjectArtwork";
import Scene from "../../components/living/Scene";
import styles from "./projects.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description: "Project decisions, implementation evidence and limits from Shiva Reddy's software engineering work.",
  alternates: { canonical: "/projects" },
};

type Category = "all" | "backend" | "full-stack" | "systems" | "algorithms";
const categories: { id: Category; label: string; matches: (project: Project) => boolean }[] = [
  { id: "all", label: "All", matches: () => true },
  { id: "backend", label: "Backend", matches: (project) => /backend|spring boot|java/i.test(`${project.type} ${project.stack.join(" ")}`) },
  { id: "full-stack", label: "Full-stack", matches: (project) => /full-stack/i.test(project.type) },
  { id: "systems", label: "Systems", matches: (project) => /backend\/systems|posix|sqlite|rabbitmq|linux/i.test(`${project.type} ${project.stack.join(" ")} ${project.tags.join(" ")}`) },
  { id: "algorithms", label: "Algorithms", matches: (project) => /algorithm|dsa|tree|graph/i.test(`${project.type} ${project.stack.join(" ")} ${project.tags.join(" ")}`) },
];

const flagshipSlugs = new Set([
  "lifelink-blood-network",
  "loginsight-analyzer",
  "cloudresilience-commerce",
]);

const projectAccents: Record<string, string> = {
  "lifelink-blood-network": "#a3133c",
  "loginsight-analyzer": "#6656ba",
  "cloudresilience-commerce": "#2852c8",
  "llm-quality-monitoring-silent-regression": "#7460bd",
  "command-argument-passing-system": "#3155bf",
  "pharmastock-medicine-stock-management": "#397a75",
  "forgesense-industrial-intelligence": "#a5743b",
};

const shortTitle = (project: Project) => {
  const titles: Record<string, string> = {
    "lifelink-blood-network": "LifeLink",
    "loginsight-analyzer": "LogInsight",
    "cloudresilience-commerce": "CloudResilience",
    "llm-quality-monitoring-silent-regression": "LLM Quality Monitoring",
    "command-argument-passing-system": "CAPS",
    "pharmastock-medicine-stock-management": "PharmaStock",
    "forgesense-industrial-intelligence": "ForgeSense",
  };
  return titles[project.slug] ?? project.title.replace(/\s+[—–-]\s+.*/, "");
};

function ProjectArt({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <div className={`${styles.art} ${featured ? styles.artFeature : ""}`}>
      <ProjectArtwork project={project} mobileCrop />
      <span className={styles.artCaption}>Concept art · not product evidence</span>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className={styles.links}>
      <Link href={`/projects/${project.slug}`} className={styles.caseLink}>
        Case study <ArrowRight size={16} aria-hidden="true" />
      </Link>
      {project.github && (
        <a href={project.github} target="_blank" rel="noreferrer" className={styles.sourceLink}>
          Source <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

function Feature({ project, index }: { project: Project; index: number }) {
  return (
    <article className={styles.feature} style={{ "--project-accent": projectAccents[project.slug] ?? "#2852c8" } as CSSProperties}>
      <ProjectArt project={project} featured />
      <div className={styles.featureCopy}>
        <p className={styles.meta}>{project.type} <span>·</span> {project.status}</p>
        <h2><Link href={`/projects/${project.slug}`}>{shortTitle(project)}</Link></h2>
        <p className={styles.tagline}>{project.tagline}</p>
        <p className={styles.summary}>{project.summary}</p>
        {project.statusNote && <p className={styles.limit}>{project.statusNote}</p>}
        <ul className={styles.stack} aria-label={`${shortTitle(project)} technology stack`}>
          {project.stack.slice(0, 4).map((item) => <li key={item}>{item}</li>)}
        </ul>
        <ProjectLinks project={project} />
      </div>
      <span className={styles.projectIndex} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
    </article>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className={styles.card} style={{ "--project-accent": projectAccents[project.slug] ?? "#2852c8" } as CSSProperties}>
      <Link href={`/projects/${project.slug}`} className={styles.cardArt} aria-label={`Open ${shortTitle(project)} case study`}>
        <ProjectArt project={project} />
      </Link>
      <div className={styles.cardCopy}>
        <p className={styles.meta}>{project.type} <span>·</span> {project.status}</p>
        <h3><Link href={`/projects/${project.slug}`}>{shortTitle(project)}</Link></h3>
        <p className={styles.tagline}>{project.tagline}</p>
        <p className={styles.cardSummary}>{project.summary}</p>
        {project.statusNote && <p className={styles.cardLimit}>{project.statusNote}</p>}
        <ul className={styles.stack} aria-label={`${shortTitle(project)} technology stack`}>
          {project.stack.slice(0, 4).map((item) => <li key={item}>{item}</li>)}
        </ul>
        <ProjectLinks project={project} />
      </div>
      <span className={styles.cardIndex} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
    </article>
  );
}

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ category?: string | string[] }> }) {
  const query = await searchParams;
  const categoryParam = typeof query.category === "string" ? query.category : undefined;
  const selected = categories.some((item) => item.id === categoryParam) ? categoryParam as Category : "all";
  const selectedCategory = categories.find((item) => item.id === selected)!;
  const visibleProjects = projects.filter(selectedCategory.matches);
  const featured = visibleProjects.filter((project) => flagshipSlugs.has(project.slug));
  const leading = featured.length ? featured : visibleProjects.slice(0, 3);
  const remainder = visibleProjects.filter((project) => !leading.includes(project));

  return (
    <div className={styles.page}>
      <div className={styles.shell} data-align>
        <header className={styles.intro}>
          <Scene className={styles.bridgeScene}>
            <picture className="layer amb drift" style={{ "--depth": "5px" } as CSSProperties}>
              <source media="(max-width: 640px)" srcSet="/assets/scenes/projects/bridge-mobile.webp" />
              <Image src="/assets/scenes/projects/bridge-desktop.webp" alt="" fill sizes="(max-width: 640px) 100vw, 48vw" />
            </picture>
          </Scene>
          <div className={styles.introCopy}>
            <p className={styles.kicker}>Project archive <span>{projects.length} projects</span></p>
            <h1>What I built,<br /><em>and why.</em></h1>
            <p>Explore the decisions, evidence and limits behind my software projects.</p>
          </div>
          <Link className={styles.reviewLink} href="/quick-review">Quick review <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <svg className={styles.bridge} viewBox="0 0 240 80" aria-hidden="true">
            <path d="M4 18 C38 18 43 61 78 61 S119 20 154 20 S195 60 236 60" />
            <circle cx="4" cy="18" r="4" /><circle cx="236" cy="60" r="4" />
          </svg>
        </header>

        <nav className={styles.filters} aria-label="Filter projects by type">
          <span>Browse by</span>
          <div>
            {categories.map((category) => {
              const count = projects.filter(category.matches).length;
              const active = selected === category.id;
              return <Link key={category.id} href={category.id === "all" ? "/projects" : `/projects?category=${category.id}`} aria-current={active ? "page" : undefined} className={active ? styles.filterActive : undefined}>
                {category.label}<span>{count}</span>
              </Link>;
            })}
          </div>
          <p className={styles.filterStatus} aria-live="polite">Showing {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"}</p>
        </nav>

        {leading.length > 0 && <section className={styles.flagships} aria-labelledby="flagships-heading">
          <div className={styles.sectionHeading}><div><p className={styles.kicker}>Selected work</p><h2 id="flagships-heading">Three projects, up close</h2></div><p>Each case study follows a real build from its problem through implementation and limits.</p></div>
          {leading.slice(0, 3).map((project, index) => <Feature key={project.slug} project={project} index={index} />)}
        </section>}

        {remainder.length > 0 && <section className={styles.collection} aria-labelledby="collection-heading">
          <div className={styles.sectionHeading}><div><p className={styles.kicker}>More work</p><h2 id="collection-heading">A wider view</h2></div><p>Coursework and focused builds stay in proportion to their scope, with source links easy to inspect.</p></div>
          <div className={styles.grid}>{remainder.map((project, index) => <ProjectCard key={project.slug} project={project} index={index + leading.length} />)}</div>
        </section>}

        <section className={styles.repositoryShelf} aria-labelledby="repository-heading">
          <div><p className={styles.kicker}>Other repositories</p><h2 id="repository-heading">Practice and coursework</h2></div>
          <div className={styles.repositoryList}>{additionalProjects.map((item) => <article key={item.name}>
            <div><h3>{item.name}</h3><p>{item.scope} · {item.language}</p><small>{item.note}</small></div>
            {item.url && <a href={item.url} target="_blank" rel="noreferrer" aria-label={`Open source: ${item.name} repository`}>Open source <ArrowUpRight size={15} aria-hidden="true" /></a>}
          </article>)}</div>
        </section>

        <footer className={styles.end}><span>Shiva Reddy · Engineering portfolio</span><Link href="/quick-review">Quick review <ArrowRight size={15} aria-hidden="true" /></Link></footer>
      </div>
    </div>
  );
}
