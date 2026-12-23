import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, House } from "lucide-react";
import Scene from "../components/living/Scene";
import styles from "./error-pages.module.css";

const depth = { "--depth": "5px" } as CSSProperties;

export default function NotFound() {
  return (
    <Scene className={styles.page} label="A broken bridge in the mountain mist">
      <section className={styles.layout} aria-labelledby="not-found-title">
        <div className={styles.copy}>
          <p className={styles.eyebrow}>A trail ends here</p>
          <h1 id="not-found-title">This path ends here.</h1>
          <p className={styles.message}>That address doesn&apos;t lead to a page in this portfolio. Choose another trail to continue.</p>
          <nav className={styles.actions} aria-label="Helpful destinations">
            <Link href="/" className={`${styles.button} ${styles.homeButton}`}><House aria-hidden="true" size={17} />Home</Link>
            <Link href="/projects" className={`${styles.button} ${styles.projectsButton}`}>Projects<ArrowRight aria-hidden="true" size={17} /></Link>
          </nav>
        </div>
        <div className={styles.art} aria-hidden="true">
          <picture className={styles.picture}>
            <source media="(max-width: 700px)" srcSet="/assets/scenes/broken-bridge/broken-bridge-mobile.webp" />
            <Image className="layer" src="/assets/scenes/broken-bridge/broken-bridge-desktop.webp" alt="" fill sizes="(max-width: 700px) 100vw, 50vw" style={depth} />
          </picture>
          <div className={`${styles.mist} layer amb drift`} />
        </div>
      </section>
    </Scene>
  );
}
