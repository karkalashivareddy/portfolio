import Image from "next/image";
import type { Project } from "../../lib/types";
import CaseStudyVisual from "./CaseStudyVisual";
import styles from "./ProjectArtwork.module.css";

const projectArtwork: Record<string, { src: string; mobileSrc?: string; description: string }> = {
  "lifelink-blood-network": {
    src: "/assets/portfolio/hybrid-09-10/projects/lifelink-blood-network-desktop.webp",
    mobileSrc: "/assets/portfolio/hybrid-09-10/projects/lifelink-blood-network-mobile.webp",
    description: "Original conceptual illustration of a crimson route coordinating a local academic blood donation workflow; not a product screenshot or clinical guidance.",
  },
  "loginsight-analyzer": {
    src: "/assets/portfolio/hybrid-09-10/projects/loginsight-analyzer-desktop.webp",
    mobileSrc: "/assets/portfolio/hybrid-09-10/projects/loginsight-analyzer-mobile.webp",
    description: "Original conceptual artwork of layered event-trace sheets examined through a luminous magnifier; not a product screenshot.",
  },
  "cloudresilience-commerce": {
    src: "/assets/portfolio/hybrid-09-10/projects/cloudresilience-commerce-desktop.webp",
    mobileSrc: "/assets/portfolio/hybrid-09-10/projects/cloudresilience-commerce-mobile.webp",
    description: "Original conceptual artwork of cloud service islands connected by a cobalt recovery path; not deployment evidence.",
  },
  "llm-quality-monitoring-silent-regression": {
    src: "/assets/portfolio/hybrid-09-10/projects/llm-quality-monitoring-silent-regression-desktop-v3.webp",
    mobileSrc: "/assets/portfolio/hybrid-09-10/projects/llm-quality-monitoring-silent-regression-mobile-v4.webp",
    description: "Original conceptual artwork of paired model-quality signals passing a comparison gate where a subtle divergence becomes visible; not model output or measurements.",
  },
  "pharmastock-medicine-stock-management": {
    src: "/assets/portfolio/hybrid-09-10/projects/pharmastock-medicine-stock-management-desktop.webp",
    mobileSrc: "/assets/portfolio/hybrid-09-10/projects/pharmastock-medicine-stock-management-mobile.webp",
    description: "Original conceptual artwork of medicine batches and blister packs suggesting expiry rotation; not a product screenshot or clinical guidance.",
  },
  "forgesense-industrial-intelligence": {
    src: "/assets/portfolio/hybrid-09-10/projects/forgesense-industrial-intelligence-desktop.webp",
    mobileSrc: "/assets/portfolio/hybrid-09-10/projects/forgesense-industrial-intelligence-mobile.webp",
    description: "Original conceptual artwork of a sensor mast and signal rings over an industrial ridge; not real plant equipment or deployment evidence.",
  },
  "command-argument-passing-system": {
    src: "/assets/portfolio/hybrid-09-10/projects/command-argument-passing-system-desktop-v3.webp",
    mobileSrc: "/assets/portfolio/hybrid-09-10/projects/command-argument-passing-system-mobile-v4.webp",
    description: "Original conceptual artwork of structured arguments entering a Linux process lifecycle and observed event signals emerging; not a product screenshot or security claim.",
  },
  "hospital-bed-management-system": {
    src: "/assets/projects/editorial/hospital-beds.webp",
    description: "Original conceptual illustration of a hospital bed-status environment; not a product screenshot or clinical system.",
  },
};

const projectMotionPaths: Record<string, { path: string; end: [number, number] }> = {
  "lifelink-blood-network": { path: "M5 78 C25 78 22 27 48 34 S73 72 96 19", end: [96, 19] },
  "loginsight-analyzer": { path: "M8 74 C22 44 39 29 53 48 S75 72 92 28", end: [92, 28] },
  "cloudresilience-commerce": { path: "M7 70 C24 70 25 32 45 32 S68 65 94 25", end: [94, 25] },
  "llm-quality-monitoring-silent-regression": { path: "M8 27 C28 27 38 70 52 50 S75 30 93 68", end: [93, 68] },
  "command-argument-passing-system": { path: "M7 50 H34 C48 50 48 23 67 23 V77 C79 77 80 50 94 50", end: [94, 50] },
  "pharmastock-medicine-stock-management": { path: "M17 22 H83 V78 H17 Z M17 50 H83", end: [83, 50] },
  "forgesense-industrial-intelligence": { path: "M5 54 H18 L25 38 L34 68 L43 26 L52 72 L61 40 L70 58 H95", end: [95, 58] },
};

export function hasProjectArtworkImage(slug: string) {
  return Object.prototype.hasOwnProperty.call(projectArtwork, slug);
}

export default function ProjectArtwork({ project, mobileCrop = false }: { project: Project; mobileCrop?: boolean }) {
  const artwork = projectArtwork[project.slug];
  if (!artwork) return <CaseStudyVisual project={project} />;

  return (
    <div className={styles.frame} role="img" aria-label={artwork.description} data-project-artwork={project.slug} data-mobile-crop={mobileCrop}>
      <picture className={styles.picture}>
        {mobileCrop && artwork.mobileSrc && <source media="(max-width: 700px)" srcSet={artwork.mobileSrc} />}
        <Image src={artwork.src} alt="" fill sizes="(max-width: 700px) 100vw, (max-width: 1200px) 52vw, 720px" className={styles.image} />
      </picture>
      {projectMotionPaths[project.slug] && <svg className={styles.motionOverlay} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path className={styles.motionPath} d={projectMotionPaths[project.slug].path} pathLength="1" />
        <circle className={styles.motionPulse} cx={projectMotionPaths[project.slug].end[0]} cy={projectMotionPaths[project.slug].end[1]} r="2.3" />
      </svg>}
    </div>
  );
}
