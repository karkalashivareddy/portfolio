import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Database, Layers3, Leaf, Mail } from "lucide-react";
import { projects } from "../../data/projects";
import { profile, socials } from "../../data/profile";
import { GithubIcon } from "../ui/BrandIcons";
import ProjectArtwork from "../projects/ProjectArtwork";
import LifelinkFlowExhibit from "../projects/lifelink/LifelinkFlowExhibit";
import PortfolioMotion from "./PortfolioMotion";
import LivingTreeRig from "./living/tree/LivingTreeRig";
import ValleyAtmosphere from "./living/atmosphere/ValleyAtmosphere";
import styles from "./HybridHome.module.css";

const showcase = [
  ["lifelink-blood-network", "LifeLink", "Blood donation coordination", "Java · Spring Boot · React"],
  ["loginsight-analyzer", "LogInsight", "Algorithms for log analysis", "Java · Spring Boot"],
  ["cloudresilience-commerce", "CloudResilience", "Transactional commerce", "Spring Boot · PostgreSQL"],
  ["llm-quality-monitoring-silent-regression", "LLMQ", "Quality monitoring for LLMs", "Java · Statistics"],
  ["command-argument-passing-system", "CAPS", "Linux process observability", "C · POSIX · SQLite"],
  ["pharmastock-medicine-stock-management", "PharmaStock", "Batch-aware inventory", "Express · MongoDB"],
  ["forgesense-industrial-intelligence", "ForgeSense", "Synthetic telemetry insights", "Spring Boot · Python"],
] as const;

const projectDecisions: Record<string, string> = {
  "loginsight-analyzer": "Replays trace steps emitted by the selected algorithm path, rather than inventing a sequence after the result.",
  "cloudresilience-commerce": "Keeps PostgreSQL as the business source of truth and uses an outbox to publish committed work.",
  "llm-quality-monitoring-silent-regression": "Pairs outputs and reports uncertainty so underpowered samples are not treated as a confident release signal.",
  "command-argument-passing-system": "Passes structured argv to the C engine with shell execution disabled, keeping one parser in the system.",
  "pharmastock-medicine-stock-management": "Runs stock mutations inside MongoDB replica-set transactions and allocates sales by FEFO.",
  "forgesense-industrial-intelligence": "Carries synthetic-data provenance through inference so generated results are not mistaken for live plant readings.",
};

function LifeLinkArt({ project }: { project: (typeof projects)[number] }) {
  return (
    <div className={styles.lifeArt}>
      <ProjectArtwork project={project} />
      <span className={styles.artCaption}>Concept artwork · not product UI</span>
    </div>
  );
}

function bySlug(slug: string) { return projects.find((project) => project.slug === slug); }

function LivingLeaves() {
  return <picture className={`${styles.leafLayer} ${styles.leafDrift}`}>
      <source media="(max-width: 620px)" srcSet="/assets/portfolio/hybrid-09-10/living/mobile-leaf-1.webp" type="image/webp" />
      <img src="/assets/portfolio/hybrid-09-10/living/desktop-leaf-1.webp" alt="" width="1536" height="1024" decoding="async" />
    </picture>;
}

