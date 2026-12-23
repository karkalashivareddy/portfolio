"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowUpRight, ChevronRight } from "lucide-react";
import type { CodingSnapshot } from "../../lib/types";
import { codingPlatformsUrl, CODECHEF_HISTORY_LAST, codechefRatingHistory } from "../../data/coding";
import styles from "./CodingRoute.module.css";
import CodingTerrain from "./CodingTerrain";
import Scene from "../living/Scene";

export default function CodingRouteLive({ snapshot }: { snapshot: CodingSnapshot }) {
  const [activePoint, setActivePoint] = useState<number | null>(null);
  const fetchedAt = snapshot.meta.fetchedAt;
  const dated = snapshot.meta.origin === "snapshot" || !fetchedAt;
  const recordDate = snapshot.aggregate.asOf;
  const fetchedDate = fetchedAt
    ? new Date(fetchedAt).toLocaleDateString("en", { dateStyle: "medium", timeZone: "UTC" })
    : "unavailable";
  const freshnessLabel = dated
    ? `Stored Codolio fallback · dated ${recordDate}`
    : snapshot.meta.status === "stale" || snapshot.meta.status === "very-stale" || snapshot.meta.status === "unavailable"
      ? `Cached Codolio response · retrieved ${fetchedDate} UTC; platform dates unknown`
      : `Retrieved from Codolio · ${fetchedDate} UTC; platform dates unknown`;
  const ratingMonth = (date: string) => {
    const match = date.match(/^([A-Za-z]{3}) (\d{4})$/);
    if (!match) return 0;
    const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].indexOf(match[1]);
    return Date.UTC(Number(match[2]), Math.max(month, 0));
  };
  const historyStart = ratingMonth(codechefRatingHistory[0].date);
  const historySpan = ratingMonth(CODECHEF_HISTORY_LAST.date) - historyStart;
  const chartCoordinates = codechefRatingHistory.map((item) => ({
    x: historySpan > 0 ? ((ratingMonth(item.date) - historyStart) / historySpan) * 100 : 0,
    y: 100 - ((item.rating - 600) / 900) * 78 - 8,
    ...item,
  }));
  const points = chartCoordinates.map(({ x, y }) => `${x},${y}`).join(" ");
  const selected = activePoint === null ? null : chartCoordinates[activePoint];

  return <div className={styles.exhibit}>
    <header className={styles.hero}>
      <div className={styles.heroInner}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Coding practice</p>
          <h1>Practice<br /><i>over time.</i></h1>
          <p className={styles.intro}>Platform records and a dated CodeChef contest series, with each platform’s own scale kept separate.</p>
          <p className={styles.freshness} data-record-status={snapshot.meta.status} data-fetched-at={fetchedAt ?? undefined} data-retrieved-day={fetchedAt ? new Date(fetchedAt).toISOString().slice(0, 10) : undefined} data-source-as-of={recordDate}><span aria-hidden="true" />{freshnessLabel}</p>
          <a className={styles.profileLink} href={codingPlatformsUrl} target="_blank" rel="noreferrer">All coding profiles <ArrowUpRight size={16} /></a>
        </div>
        <Scene className={styles.stairScene}>
          <picture className={styles.stairPainting}>
            <source media="(max-width: 760px)" srcSet="/assets/scenes/coding/coding-mobile-ascent.webp" />
            <img className="layer" src="/assets/scenes/coding/coding-desktop-ascent.webp" alt="Concept painting of a stone stairway marked by cairns and cobalt flags, rising through a pale mountain ridge" width="1200" height="800" fetchPriority="high" style={{ "--depth": "5px" } as React.CSSProperties} />
          </picture>
          <span className={`${styles.climber} amb`} aria-hidden="true" />
        </Scene>
      </div>
      <a className={styles.scrollCue} href="#platform-records">Read the platform records <ArrowDown size={15} /></a>
    </header>

    <div className={styles.main}>
      <section className={styles.platformSection} id="platform-records" aria-labelledby="platform-title" aria-label="Practice, recorded.">
        <div className={styles.sectionHead}><p className={styles.eyebrow}>Dated source snapshot</p><h2 id="platform-title">Five platform records.</h2></div>
        <CodingTerrain platforms={snapshot.platforms} asOf={recordDate} />
      </section>

      <section className={styles.trajectory} aria-labelledby="trajectory-title">
        <div className={styles.chartIntro}><div><p className={styles.eyebrow}>CodeChef · recorded series</p><h2 id="trajectory-title">Contest rating,<br /><i>by milestone.</i></h2></div><p>The history shown ends at Starters 254 in August 2026. Current profile ratings above come from the separately dated Codolio response.</p></div>
        <figure className={styles.plot}>
          <div className={styles.plotGrid} aria-hidden="true">{[1500, 1200, 900, 600].map((rating, index) => <i key={rating} style={{ top: `${14 + index * 26}%` }}><span>{rating.toLocaleString("en-US")}</span></i>)}</div>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" role="img" aria-label={`CodeChef contest rating in points across ${codechefRatingHistory.length} recorded milestones, from ${codechefRatingHistory[0].rating} in ${codechefRatingHistory[0].date} to ${CODECHEF_HISTORY_LAST.rating} in ${CODECHEF_HISTORY_LAST.date}`}>
            <polyline pathLength="1" points={points} />
          </svg>
          <div className={styles.pointButtons} aria-label="Select a CodeChef rating milestone">{chartCoordinates.map((point, index) => <button key={point.contest} type="button" aria-label={`${point.contest}, ${point.date}, rating ${point.rating}`} aria-pressed={activePoint === index} onFocus={() => setActivePoint(index)} onMouseEnter={() => setActivePoint(index)} onClick={() => setActivePoint(activePoint === index ? null : index)} style={{ left: `${point.x}%`, top: `${point.y}%` }}><span>{point.rating}</span></button>)}</div>
          {selected && <output className={styles.chartTooltip} aria-live="polite">{selected.contest} · {selected.date} · {selected.rating.toLocaleString("en-US")} points</output>}
          <div className={styles.plotEnds} aria-hidden="true"><span>{codechefRatingHistory[0].rating}<small>{codechefRatingHistory[0].date}</small></span><span>{CODECHEF_HISTORY_LAST.rating}<small>{CODECHEF_HISTORY_LAST.date}</small></span></div>
          <figcaption>CodeChef contest rating, points. Select a point for its event and value; horizontal positions use the recorded month.</figcaption>
        </figure>
        <div className={styles.tableWrap} tabIndex={0} aria-label="Scrollable table of CodeChef rating milestones">
          <table><caption>Recorded CodeChef rating milestones</caption><thead><tr><th scope="col">Contest</th><th scope="col">Date</th><th scope="col">Rating points</th></tr></thead><tbody>{codechefRatingHistory.map((point) => <tr key={point.contest}><th scope="row">{point.contest}</th><td>{point.date}</td><td>{point.rating.toLocaleString("en-US")}</td></tr>)}</tbody></table>
        </div>
      </section>

      <section className={styles.practiceNote} aria-labelledby="next-step-title"><div><p className={styles.eyebrow}>Practice applied</p><h2 id="next-step-title">From problem solving<br />to working systems.</h2><p>LogInsight applies algorithms to trace analysis. Its case study shows the implemented path and the limits of the current project.</p></div><Link href="/projects/loginsight-analyzer">Explore LogInsight <ChevronRight size={17} /></Link></section>
    </div>
  </div>;
}
