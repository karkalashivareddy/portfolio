import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import type { CaseStudy, Project } from "../../lib/types";
import { caseStudies } from "../../data/caseStudies";
import { projects, CLASS_META } from "../../data/projects";
import { projectFlows } from "../../data/projectFlows";
import { SITE_URL } from "../../lib/site";
import Button from "../ui/Button";
import { GithubIcon } from "../ui/BrandIcons";
import FlowDiagram from "./FlowDiagram";
import CaseStudyStage from "./CaseStudyStage";
import ProjectArtwork, { hasProjectArtworkImage } from "./ProjectArtwork";
import ProjectExhibit3D from "./ProjectExhibit3D";
import LifeLinkFlowExhibit from "./lifelink/LifelinkFlowExhibit";
import LogInsightEvidenceExhibit from "./LogInsightEvidenceExhibit";
import CloudResilienceArchitecture from "./CloudResilienceArchitecture";
import LLMQualityEvidenceExhibit from "./LLMQualityEvidenceExhibit";
import CAPSEvidenceExhibit from "./CAPSEvidenceExhibit";
import PharmaStockEvidenceExhibit from "./PharmaStockEvidenceExhibit";
import ForgeSenseEvidenceExhibit from "./ForgeSenseEvidenceExhibit";
import styles from "./ProjectDetail.module.css";

const STATUS_LABEL: Record<string, string> = {
  "publishing-soon": "Publishing soon",
  published: "Published",
  academic: "Academic build",
  "local-demo": "Local demo",
};

const SECTION_COPY: Record<string, { problem: string; system: string; ending: string }> = {
  "pharmastock-medicine-stock-management": {
    problem: "Pharmacy staff need one place to see stock, expiring batches and low-stock items before a shortage becomes a surprise.",
    system: "Stock can change from a purchase, a sale, a refund, or an adjustment. Each of those runs inside a MongoDB replica-set transaction, so a failure part-way through leaves neither the batch quantity nor the audit trail changed.",
    ending: "A real backend with a real domain model: batches, transactions, expiry, roles and derived analytics, verified by integration and browser suites.",
  },
  "command-argument-passing-system": {
    problem: "Command execution hides almost everything worth seeing: whether exec succeeded, what argv the program actually received, and whether the PID you are looking at is still the same process.",
    system: "A compiled C11/POSIX engine runs the real lifecycle — fork, execvp, waitpid — against a verified absolute path, while the gateway samples /proc for the tracked child and records the result as a validated event stream.",
    ending: "An observability tool whose hardest requirement was honesty: every displayed value is observed, derived, or explicitly unavailable.",
  },
  "hospital-bed-management-system": {
    problem: "Hospitals need a live availability view instead of manually reconciling bed status across separate lists.",
    system: "A RESTful Express API over MySQL feeds two clients: a vanilla HTML/CSS/JS dashboard and a React interface with bed cards and filtering.",
    ending: "A focused CRUD system whose value is clarity: a status can be read, changed and retrieved through one consistent API.",
  },
};

function stageNumber(index: number) {
  return String(index).padStart(2, "0");
}

function StageHeading({ number, children }: { number: string; children: React.ReactNode }) {
  return <h2 className={`case-study-heading ${styles.heading}`}><span>{number}</span>{children}</h2>;
}