export default function HybridHome() {
  const life = bySlug(showcase[0][0]);
  return <div className={`${styles.site} hybrid-home`}>
    <PortfolioMotion />
    <section className={styles.hero} aria-labelledby="home-title">
      <LivingTreeRig className={styles.heroRig} label="Cobalt landscape with source-anchored canopy growth and restrained directional branch movement" fit="contain" objectPosition={[1, 0.5]} mobileFit="cover" mobileObjectPosition={[0.5, 0.08]} canvasBackground="#f9f9fc" />
      <LivingLeaves />
      <div className={styles.homeAtmosphere} aria-hidden="true">
        <ValleyAtmosphere className={styles.desktopFogLayer} artwork="desktop" preserveAspectRatio="xMaxYMid meet" />
        <ValleyAtmosphere className={styles.mobileFogLayer} artwork="mobile" preserveAspectRatio="xMidYMin slice" />
      </div>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Computer Science · KL University</p>
          <h1 id="home-title">Karkala<br/>Shiva Reddy</h1>
          <span className={styles.signature} aria-hidden="true" />
          <p className={styles.degree}>B.Tech CSE at KL University <span>·</span> Expected 2029</p>
          <p className={styles.focus}>Java <i/> Spring Boot <i/> Backend Engineering <i/> DSA</p>
          <p className={styles.openLine}>Open to software engineering internships</p>
          <div className={styles.heroActions}>
            <a className={styles.primary} href="#selected-work">Selected work <ArrowDown size={17}/></a>
            <Link className={styles.secondary} href="/quick-review">Quick review <ArrowUpRight size={16}/></Link>
          </div>
        </div>
      </div>
    </section>

    <div className={styles.content}>
      <section id="selected-work" className={styles.featured} aria-labelledby="featured-title">
        <svg className={styles.trailBridge} viewBox="0 0 100 44" preserveAspectRatio="none" aria-hidden="true">
          <path d="M2 38 C23 38 22 10 48 13 S73 34 98 6" pathLength="1" />
        </svg>
        <div className={styles.folio}>
          <div className={styles.folioCopy}>
            <p className={styles.sectionLabel}>Selected work <span/></p>
            <h2 id="featured-title">LifeLink</h2>
            <p className={styles.projectSubhead}>Blood donation coordination</p>
            <p className={styles.featureSummary}>{life?.summary}</p>
            <p className={styles.scopeNote}>{life?.exhibitNote}</p>
            <div className={styles.tags}><span>Java</span><span>Spring Boot</span><span>React</span></div>
            <div className={styles.actionRow}>
              <Link className={styles.primary} href={`/projects/${showcase[0][0]}`}>Case study <ArrowRight size={16}/></Link>
              <a className={styles.secondary} href={life?.github} target="_blank" rel="noopener noreferrer">Source <ArrowUpRight size={15}/></a>
            </div>
          </div>
          {life && <LifeLinkArt project={life} />}
        </div>
        {life?.github && <LifelinkFlowExhibit githubUrl={life.github} projectStatus={life.statusNote ?? "Academic local demonstration"} variant="home" />}
      </section>

      <section className={styles.projects} aria-labelledby="projects-title">
        <div className={styles.sectionHead}><div><p className={styles.sectionLabel}>A few different problems <span/></p><h2 id="projects-title">More projects</h2></div><p>Selected backend, systems and full-stack work, with scope and limitations in each case study.</p></div>
        <div className={styles.projectExhibition}>
          {showcase.slice(1, 3).map(([slug, name, descriptor, stack]) => {
            const project = bySlug(slug);
            if (!project) return null;
            return <article className={styles.projectFeature} key={slug}>
              <Link className={styles.featureScene} href={`/projects/${slug}`} aria-label={`Open ${name} case study`}><ProjectArtwork project={project}/></Link>
              <div className={styles.featureCopy}>
                <p className={styles.featureKind}>{name === "LogInsight" ? "Algorithm traces" : "Transactional systems"}</p>
                <h3><Link href={`/projects/${slug}`}>{name}</Link></h3>
                <p className={styles.featureDescriptor}>{descriptor}</p>
                <p className={styles.decision}><strong>Engineering decision</strong>{projectDecisions[slug]}</p>
                <div className={styles.featureFooter}><span>{stack}</span><div className={styles.cardLinks}><Link href={`/projects/${slug}`}>Case study <ArrowUpRight size={14}/></Link><a href={project.github} target="_blank" rel="noopener noreferrer">Source <ArrowUpRight size={14}/></a></div></div>
              </div>
            </article>;
          })}
          <div className={styles.projectLedger} aria-label="More selected projects">
            {showcase.slice(3).map(([slug, name, descriptor, stack]) => {
              const project = bySlug(slug);
              if (!project) return null;
              return <article className={styles.projectNote} key={slug}>
                <Link className={styles.noteArt} href={`/projects/${slug}`} aria-label={`Open the ${name} engineering exhibit`}><ProjectArtwork project={project} mobileCrop /></Link>
                <div className={styles.noteBody}>
                  <div className={styles.noteHead}><h3>{name}</h3><span>{descriptor}</span></div>
                  <p><strong>Decision</strong>{projectDecisions[slug]}</p>
                  <div className={styles.noteFoot}><span>{stack}</span><div className={styles.cardLinks}><Link href={`/projects/${slug}`}>Case study <ArrowUpRight size={14}/></Link><a href={project.github} target="_blank" rel="noopener noreferrer">Source <ArrowUpRight size={14}/></a></div></div>
                </div>
              </article>;
            })}
          </div>
        </div>
        <Link className={styles.archiveLink} href="/projects">Explore all projects <ArrowRight size={16}/></Link>
      </section>

      <section className={styles.engineering} aria-labelledby="engineering-title">
        <div className={styles.coastArt} aria-hidden="true"><Image src="/assets/portfolio/hybrid-09-10/engineering-coast-desktop.webp" alt="" fill sizes="(max-width: 900px) 100vw, 48vw" /></div>
        <div className={styles.engineeringCopy}><p className={styles.sectionLabel}>Coding & GitHub <span/></p><h2 id="engineering-title">Code. Build. Iterate.</h2><p>Coursework, coding practice and project repositories in one place.</p><div><Link href="/github">GitHub <ArrowUpRight size={15}/></Link><Link href="/coding">Coding record <ArrowUpRight size={15}/></Link><Link href="/projects">Project sources <ArrowUpRight size={15}/></Link></div></div>
      </section>

      <section className={styles.about} aria-labelledby="about-title">
        <div className={styles.aboutTitle}><p className={styles.sectionLabel}>The person behind the work <span/></p><h2 id="about-title">About me</h2></div>
        <div className={styles.aboutBody}><p>{profile.shortBio}</p><div className={styles.skillList}><Link href="/systems"><Code2/>Backend development</Link><Link href="/learning"><Layers3/>Data structures & algorithms</Link><Link href="/journey"><Leaf/>Continuous learning</Link><Link href="/projects"><Database/>Databases & systems</Link></div><Link className={styles.textLink} href="/about">More about my approach <ArrowRight size={15}/></Link></div>
      </section>
    </div>

    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <Image className={styles.contactArt} src="/assets/portfolio/hybrid-09-10/contact-horizon-desktop.webp" alt="" fill sizes="100vw" />
      <div className={styles.contactInner}><div><p className={styles.sectionLabel}>Open to internship conversations <span/></p><h2 id="contact-title">Let’s connect.</h2><p>Interested in software engineering internships, backend work and thoughtful collaboration.</p></div><div className={styles.contactActions}><a className={styles.contactMail} href={`mailto:${socials.email}`}><Mail size={18}/>Contact me</a><a href={socials.github.url} target="_blank" rel="noopener noreferrer"><GithubIcon className="h-5 w-5"/>GitHub <ArrowUpRight size={14}/></a><a href={socials.linkedin.url} target="_blank" rel="noopener noreferrer"><span className={styles.inMark}>in</span>LinkedIn <ArrowUpRight size={14}/></a><Link href="/quick-review">Quick review <ArrowUpRight size={14}/></Link></div></div>
      <div className={styles.footerLine}><span>{profile.name}</span><span>B.Tech CSE · Expected 2029</span><Link href="/projects">Selected work</Link></div>
    </section>
  </div>;
}
