"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { CodingSnapshot } from "../../lib/types";
import { codingPlatformsUrl, CODECHEF_HISTORY_LAST, codechefRatingHistory } from "../../data/coding";
import styles from "./CodingRoute.module.css";
import CodingTerrain from "./CodingTerrain";
import LivingTreeRig from "../hybrid/living/tree/LivingTreeRig";

export default function CodingRouteLive({ snapshot }: { snapshot: CodingSnapshot }) {
  const plotRef = useRef<HTMLDivElement>(null);
  const fetchedAt = snapshot.meta.fetchedAt;
  const dated = snapshot.meta.origin === "snapshot" || !fetchedAt;
  const recordDate = snapshot.aggregate.asOf;
  const retrievedDay = fetchedAt ? new Date(fetchedAt).toISOString().slice(0, 10) : "unavailable";
  const fetchedDate = fetchedAt
    ? new Date(fetchedAt).toLocaleDateString("en", { dateStyle: "medium", timeZone: "UTC" })
    : "unavailable";
  const freshnessLabel = dated
    ? `Stored Codolio fallback · dated ${recordDate} · stale`
    : snapshot.meta.status === "stale" || snapshot.meta.status === "very-stale" || snapshot.meta.status === "unavailable"
      ? `Cached Codolio response · last retrieved ${fetchedDate} UTC · stale; platform dates unknown`
      : `Retrieved from Codolio · ${fetchedDate} UTC · platform dates unknown`;
  const chartCoordinates = codechefRatingHistory.map((item, index) => ({
    x: (index / (codechefRatingHistory.length - 1)) * 100,
    y: 100 - ((item.rating - 600) / 900) * 78 - 8,
    ...item,
  }));
  const points = chartCoordinates.map(({ x, y }) => `${x},${y}`).join(" ");

  useEffect(() => {
    const plot = plotRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observers: IntersectionObserver[] = [];
    const stopObservers = () => {
      observers.forEach((observer) => observer.disconnect());
      observers.length = 0;
    };
    const observeOnce = (element: HTMLElement | null, attr: string) => {
      if (!element || reduced.matches || !("IntersectionObserver" in window)) return;
      element.dataset[attr] = "false";
      const observer = new IntersectionObserver(([entry]) => {
        element.dataset[attr] = String(Boolean(entry?.isIntersecting));
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
      observer.observe(element);
      observers.push(observer);
    };
    observeOnce(plot, "motionActive");
    if (plot) plot.dataset.motionReady = String(!reduced.matches && "IntersectionObserver" in window);
    const onMotionPreference = () => {
      if (reduced.matches) {
        stopObservers();
        if (plot) {
          delete plot.dataset.motionReady;
          delete plot.dataset.motionActive;
        }
      } else {
        stopObservers();
        observeOnce(plot, "motionActive");
        if (plot) plot.dataset.motionReady = String("IntersectionObserver" in window);
      }
    };
    reduced.addEventListener("change", onMotionPreference);
    return () => {
      stopObservers();
      reduced.removeEventListener("change", onMotionPreference);
      if (plot) {
        delete plot.dataset.motionReady;
        delete plot.dataset.motionActive;
      }
    };
  }, []);

  return <div className={styles.exhibit}>
    <header className={styles.hero}>
      <div className={styles.heroTop}><span>CODING RECORD / PRACTICE</span><span>CODOLIO RESPONSE · RETRIEVED {fetchedAt ? `${fetchedDate} UTC` : "DATE UNAVAILABLE"}</span></div>
      <div className={styles.heroBody}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>COMPETITIVE PROGRAMMING</p>
          <h1>Practice<br/><i>leaves a trace.</i></h1>
          <p className={styles.intro}>A public record of problem solving and contest practice.</p>
          <div className={styles.freshness}>
            <span className={styles.freshnessStatus} data-record-origin={snapshot.meta.origin ?? "api"} data-record-status={snapshot.meta.status} data-source-as-of={recordDate} data-retrieved-day={retrievedDay} data-fetched-at={fetchedAt ?? ""}>{freshnessLabel}</span>
            <a href={codingPlatformsUrl} target="_blank" rel="noopener noreferrer">All coding profiles <ArrowUpRight size={14}/></a>
          </div>
        </div>
        <LivingTreeRig className={styles.foliageGrowth} label="Cobalt mountain tree with source-attached foliage formation and reversible canopy growth" fit="contain" objectPosition={[0.5, 0.5]} mobileFit="cover" mobileObjectPosition={[0.5, 0.08]} canvasBackground="#f8f9fc" />
      </div>
      <div className={styles.totalField}>
        <span className={styles.totalLabel}>SNAPSHOT SCOPE</span>
        <div className={styles.totalReadout}><strong>{String(snapshot.platforms.length).padStart(2, "0")}</strong><span>platform<br/>profiles</span></div>
        <p>Counts can overlap. Ratings use platform-specific scales.</p>
      </div>
      <a className={styles.scrollCue} href="#coding-platform-records">READ THE RECORD <ArrowDownRight size={15}/></a>
    </header>

    <CodingTerrain platforms={snapshot.platforms} asOf={recordDate} />

    <section className={styles.trajectory} aria-labelledby="trajectory-title">
      <div className={styles.sectionHead}>
        <p className={styles.eyebrow}>CODECHEF / RECORDED SERIES</p>
        <h2 id="trajectory-title">Time, made<br/><i>computable.</i></h2>
        <p>The CodeChef contest series ends August 2026. Codolio returned the platform records above on {snapshot.aggregate.asOf}; platform-specific update dates are unavailable.</p>
      </div>
      <figure ref={plotRef} className={styles.plot} data-motion-ready="false" data-motion-active="true">
        <div className={styles.plotGrid} aria-hidden="true">
          {[1500, 1200, 900, 600].map((rating, index) => <i key={rating} style={{ top: `${14 + index * 26}%` }}><span>{rating.toLocaleString("en-US")}</span></i>)}
        </div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label={`CodeChef contest rating in points across ${codechefRatingHistory.length} recorded milestones, from ${codechefRatingHistory[0].rating} in ${codechefRatingHistory[0].date} to ${CODECHEF_HISTORY_LAST.rating} in ${CODECHEF_HISTORY_LAST.date}`}>
          <polyline pathLength="1" points={points}/>
        </svg>
        <div className={styles.pointMarkers} aria-hidden="true">{chartCoordinates.map((point) => <i key={point.contest} style={{ left: `${point.x}%`, top: `${point.y}%` }} />)}</div>
        <div className={styles.plotEnds}><span>{codechefRatingHistory[0].rating}<small>{codechefRatingHistory[0].date}</small></span><span>{CODECHEF_HISTORY_LAST.rating}<small>{CODECHEF_HISTORY_LAST.date}</small></span></div>
        <figcaption>CodeChef contest rating · points; source milestones are listed below.</figcaption>
      </figure>
      <ol className={styles.milestones} tabIndex={0} aria-label="Horizontally scrollable recorded CodeChef contest milestones">{codechefRatingHistory.map((point) => <li key={point.contest}><b>{point.rating}</b><span>{point.contest}</span></li>)}</ol>
    </section>

    <footer className={styles.footer}><p>THE PRACTICE IS THE METHOD.</p><Link href="/projects">See the systems built from it <ArrowUpRight size={16}/></Link></footer>
  </div>;
}