function ListBlock({ items, className = "" }: { items: string[]; className?: string }) {
  return <ul className={`case-study-list ${styles.list} ${className}`}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function StackStrip({ study, project }: { study?: CaseStudy; project: Project }) {
  const groups = study?.stack ?? [{ category: "Stack", items: project.stack }];
  return <div className={`case-stack-strip ${styles.stack}`}>{groups.map((group) => <div key={group.category}><span>{group.category}</span><p>{group.items.join("  ·  ")}</p></div>)}</div>;
}

export default function ProjectDetail({ project }: { project: Project }) {
  const study = caseStudies[project.slug];
  const copy = SECTION_COPY[project.slug];
  const flow = projectFlows[project.slug];
  const titleBySlug = new Map(projects.map((item) => [item.slug, item.title]));
  const relatedSlugs = study?.related ?? [];
  const relatedProjects = relatedSlugs.map((slug) => projects.find((item) => item.slug === slug)).filter(Boolean) as Project[];
  const projectIndex = projects.findIndex((item) => item.slug === project.slug) + 1;
  const isFlagship = project.class === "flagship";
  const detailHeading = project.slug === "lifelink-blood-network" ? "ORGANIZATION MODEL"
    : project.slug === "cloudresilience-commerce" ? "COMMERCE"
      : project.slug === "llm-quality-monitoring-silent-regression" ? "EVALUATION"
        : project.slug === "pharmastock-medicine-stock-management" ? "INVENTORY"
          : project.slug === "command-argument-passing-system" ? "PROCESS" : "LIFECYCLE";
  const decisionHeading = project.slug === "lifelink-blood-network" ? "ROLE BOUNDARIES"
    : project.slug === "cloudresilience-commerce" ? "CONSISTENCY"
      : project.slug === "llm-quality-monitoring-silent-regression" ? "STATISTICAL GATES"
        : project.slug === "pharmastock-medicine-stock-management" ? "INVENTORY DECISIONS"
          : "ENGINEERING DECISIONS";
  const displayTitle = project.slug === "lifelink-blood-network"
    ? "LifeLink\nBlood Network"
    : project.slug === "cloudresilience-commerce"
      ? "Cloud\nResilience"
      : project.slug === "llm-quality-monitoring-silent-regression"
        ? "LLM Quality\nMonitoring"
        : project.slug === "loginsight-analyzer"
          ? "LogInsight\nAnalyzer"
          : project.slug === "pharmastock-medicine-stock-management"
            ? "PharmaStock\nMedicine Management"
            : project.slug === "forgesense-industrial-intelligence"
              ? "ForgeSense\nIndustrial Intelligence"
              : project.slug === "command-argument-passing-system"
                ? "Command-Argument\nPassing System"
                : project.slug === "hospital-bed-management-system"
                  ? "Hospital Bed\nManagement\nSystem"
            : project.slug === "dsa2-java-projects"
              ? "DSA-2\nJava Projects"
                  : project.title.replace(/\s[—–]\s/, "\n");
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    description: project.summary,
    codeRepository: project.github ?? undefined,
    programmingLanguage: project.stack[0],
    url: `${SITE_URL}/projects/${project.slug}`,
  };

  const systemFirst = ["lifelink-blood-network", "command-argument-passing-system", "forgesense-industrial-intelligence"].includes(project.slug);
  const systemLabel = project.slug === "lifelink-blood-network" ? "The request and fulfillment path"
    : project.slug === "loginsight-analyzer" ? "The event journey"
      : project.slug === "cloudresilience-commerce" ? "Service topology and delivery boundaries"
        : project.slug === "llm-quality-monitoring-silent-regression" ? "The evaluation and quality gate"
          : project.slug === "command-argument-passing-system" ? "The command process trace"
            : project.slug === "pharmastock-medicine-stock-management" ? "The stock and FEFO ledger"
              : project.slug === "forgesense-industrial-intelligence" ? "Telemetry through anomaly analysis" : "The system, made inspectable";
  const systemHeading = project.slug === "lifelink-blood-network" ? "WORKFLOW"
    : project.slug === "loginsight-analyzer" ? "EVENT JOURNEY"
      : project.slug === "cloudresilience-commerce" ? "TOPOLOGY"
        : project.slug === "llm-quality-monitoring-silent-regression" ? "QUALITY GATES"
          : project.slug === "command-argument-passing-system" ? "PROCESS TRACE"
            : project.slug === "pharmastock-medicine-stock-management" ? "STOCK LEDGER"
              : project.slug === "forgesense-industrial-intelligence" ? "TELEMETRY PATH" : "SYSTEM";
  const systemStage = (
    <CaseStudyStage id="case-system" label={systemLabel} className="case-study-stage-system">
      <div className={styles.systemComposition}>
        <div className={`case-study-stage-heading ${styles.systemHeading}`}><StageHeading number={project.slug === "lifelink-blood-network" ? "01" : "02"}>{systemHeading}</StageHeading><p>{copy?.system ?? project.solution}</p></div>
        {project.slug === "lifelink-blood-network" ? (
          <LifeLinkFlowExhibit
            githubUrl={project.github ?? "https://github.com/karkalashivareddy/Advanced-Object-Oriented-Programming-Project"}
            projectStatus="Academic local demonstration · allocation advisory"
          />
        ) : project.slug === "loginsight-analyzer" ? (
          <LogInsightEvidenceExhibit />
        ) : project.slug === "cloudresilience-commerce" ? (
          <CloudResilienceArchitecture />
        ) : project.slug === "llm-quality-monitoring-silent-regression" ? (
          <LLMQualityEvidenceExhibit sourceHref={project.github ?? undefined} />
        ) : project.slug === "command-argument-passing-system" ? (
          <CAPSEvidenceExhibit sourceHref={project.github ?? undefined} />
        ) : project.slug === "pharmastock-medicine-stock-management" ? (
          <PharmaStockEvidenceExhibit sourceHref={project.github ?? undefined} />
        ) : project.slug === "forgesense-industrial-intelligence" ? (
          <ForgeSenseEvidenceExhibit sourceHref={project.github ?? undefined} />
        ) : flow ? <FlowDiagram stages={flow} /> : null}
      </div>
      <StackStrip study={study} project={project} />
    </CaseStudyStage>
  );

  return (
    <article className={`case-study-page case-study-${project.slug} ${styles.dossier}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className={`case-study-shell ${styles.shell}`}>
        <header className={`case-study-hero ${styles.hero}`}>
          <div className={`case-study-hero-copy ${styles.heroCopy}`}>
            <Link href="/projects" className="case-study-back"><ArrowLeft size={15} aria-hidden /> All projects</Link>
            <p className="case-study-eyebrow">PROJECT {stageNumber(projectIndex)} / {CLASS_META[project.class]?.label ?? "BUILD"} / {project.type}</p>
            <h1 className={project.slug === "dsa2-java-projects" ? styles.dsaTitle : undefined}>{displayTitle}</h1>
            <p className="case-study-tagline">{project.tagline}</p>
            <div className="case-study-actions">
              {project.github ? <Button href={project.github} external variant="ghost"><GithubIcon className="w-4 h-4" aria-hidden /> Repository</Button> : null}
              {project.demo ? <Button href={project.demo} external><ExternalLink className="w-4 h-4" aria-hidden /> Live demo</Button> : null}
            </div>
          </div>
          <div className={`case-study-hero-visual ${styles.heroVisual}`}>{isFlagship ? <ProjectExhibit3D slug={project.slug} title={project.title.split(" — ")[0].split(" – ")[0]} poster={<ProjectArtwork project={project} mobileCrop />} artBackdrop={hasProjectArtworkImage(project.slug)} /> : <ProjectArtwork project={project} mobileCrop />}</div>
        </header>

        <nav className={styles.sectionNav} aria-label="Case study sections">
          <a href="#case-overview">Overview</a><a href="#case-system">System</a><a href="#case-decisions">Decisions</a><a href="#case-evidence">Evidence</a><a href="#case-limitations">Limitations</a>
        </nav>

        {systemFirst ? systemStage : null}

        <CaseStudyStage id="case-overview" label="The reason this system exists" className="case-study-stage-problem">
          <div className={`case-study-wide-copy ${styles.wideCopy}`}><StageHeading number="01">PROBLEM</StageHeading><p>{copy?.problem ?? project.problem}</p><div className={`case-study-meta ${styles.projectMeta}`}><span>{STATUS_LABEL[project.status] ?? project.status}</span><span>{project.tags.join(" · ")}</span></div>{project.statusNote ? <p className={`case-study-truth ${styles.projectTruth}`}><i aria-hidden />{project.statusNote}</p> : null}</div>
        </CaseStudyStage>

        {!systemFirst ? systemStage : null}

        {study ? <>
          <CaseStudyStage label={isFlagship ? "The documented system in motion" : "The execution path"} className="case-study-stage-detail">
            <div className={`case-study-detail-grid ${styles.detailGrid}`}>
              <div><StageHeading number="03">{detailHeading}</StageHeading><p>{study.overview[0]}</p>{project.contribution ? <p className={`case-study-contribution ${styles.contribution}`}><strong>CONTRIBUTION / SCOPE</strong>{project.contribution}</p> : null}</div>
              <div className="case-study-detail-aside"><span>WHAT IS VISIBLE</span><ListBlock items={study.features.slice(0, isFlagship ? 6 : 5)} /></div>
            </div>
          </CaseStudyStage>

          <CaseStudyStage id="case-decisions" label={isFlagship ? "Signals from the domain" : "Decisions that keep the process correct"} className="case-study-stage-decisions">
            <div className={`case-study-detail-grid ${styles.detailGrid}`}>
              <div><StageHeading number="04">{decisionHeading}</StageHeading><p>{study.overview[1] ?? project.solution}</p>{project.slug === "pharmastock-medicine-stock-management" ? <p className="case-study-note">No numerical results are invented here. The supported analytics are derived from stock, expiry and sales data in the project model.</p> : null}</div>
              <div className="case-study-detail-aside"><span>IMPLEMENTATION NOTES</span><ListBlock items={study.engineeringDecisions} /></div>
            </div>
          </CaseStudyStage>

          <CaseStudyStage label="The part worth carrying forward" className="case-study-stage-learned">
          <div className={`case-study-learned ${styles.learned}`}><StageHeading number="05">WHAT I LEARNED</StageHeading><ListBlock items={study.lessons} /><p className="case-study-settle">{copy?.ending ?? project.summary}</p></div>
          </CaseStudyStage>
        </> : <CaseStudyStage label="Scope, honestly framed" className="case-study-stage-detail">
          <div className={`case-study-detail-grid ${styles.detailGrid}`}><div><StageHeading number="03">BUILD NOTES</StageHeading><p>{project.summary}</p>{project.contribution ? <p className={`case-study-contribution ${styles.contribution}`}><strong>CONTRIBUTION / SCOPE</strong>{project.contribution}</p> : null}<p className="case-study-note">This is a generated system visualization, not a product screenshot.</p></div><div className="case-study-detail-aside"><span>TECHNOLOGIES</span><ListBlock items={project.stack} /></div></div>
        </CaseStudyStage>}

        <CaseStudyStage id="case-evidence" label="What can be inspected" className="case-study-stage-evidence">
          <div className={`case-study-detail-grid ${styles.detailGrid}`}>
            <div><StageHeading number={study ? "06" : "04"}>EVIDENCE</StageHeading><p>{project.github ? "The repository is the primary source for implementation scope and structure." : "The published project record and its linked materials define the scope shown here."}</p><p className="case-study-note">{project.statusNote ?? `Project status: ${STATUS_LABEL[project.status] ?? project.status}.`}</p></div>
            <div className="case-study-detail-aside"><span>INSPECT THE PROJECT</span><ListBlock items={[project.github ? "Source repository linked above" : "Project record shown in this portfolio", "Artwork is an explanatory system study, not a product screenshot"]} /></div>
          </div>
        </CaseStudyStage>

        <CaseStudyStage id="case-limitations" label="Limits of the current evidence" className="case-study-stage-limitations">
          <div className={`case-study-detail-grid ${styles.detailGrid}`}>
            <div><StageHeading number={study ? "07" : "05"}>LIMITATIONS</StageHeading><p>{project.statusNote ?? (study?.tradeoffs?.[0] ?? "The available project materials set the boundary for claims made on this page.")}</p></div>
            <div className="case-study-detail-aside"><span>KNOWN TRADEOFFS</span><ListBlock items={study?.tradeoffs?.slice(0, 4) ?? ["No independent performance claim is made on this page.", "Review the repository for current implementation details."]} /></div>
          </div>
        </CaseStudyStage>

        {relatedProjects.length > 0 ? <section className="case-study-next"><p className="case-study-eyebrow">NEXT SYSTEM</p>{relatedProjects.slice(0, 1).map((related) => <Link key={related.slug} href={`/projects/${related.slug}`}><span>{titleBySlug.get(related.slug) ?? related.title}</span><ArrowUpRight size={22} aria-hidden /></Link>)}</section> : <section className="case-study-next"><p className="case-study-eyebrow">RETURN TO THE INDEX</p><Link href="/projects"><span>Explore the other builds</span><ArrowUpRight size={22} aria-hidden /></Link></section>}
      </div>
    </article>
  );
}
