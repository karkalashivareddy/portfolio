"use client";

import { useState } from "react";
import type { CodingPlatform } from "../../lib/types";
import styles from "./CodingTerrain.module.css";

type Props = { platforms: CodingPlatform[]; asOf: string };
const format = (value: number | undefined) => typeof value === "number" ? value.toLocaleString("en-US") : "Not reported";
const platformNames: Record<string, string> = {
  codechef: "CodeChef", leetcode: "LeetCode", geeksforgeeks: "GeeksforGeeks",
  hackerrank: "HackerRank", codeforces: "Codeforces",
};

function Cairn() {
  return <svg className={styles.cairn} viewBox="0 0 54 42" aria-hidden="true">
    <path d="M7 35c2-5 6-8 12-8s11 3 13 8H7Z" />
    <path d="M18 25c1-5 4-8 8-8s7 3 8 8H18Z" />
    <path d="M28 14c1-4 3-6 5-6s5 2 6 6H28Z" />
  </svg>;
}

export default function CodingTerrain({ platforms, asOf }: Props) {
  const [activePlatform, setActivePlatform] = useState("all");
  const visibleRecords = activePlatform === "all"
    ? platforms
    : platforms.filter((platform) => platform.platform.toLowerCase() === activePlatform);

  return <div className={styles.records}>
    <div className={styles.heading}>
      <div><p>Codolio response · retrieved {asOf}</p><h3>Practice, recorded.</h3></div>
      <p>Counts can overlap across platforms. Rating scales are platform-specific; no combined unique total is inferred.</p>
    </div>
    <div className={styles.selector} role="group" aria-label="Filter coding platform records">
      <button type="button" aria-pressed={activePlatform === "all"} onClick={() => setActivePlatform("all")}>All profiles</button>
      {platforms.map((platform) => {
        const key = platform.platform.toLowerCase();
        return <button key={key} type="button" aria-pressed={activePlatform === key} onClick={() => setActivePlatform(key)}>{platformNames[key] ?? platform.platform}</button>;
      })}
    </div>
    <p className={styles.resultCount} aria-live="polite">Showing {visibleRecords.length} of {platforms.length} platform records</p>
    <div className={styles.grid}>
      {visibleRecords.map((platform) => {
        const hasDifficulty = platform.easy !== undefined || platform.medium !== undefined || platform.hard !== undefined;
        const displayName = platformNames[platform.platform.toLowerCase()] ?? platform.platform;
        return <article className={styles.record} key={platform.platform}>
          <div className={styles.identity}><Cairn /><div><h3>{displayName}</h3><span>@{platform.handle}</span><small>Response retrieved · {asOf}</small></div></div>
          <dl className={styles.metrics}>
            <div><dt>Problems recorded</dt><dd>{format(platform.solvedTotal)}</dd></div>
            <div><dt>Current rating</dt><dd data-metric={platform.platform.toLowerCase() === "codechef" ? "codechef-rating" : undefined} className={platform.rating === undefined ? styles.missing : undefined}>{platform.rating === undefined ? "Not reported" : platform.rating.toLocaleString("en-IN")}</dd></div>
            <div><dt>Peak rating</dt><dd className={platform.maxRating === undefined ? styles.missing : undefined}>{format(platform.maxRating)}</dd></div>
            <div><dt>Contests recorded</dt><dd className={platform.contests === undefined ? styles.missing : undefined}>{format(platform.contests)}</dd></div>
            {platform.dsaRating !== undefined && <div><dt>DSA rating</dt><dd>{format(platform.dsaRating)}</dd></div>}
            {platform.maxDsaRating !== undefined && <div><dt>Peak DSA rating</dt><dd>{format(platform.maxDsaRating)}</dd></div>}
          </dl>
          {hasDifficulty && <p className={styles.difficulty}><strong>Reported difficulty counts</strong>{[
            platform.easy !== undefined ? `Easy ${format(platform.easy)}` : null,
            platform.medium !== undefined ? `Medium ${format(platform.medium)}` : null,
            platform.hard !== undefined ? `Hard ${format(platform.hard)}` : null,
          ].filter(Boolean).join(" · ")}. Categories may not cover the total.</p>}
          <a className={styles.link} href={platform.url} target="_blank" rel="noreferrer">Open profile <span aria-hidden="true">↗</span></a>
        </article>;
      })}
      {!platforms.length && <p className={styles.empty}>No platform records are available for this snapshot.</p>}
    </div>
  </div>;
}
