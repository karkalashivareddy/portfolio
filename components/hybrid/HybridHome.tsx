import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Code2, Database, Layers3, Leaf, Mail } from "lucide-react";
import { projects } from "../../data/projects";
import { profile, socials } from "../../data/profile";
import { codingPlatformsUrl } from "../../data/coding";
import type { CodingSnapshot } from "../../lib/types";
import { GithubIcon } from "../ui/BrandIcons";
import ProjectArtwork from "../projects/ProjectArtwork";
import LifelinkFlowExhibit from "../projects/lifelink/LifelinkFlowExhibit";
import PortfolioMotion from "./PortfolioMotion";
import Scene from "../living/Scene";
import LivingTree from "../living/LivingTree";
import CountUp from "../living/CountUp";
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

function LifeLinkArt() {
  return (
    <Scene className={styles.lifeArt}>
      <picture className={`${styles.lifeArtImage} layer`} style={{ "--depth": "6px" } as React.CSSProperties}>
        <source media="(max-width: 620px)" srcSet="/assets/scenes/lifelink/ribbon-mobile.webp" />
        <Image src="/assets/scenes/lifelink/ribbon-desktop.webp" alt="A crimson drop linked to a flowing ribbon and petals above a misty mountain trail. Concept artwork for LifeLink." fill sizes="(max-width: 620px) 100vw, 50vw" />
      </picture>
      <svg className={`${styles.ribbonTrace} ${styles.ribbonTraceDesktop}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="100" d="M49 41 C49 33 52 29 56 31 C63 34 65 47 72 48 C79 49 85 39 91 36" /></svg>
      <svg className={`${styles.ribbonTrace} ${styles.ribbonTraceMobile}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path pathLength="100" d="M26 51 C25 45 25 37 27 33 C29 27 33 29 37 32 C45 39 52 44 62 41 C74 38 83 35 92 35" /></svg>
      <span className={styles.artCaption}>Concept artwork · not product UI</span>
    </Scene>
  );
}

function FeaturePainting({ slug }: { slug: "loginsight-analyzer" | "cloudresilience-commerce" }) {
  const isLog = slug === "loginsight-analyzer";
  const base = isLog ? "/assets/scenes/loginsight/traces" : "/assets/scenes/cloudresilience/shield";
  return <Scene className={styles.projectFeatureArt}>
    <picture className="layer amb drift" style={{ "--depth": "5px" } as React.CSSProperties}>
      <source media="(max-width: 620px)" srcSet={`${base}-mobile.webp`} />
      <Image src={`${base}-desktop.webp`} alt="" fill sizes="(max-width: 620px) 100vw, 54vw" />
    </picture>
    <span className={styles.conceptTag}>Concept painting</span>
  </Scene>;
}

function bySlug(slug: string) { return projects.find((project) => project.slug === slug); }

function makeProofItems(snapshot: CodingSnapshot) {
  const codechef = snapshot.platforms.find((item) => item.platform.toLowerCase() === "codechef");
  const source = snapshot.meta.origin === "snapshot" ? "Codolio fallback" : "Codolio";
  return [
  { label: "Cross-platform solved total", value: snapshot.aggregate.totalSolved, metric: "solved-total", detail: "Recorded counts; not unique", source, href: codingPlatformsUrl, date: snapshot.aggregate.asOf },
  { label: "CodeChef rating", value: codechef?.rating, metric: "codechef-rating", detail: "Current profile rating", source, href: codechef?.url ?? codingPlatformsUrl, date: snapshot.aggregate.asOf },
  { label: "Projects documented", value: projects.length, detail: "Across the project archive", source: "Project archive", href: "/projects", date: "Repository data" },
  { label: "Coding platforms linked", value: snapshot.aggregate.platforms, detail: "Profiles in the snapshot", source, href: codingPlatformsUrl, date: snapshot.aggregate.asOf },
  ] as const;
}

function Cairn({ index }: { index: number }) {
  return (
    <svg className={styles.proofCairn} viewBox="0 0 54 38" aria-hidden="true" style={{ "--cairn-delay": `${index * 80}ms` } as React.CSSProperties}>
      <g className={styles.cairnTop}><path d="M27 4 34 13H20Z" /><path d="M18 15c0-2.2 4-4 9-4s9 1.8 9 4-4 3-9 3-9-.8-9-3Z" /></g>
      <g className={styles.cairnMiddle}><path d="M12 22c0-3 6.7-5 15-5s15 2 15 5-6.7 4-15 4-15-1-15-4Z" /></g>
      <g className={styles.cairnBase}><path d="M6 31c0-3 9.4-5 21-5s21 2 21 5-9.4 4-21 4S6 34 6 31Z" /></g>
    </svg>
  );
}

function ProofStrip({ snapshot }: { snapshot: CodingSnapshot }) {
  const proofItems = makeProofItems(snapshot);
  return (
    <Scene className={styles.proofStripScene}>
      <section className={styles.proofStrip} aria-label="Project and coding snapshot">
        <span className={`${styles.proofMist} amb drift`} aria-hidden="true" />
        {proofItems.map((item, index) => (
          <article className={styles.proofItem} key={item.label} style={{ "--proof-index": index } as React.CSSProperties}>
            <Cairn index={index} />
            <p className={styles.proofValue}>{typeof item.value === "number" ? <CountUp value={item.value} metric={"metric" in item ? item.metric : undefined} /> : <span data-metric={"metric" in item ? item.metric : undefined}>Not reported</span>}</p>
            <h2>{item.label}</h2>
            <p className={styles.proofDetail}>{item.detail}</p>
            <a className={styles.proofSource} href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noreferrer" : undefined}>
              {item.source} <span aria-hidden="true">·</span> {item.date}
            </a>
          </article>
        ))}
      </section>
    </Scene>
  );
}

export default function HybridHome({ codingSnapshot }: { codingSnapshot: CodingSnapshot }) {
  const life = bySlug(showcase[0][0]);
  return <div className={`${styles.site} hybrid-home`}>
    <PortfolioMotion />
    <section className={styles.hero} aria-labelledby="home-title">
      <Scene className={styles.heroScene}>
        <LivingTree />
      </Scene>
        <div className={styles.heroInner} data-align>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Computer Science · KL University</p>
          <h1 id="home-title"><span>Karkala</span><span>Shiva Reddy</span></h1>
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

    <ProofStrip snapshot={codingSnapshot} />

    <div className={styles.content} data-align>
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
          {life && <LifeLinkArt />}
        </div>
        {life?.github && <LifelinkFlowExhibit githubUrl={life.github} projectStatus={life.statusNote ?? "Academic local demonstration"} variant="home" />}
      </section>

      <section className={styles.projects} aria-labelledby="projects-title">
        <div className={styles.sectionHead}><div><p className={styles.sectionLabel}>A few different problems <span/></p><h2 id="projects-title">More projects</h2></div><p>Selected backend, systems and full-stack work, with scope and limitations in each case study.</p></div>
        <div className={styles.projectExhibition}>
          {showcase.slice(1, 3).map(([slug, name, descriptor, stack]) => {
            const project = bySlug(slug);
            if (!project) return null;
            const paintingSlug = slug === "loginsight-analyzer" ? slug : "cloudresilience-commerce";
            return <article className={styles.projectFeature} key={slug}>
              <Link className={styles.featureScene} href={`/projects/${slug}`} aria-label={`Open ${name} case study`}><FeaturePainting slug={paintingSlug}/></Link>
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
        <div className={styles.aboutTitle}><p className={styles.sectionLabel}>The person behind the work <span/></p><h2 id="about-title">About me</h2><Scene className={styles.homeAboutArt}><picture className="layer amb drift"><source media="(max-width: 620px)" srcSet="/assets/scenes/home-about/rest-mobile.webp"/><Image src="/assets/scenes/home-about/rest-desktop.webp" alt="A climber rests on a granite ledge with an open notebook in the wind." fill sizes="(max-width: 620px) 100vw, 38vw"/></picture><svg viewBox="0 0 100 20" aria-hidden="true"><path d="M4 7h18m7 0h18m7 0h18m7 0h17"/></svg></Scene></div>
        <div className={styles.aboutBody}><p>{profile.shortBio}</p><div className={styles.skillList}><Link href="/systems"><Code2/>Backend development</Link><Link href="/learning"><Layers3/>Data structures & algorithms</Link><Link href="/journey"><Leaf/>Continuous learning</Link><Link href="/projects"><Database/>Databases & systems</Link></div><Link className={styles.textLink} href="/about">More about my approach <ArrowRight size={15}/></Link><Link className={styles.howILearn} href="/learning">How I learn <ArrowRight size={14}/></Link></div>
      </section>
    </div>

    <Scene className={styles.contactScene}>
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <picture className={`${styles.contactArt} layer amb drift`} style={{ "--depth": "3px" } as React.CSSProperties}>
        <source media="(max-width: 620px)" srcSet="/assets/scenes/home-contact/ridge-mobile.webp" />
        <Image src="/assets/scenes/home-contact/ridge-desktop.webp" alt="" fill sizes="100vw" />
      </picture>
      <div className={styles.contactInner}><div><p className={styles.sectionLabel}>Open to internship conversations <span/></p><h2 id="contact-title">Let’s connect.</h2><p>Interested in software engineering internships, backend work and thoughtful collaboration.</p></div><div className={styles.contactActions}><a className={styles.contactMail} href={`mailto:${socials.email}`}><Mail size={18}/>Contact me</a><a href={socials.github.url} target="_blank" rel="noopener noreferrer"><GithubIcon className="h-5 w-5"/>GitHub <ArrowUpRight size={14}/></a><a href={socials.linkedin.url} target="_blank" rel="noopener noreferrer"><span className={styles.inMark}>in</span>LinkedIn <ArrowUpRight size={14}/></a><Link href="/quick-review">Quick review <ArrowUpRight size={14}/></Link></div></div>
      <div className={styles.footerLine}><span>{profile.name}</span><span>B.Tech CSE · Expected 2029</span><Link href="/projects">Selected work</Link></div>
    </section>
    </Scene>
  </div>;
}
