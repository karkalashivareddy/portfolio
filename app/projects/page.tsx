import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { additionalProjects, projects } from "../../data/projects";
import styles from "./projects.module.css";
import ProjectExhibit3D from "../../components/projects/ProjectExhibit3D";

const projectArtwork: Record<string, string> = {
  "lifelink-blood-network": "/assets/projects/editorial/lifelink-exhibit.webp",
  "loginsight-analyzer": "/assets/projects/editorial/loginsight-exhibit.webp",
  "cloudresilience-commerce": "/assets/projects/editorial/cloudresilience-exhibit.webp",
};

function ProjectPoster({ slug, title, fallback }: { slug: string; title: string; fallback: ReactNode }) {
  const src = projectArtwork[slug];
  if (!src) return fallback;
  return <div className={styles.projectPoster} data-artwork-kind="illustration">
    <Image src={src} alt="" fill sizes="(max-width: 700px) 96vw, 52vw" className={styles.projectPosterImage} />
    <span className={styles.projectPosterLabel}>{title} / ARTWORK</span>
  </div>;
}

export const metadata: Metadata = {
  title: "Projects",
  description: "A curated exhibition of Shiva Reddy's software engineering projects.",
  alternates: { canonical: "/projects" },
};

function Exhibit({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const artworkId = project.slug.replace(/[^a-z0-9-]/g, "-");
  const study = (() => {
    switch (project.slug) {
      case "lifelink-blood-network":
        return <g className={styles.diagram}>
          <path d="M360 94v83M360 177 214 245M360 177l146 68M214 245 145 337M214 245l61 92M506 245l-61 92M506 245l69 92M145 337H94M145 337h92M275 337h85M445 337h84M575 337h50"/><path className={styles.signal} d="M360 94v83l-146 68 61 92h85"/>
          <circle cx="360" cy="94" r="16"/><circle cx="214" cy="245" r="13"/><circle cx="506" cy="245" r="13"/><circle cx="145" cy="337" r="11"/><circle cx="275" cy="337" r="11"/><circle cx="445" cy="337" r="11"/><circle cx="575" cy="337" r="11"/>
          <text x="360" y="56" textAnchor="middle">DONOR / SCREENING</text><text x="130" y="390">BANK</text><text x="260" y="390">INVENTORY</text><text x="430" y="390">REQUEST</text><text x="560" y="390">DELIVERY</text><text x="360" y="444" textAnchor="middle">ROLE-SCOPED · ADVISORY ALLOCATION</text>
        </g>;
      case "cloudresilience-commerce":
        return <g className={styles.diagram}>
          <path d="M126 145h154v72H126zM440 145h154v72H440zM286 325h148v72H286zM203 217v52h157v56M517 217v52H360M280 181h160M360 269v56"/><path className={styles.signal} d="M203 217v52h157v56M280 181h160"/>
          <rect x="220" y="194" width="83" height="36" rx="18"/><rect x="463" y="250" width="120" height="46" rx="23"/><circle cx="280" cy="181" r="7"/><circle cx="440" cy="181" r="7"/><circle cx="360" cy="269" r="9"/>
          <text x="203" y="185" textAnchor="middle">STOREFRONT</text><text x="517" y="185" textAnchor="middle">SPRING API</text><text x="261" y="217" textAnchor="middle">OUTBOX</text><text x="523" y="278" textAnchor="middle">RABBITMQ</text><text x="360" y="365" textAnchor="middle">POSTGRES / COMMIT</text><text x="360" y="448" textAnchor="middle">LOCAL COMPOSE · PAYMENT SIMULATED</text>
        </g>;
      case "llm-quality-monitoring-silent-regression":
        return <g className={styles.diagram}>
          <path d="M115 346h490M145 330V164M270 330V164M395 330V164M520 330V164"/><path d="M127 280c28-4 31-88 61-88s32 104 62 104 31-75 62-75 34 92 64 92 31-126 62-126 32 84 64 84 32-53 64-53"/><path className={styles.signal} d="M127 280c28-4 31-88 61-88s32 104 62 104 31-75 62-75 34 92 64 92 31-126 62-126 32 84 64 84 32-53 64-53"/>
          <path d="M145 362v27M270 362v27M395 362v27M520 362v27"/><text x="145" y="420" textAnchor="middle">BASELINE</text><text x="270" y="420" textAnchor="middle">CANDIDATE</text><text x="395" y="420" textAnchor="middle">PAIRED TEST</text><text x="520" y="420" textAnchor="middle">QUALITY GATE</text><rect x="268" y="103" width="184" height="42" rx="21"/><text x="360" y="129" textAnchor="middle">DISTRIBUTION / Δ</text>
        </g>;
      case "command-argument-passing-system":
        return <g className={styles.diagram}>
          <path d="M350 100v66M350 166 190 245M350 166l160 79M190 245v75M510 245v75M190 320l-72 70M190 320l72 70M510 320l-72 70M510 320l72 70"/>
          <rect x="286" y="62" width="128" height="46" rx="23"/><rect x="132" y="226" width="116" height="40" rx="20"/><rect x="452" y="226" width="116" height="40" rx="20"/>
          <rect x="74" y="385" width="92" height="42" rx="21"/><rect x="216" y="385" width="92" height="42" rx="21"/><rect x="404" y="385" width="92" height="42" rx="21"/><rect x="546" y="385" width="92" height="42" rx="21"/>
          <text x="350" y="91" textAnchor="middle">GATEWAY</text><text x="190" y="251" textAnchor="middle">FORK</text><text x="510" y="251" textAnchor="middle">EXEC</text><text x="120" y="411" textAnchor="middle">WAIT</text><text x="262" y="411" textAnchor="middle">EXIT</text><text x="450" y="411" textAnchor="middle">/PROC</text><text x="592" y="411" textAnchor="middle">EVENT</text>
        </g>;
      case "forgesense-industrial-intelligence":
        return <g className={styles.diagram}>
          <path d="M90 350V225h112v125M223 350V160h112v190M356 350V210h112v140M489 350V125h112v225M75 350h550"/>
          <path className={styles.signal} d="M90 190h65v-48h64v78h67v-61h69v37h68v-76h70v85h85"/>
          <circle cx="155" cy="190" r="7"/><circle cx="286" cy="220" r="7"/><circle cx="425" cy="196" r="7"/><circle cx="563" cy="195" r="7"/>
          <text x="146" y="378" textAnchor="middle">SIMULATOR</text><text x="279" y="378" textAnchor="middle">KAFKA</text><text x="412" y="378" textAnchor="middle">SERVICES</text><text x="545" y="378" textAnchor="middle">INFERENCE</text>
        </g>;
      case "loginsight-analyzer":
        return <g className={styles.diagram}>
          <path d="M360 90v65M360 155 230 220M360 155l130 65M230 220 150 300M230 220l82 80M490 220l-82 80M490 220l80 80M150 300l-50 75M150 300l50 75M312 300l-50 75M312 300l50 75M408 300l-50 75M408 300l50 75M570 300l-50 75M570 300l50 75"/>
          <path className={styles.signal} d="M360 90v65l-130 65 82 80-50 75"/>
          <circle cx="360" cy="90" r="12"/><circle cx="230" cy="220" r="10"/><circle cx="490" cy="220" r="10"/><circle cx="150" cy="300" r="8"/><circle cx="312" cy="300" r="8"/><circle cx="408" cy="300" r="8"/><circle cx="570" cy="300" r="8"/><circle cx="100" cy="375" r="7"/><circle cx="262" cy="375" r="7"/><circle cx="362" cy="375" r="7"/><circle cx="458" cy="375" r="7"/><circle cx="520" cy="375" r="7"/><circle cx="620" cy="375" r="7"/>
          <text x="360" y="55" textAnchor="middle">TRACE INPUT</text><text x="110" y="430">BRANCH / SEARCH / REPLAY</text>
        </g>;
      case "pharmastock-medicine-stock-management":
        return <g className={styles.diagram}>
          <path d="M105 365h510M145 335V190h82v145M270 335V150h82v185M395 335V105h82v230M520 335V225h52v110"/>
          <path className={styles.signal} d="M115 352h53v-52h53v-45h73v-54h82v-48h82v85h68"/>
          {[{x:145,y:190,t:"BATCH 01"},{x:270,y:150,t:"BATCH 02"},{x:395,y:105,t:"BATCH 03"},{x:520,y:225,t:"BATCH 04"}].map((b)=><g key={b.t}><rect x={b.x} y={b.y} width={b.x===520?52:82} height={b.x===520?110:145} rx="4"/><text x={b.x+41} y={b.y+76} textAnchor="middle">{b.t}</text></g>)}
          <text x="112" y="410">FEFO / EARLIEST EXPIRY ALLOCATED FIRST</text>
        </g>;
      case "hospital-bed-management-system":
        return <g className={styles.diagram}>
          {[0,1,2,3,4].map((n)=><g key={n} transform={`translate(${92+n*112} 168)`}><rect width="88" height="160" rx="3"/><path d="M13 38h62v70H13zM13 126h62M20 108v18M68 108v18"/><circle cx="44" cy="73" r="9"/><text x="44" y="148" textAnchor="middle">BED 0{n+1}</text></g>)}
          <path className={styles.signal} d="M86 360h100v38h110v-38h114v38h110v-38h110"/><text x="360" y="435" textAnchor="middle">AVAILABILITY → REST API → MYSQL</text>
        </g>;
      case "dsa2-java-projects":
        return <g className={styles.diagram}>
          <path d="M180 165 360 95 540 165M180 165 260 280 460 280 540 165M260 280 180 385M260 280 360 385M460 280 540 385M460 280 360 385"/>
          <path className={styles.signal} d="M180 165 360 95 540 165 460 280 260 280 180 165"/>
          {[{x:180,y:165,t:"AVL"},{x:360,y:95,t:"ROOT"},{x:540,y:165,t:"MST"},{x:260,y:280,t:"RANGE"},{x:460,y:280,t:"EDGE"},{x:180,y:385,t:"NODE"},{x:360,y:385,t:"WEIGHT"},{x:540,y:385,t:"TREE"}].map((n)=><g key={n.t}><circle cx={n.x} cy={n.y} r="25"/><text x={n.x} y={n.y+4} textAnchor="middle">{n.t}</text></g>)}
        </g>;
      case "fwd-coursework":
        return <g className={styles.diagram}>
          <path d="M156 133h408v58H156zM156 221h408v58H156zM156 309h408v58H156z"/><path className={styles.signal} d="M180 162h84M290 162h135M180 250h125M330 250h170M180 338h170M395 338h145"/><text x="182" y="153">HTML / DOCUMENT</text><text x="182" y="241">CSS / PRESENTATION</text><text x="182" y="329">JS + JAVA / EXERCISES</text><circle cx="536" cy="162" r="9"/><circle cx="514" cy="250" r="9"/><circle cx="558" cy="338" r="9"/>
        </g>;
      default:
        if (project.class === "flagship") throw new Error(`Missing project-specific exhibition study for flagship: ${project.slug}`);
        return <g className={styles.diagram}>
          <path d="M156 133h408v58H156zM156 221h408v58H156zM156 309h408v58H156z"/><path className={styles.signal} d="M180 162h84M290 162h135M180 250h125M330 250h170M180 338h170M395 338h145"/>
          <text x="182" y="153">HTML / DOCUMENT</text><text x="182" y="241">CSS / PRESENTATION</text><text x="182" y="329">JS + JAVA / EXERCISES</text>
          <circle cx="536" cy="162" r="9"/><circle cx="514" cy="250" r="9"/><circle cx="558" cy="338" r="9"/>
        </g>;
    }
  })();
  return (
    <svg className={styles.exhibit} viewBox="0 0 720 500" role="img" aria-label={`Illustrative system study for ${project.title}: ${project.tagline}. Not an application screenshot.`}>
      <defs>
        <radialGradient id={`glow-${artworkId}`}><stop stopColor={project.accent ?? "#ba7950"} stopOpacity=".32"/><stop offset="1" stopColor={project.accent ?? "#ba7950"} stopOpacity="0"/></radialGradient>
      </defs>
      <ellipse cx="370" cy="256" rx="280" ry="208" fill={`url(#glow-${artworkId})`} />
      {study}
      <text x="44" y="55" className={styles.svgLabel}>SYSTEM STUDY / {String(index+1).padStart(2,"0")}</text>
      <text x="676" y="55" textAnchor="end" className={styles.svgLabel}>ILLUSTRATIVE · NOT A SCREENSHOT</text>
      <text x="676" y="455" textAnchor="end" className={styles.svgLabel}>{project.stack[0]?.toUpperCase()}</text>
      <path className={styles.axis} d="M46 430H674M46 420v20M674 420v20"/>
    </svg>
  );
}

function ProjectExhibit({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const external = project.github;
  const artwork = <Exhibit project={project} index={index}/>;
  return (
    <article id={project.slug} className={`${styles.work} ${index % 2 ? styles.reverse : ""}`} style={{ "--accent": project.accent ?? "#ba7950" } as React.CSSProperties}>
      <div className={styles.artLink}>
        {project.class === "flagship"
          ? <ProjectExhibit3D slug={project.slug} title={project.title.split(" — ")[0].split(" – ")[0]} poster={<ProjectPoster slug={project.slug} title={project.title.split(" — ")[0].split(" – ")[0]} fallback={artwork}/>} context="archive"/>
          : artwork}
        <span className={styles.artCaption}>FIG. {String(index + 1).padStart(2,"0")} <i>Illustrative study · {project.exhibitNote ?? project.type}</i></span>
      </div>
      <div className={styles.copy}>
        <p className={styles.kicker}>{String(index + 1).padStart(2,"0")} / {project.class} · {project.status}</p>
        <h2><Link href={`/projects/${project.slug}`}>{project.title}</Link></h2>
        <p className={styles.tagline}>{project.tagline}</p>
        <p className={styles.summary}>{project.summary}</p>
        {project.statusNote && <p className={styles.limit}>{project.statusNote}</p>}
        {project.contribution && <p className={styles.contribution}><strong>Contribution / scope</strong>{project.contribution}</p>}
        <ul className={styles.stack} aria-label="Technology stack">{project.stack.slice(0,5).map((item)=><li key={item}>{item}</li>)}</ul>
        <div className={styles.links}><Link href={`/projects/${project.slug}`}>Read case study <ArrowUpRight size={16} aria-hidden="true"/></Link>{external && <a href={external} target="_blank" rel="noreferrer">Source repository <ArrowUpRight size={16} aria-hidden="true"/></a>}</div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const opening = projects[0];
  return <div className={styles.page}>
    <div className={styles.shell}>
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>THE ENGINEERING EXHIBITION <span>· {String(projects.length).padStart(2,"0")} BUILDS</span></p>
          <p className={styles.eyebrow}>01 / FLAGSHIP · {opening.status}</p>
          <h1>{opening.title}</h1>
          <p className={styles.heroTagline}>{opening.tagline}</p>
          <p className={styles.heroSummary}>{opening.summary}</p>
          {opening.statusNote && <p className={styles.heroLimit}>{opening.statusNote}</p>}
          <div className={styles.heroLinks}><Link href={`/projects/${opening.slug}`}>Open case study <ArrowUpRight size={16}/></Link><a href={opening.github} target="_blank" rel="noreferrer">Source repository <ArrowUpRight size={16}/></a></div>
        </div>
        <div className={styles.heroArtwork}>
          <ProjectExhibit3D slug={opening.slug} title={opening.title} poster={<ProjectPoster slug={opening.slug} title={opening.title} fallback={<Exhibit project={opening} index={0}/>} />} context="archive"/>
          <span className={styles.heroCaption}>FIG. 01 / ILLUSTRATIVE SYSTEM STUDY · NOT AN APPLICATION SCREENSHOT</span>
        </div>
        <div className={styles.heroRule}><span>ACADEMIC LOCAL DEMONSTRATION</span><a href="#exhibition">Continue through the exhibition <ArrowDownRight size={16}/></a></div>
      </header>
      <nav className={styles.index} aria-label="Project index">
        <span className={styles.indexLabel}>INDEX</span>
        {projects.map((project, index) => (
          <a key={project.slug} href={`#${project.slug}`}><span>{String(index + 1).padStart(2, "0")}</span>{project.title.split(" — ")[0].split(" – ")[0]}</a>
        ))}
        <a className={styles.quickLink} href="/quick-review">QUICK REVIEW <ArrowUpRight size={14} aria-hidden="true"/></a>
      </nav>
      <section id="exhibition" className={styles.exhibition} aria-label="Project exhibition">
        {projects.slice(1).map((project,index)=><ProjectExhibit key={project.slug} project={project} index={index+1}/>)}
      </section>
      <section className={styles.archive} aria-labelledby="archive-title">
        <div><p className={styles.kicker}>FIELD NOTES / 08</p><h2 id="archive-title">Other work<br/><em>in the making.</em></h2></div>
        <div className={styles.archiveList}>{additionalProjects.map((item,index)=><article key={item.name}>
          <span className={styles.archiveIndex}>0{index+1}</span><div><h3>{item.name}</h3><p>{item.scope} · {item.language}</p><small>{item.note}</small></div>
          {item.url && <a href={item.url} target="_blank" rel="noreferrer" aria-label={`Open ${item.name} source repository`}>SOURCE <ArrowUpRight size={15} aria-hidden="true"/></a>}
        </article>)}</div>
      </section>
      <footer className={styles.end}><span>THE INVISIBLE ENGINEER / PROJECT INDEX</span><Link href="/quick-review">Quick review <ArrowUpRight size={15} aria-hidden="true"/></Link></footer>
    </div>
  </div>;
}
