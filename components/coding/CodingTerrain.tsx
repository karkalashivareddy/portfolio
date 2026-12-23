"use client";

import { useState } from "react";
import type { CodingPlatform } from "../../lib/types";
import styles from "./CodingTerrain.module.css";

type Props = { platforms: CodingPlatform[]; asOf: string };
const format = (value: number | undefined) => typeof value === "number" ? value.toLocaleString("en-US") : "Not reported";
const platformNames: Record<string, string> = {
  codechef: "CodeChef",
  leetcode: "LeetCode",
  geeksforgeeks: "GeeksforGeeks",
  hackerrank: "HackerRank",
  codeforces: "Codeforces",
};

export default function CodingTerrain({ platforms, asOf }: Props) {
  const records = platforms;
  const [activePlatform, setActivePlatform] = useState("all");
  const visibleRecords = activePlatform === "all"
    ? records
    : records.filter((platform) => platform.platform.toLowerCase() === activePlatform);
  return <section className={styles.records} aria-labelledby="coding-platform-records">
    <div className={styles.heading}>
      <div><p>CODOLIO RESPONSE · RETRIEVED {asOf}</p><h2 id="coding-platform-records">Practice, recorded.</h2></div>
      <span>Counts may overlap across platforms. Rating scales are platform-specific. No combined unique total is inferred.</span>
    </div>
    <div className={styles.selector} role="group" aria-label="Filter coding platform records">
      <button type="button" aria-pressed={activePlatform === "all"} onClick={() => setActivePlatform("all")}>All profiles</button>
      {records.map((platform) => {
        const key = platform.platform.toLowerCase();
        return <button key={key} type="button" aria-pressed={activePlatform === key} onClick={() => setActivePlatform(key)}>{platformNames[key] ?? platform.platform}</button>;
      })}
    </div>
    <div className={styles.grid}>
      {visibleRecords.map((platform) => {
        const hasDifficulty = platform.easy !== undefined || platform.medium !== undefined || platform.hard !== undefined;
        const displayName = platformNames[platform.platform.toLowerCase()] ?? platform.platform;
        return <article className={styles.record} key={platform.platform}>
          <div className={styles.identity}><h3>{displayName}</h3><span>@{platform.handle}</span></div>
          <dl className={styles.metrics}>
            <div><dt>Recorded solved</dt><dd>{format(platform.solvedTotal)}</dd></div>
            <div><dt>Rating points</dt><dd className={platform.rating === undefined ? styles.missing : undefined}>{format(platform.rating)}</dd></div>
            <div><dt>Peak rating points</dt><dd className={platform.maxRating === undefined ? styles.missing : undefined}>{format(platform.maxRating)}</dd></div>
            <div><dt>Contests</dt><dd className={platform.contests === undefined ? styles.missing : undefined}>{format(platform.contests)}</dd></div>
            {platform.dsaRating !== undefined && <div><dt>DSA rating points</dt><dd>{format(platform.dsaRating)}</dd></div>}
            {platform.maxDsaRating !== undefined && <div><dt>Peak DSA rating</dt><dd>{format(platform.maxDsaRating)}</dd></div>}
          </dl>
          {hasDifficulty && <p className={styles.difficulty}>Difficulty counts: {[
            platform.easy !== undefined ? `Easy ${format(platform.easy)}` : null,
            platform.medium !== undefined ? `Medium ${format(platform.medium)}` : null,
            platform.hard !== undefined ? `Hard ${format(platform.hard)}` : null,
          ].filter(Boolean).join(" · ")}. Categories may not cover the total.</p>}
          <a className={styles.link} href={platform.url} target="_blank" rel="noopener noreferrer">Open profile <span aria-hidden="true">↗</span></a>
        </article>;
      })}
      {!records.length && <p className={styles.empty}>No platform records are available for this snapshot.</p>}
    </div>
  </section>;
}
