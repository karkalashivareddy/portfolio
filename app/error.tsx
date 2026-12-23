"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { House, RotateCcw } from "lucide-react";
import Scene from "../components/living/Scene";
import styles from "./error-pages.module.css";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);

  return (
    <Scene className={styles.page} label="A broken bridge in the mountain mist">
      <section className={styles.layout} aria-labelledby="error-title">
        <div className={styles.copy}>
          <p className={styles.eyebrow}>A pause in the trail</p>
          <h1 id="error-title">This page couldn&apos;t load.</h1>
          <p className={styles.message}>Something went wrong while opening this page. You can retry, or return to the portfolio.</p>
          <div className={styles.actions}>
            <button type="button" className={`${styles.button} ${styles.homeButton}`} onClick={reset}><RotateCcw aria-hidden="true" size={17} />Try again</button>
            <Link href="/" className={`${styles.button} ${styles.projectsButton}`}><House aria-hidden="true" size={17} />Home</Link>
          </div>
        </div>
        <div className={styles.art} aria-hidden="true">
          <picture className={styles.picture}>
            <source media="(max-width: 700px)" srcSet="/assets/scenes/broken-bridge/broken-bridge-mobile.webp" />
            <Image className="layer" src="/assets/scenes/broken-bridge/broken-bridge-desktop.webp" alt="" fill sizes="(max-width: 700px) 100vw, 50vw" />
          </picture>
          <div className={`${styles.mist} layer amb drift`} />
        </div>
      </section>
    </Scene>
  );
}
