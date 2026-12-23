import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Scene from "../../components/living/Scene";
import SkillsWatershed from "../../components/systems/SkillsWatershed";
import styles from "./systems.module.css";

export const metadata: Metadata = {
  title: "Skills map",
  description: "A map connecting six engineering areas to projects and evidence.",
  alternates: { canonical: "/systems" },
};

export default function SystemsPage() {
  return (
    <div className={styles.page}>
      <header className={styles.head}>
        <div className={styles.headCopy}>
          <p className={styles.kicker}>Skills map</p>
          <h1 className={styles.title}>Work that<br /><em>connects.</em></h1>
          <p className={styles.dek}>Choose an area to see the projects and public records that give it context.</p>
        </div>
        <Scene className={styles.springArt}>
          <picture>
            <source media="(max-width: 700px)" srcSet="/assets/scenes/watershed/watershed-mobile.webp" />
            <Image src="/assets/scenes/watershed/watershed-desktop.webp" alt="A small mountain spring divides into clear streams across pale stone" fill sizes="(max-width: 700px) 100vw, 48vw" priority />
          </picture>
        </Scene>
      </header>
      <Scene className={styles.mapScene}>
      <section className={styles.mapWrap} aria-label="Engineering skill areas and their project evidence">
        <SkillsWatershed />
      </section>
      </Scene>
      <footer className={styles.foot}>
        <p>Learning directions remain separate from work already used in projects.</p>
        <div><Link href="/projects">Explore projects <span aria-hidden="true">↗</span></Link><Link href="/learning">See what I’m learning <span aria-hidden="true">↗</span></Link></div>
      </footer>
    </div>
  );
}
