"use client";

import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Search, Star } from "lucide-react";
import { exactTimestamp, friendlyDate } from "../../lib/format";
import type { GithubCounts, GithubRepo, GithubSnapshot } from "../../lib/types";
import Scene from "../living/Scene";
import styles from "./GitHubArchive.module.css";

export function githubCounts(repos: GithubRepo[]): GithubCounts {
  return repos.reduce((acc, repo) => {
    acc.stars += repo.stars;
    acc.forks += repo.forks;
    if (repo.language) acc.languages[repo.language] = (acc.languages[repo.language] ?? 0) + 1;
    return acc;
  }, { stars: 0, forks: 0, languages: {} as Record<string, number> });
}

// Only exact repository-name matches are paired with a case study.
const caseStudies: Record<string, string> = {
  "DataBase-System-and-Distributed-Backend-Development": "/projects/pharmastock-medicine-stock-management",
  "Command-Argument-Passing-System": "/projects/command-argument-passing-system",
  "hospital-bed-dashboard": "/projects/hospital-bed-management-system",
  FWD: "/projects/fwd-coursework",
  "DSA2-Projects": "/projects/dsa2-java-projects",
};
const freshnessName: Record<string, string> = {
  live: "Live API", recent: "Recent API snapshot", synced: "Synchronized",
  stale: "Stale snapshot", "very-stale": "Very stale snapshot", unavailable: "Unavailable",
};

function BeaconRidge() {
  return <Scene className={styles.heroScene}>
    <picture className={styles.painting}>
      <source media="(max-width: 760px)" srcSet="/assets/scenes/github/github-mobile.webp" />
      <img className="layer" src="/assets/scenes/github/github-desktop.webp" alt="Concept painting of a pale dusk ridge with three cobalt beacons" width="1536" height="1024" fetchPriority="high" style={{ "--depth": "5px" } as React.CSSProperties} />
    </picture>
    {[0, 1, 2].map((index) => <span key={index} aria-hidden="true" className={`${styles.beacon} ${styles[`beacon${index + 1}`]} amb glow`} />)}
    <span className={styles.artLabel}>A small atlas of public work</span>
  </Scene>;
}

function LanguageIndex({ languages, counts, total }: { languages: string[]; counts: GithubCounts; total: number }) {
  const max = Math.max(1, ...Object.values(counts.languages));
  return <div className={styles.languageIndex}>
    {languages.map((name) => {
      const count = counts.languages[name];
      return <div className={styles.languageRow} key={name}>
        <span className={styles.languageName}>{name}</span>
        <span className={styles.barTrack} aria-hidden="true"><i style={{ width: `${(count / max) * 100}%` }} /></span>
        <span className={styles.languageCount}>{count}<small> / {total}</small></span>
      </div>;
    })}
    <p className={styles.visualNote}>GitHub assigns one primary-language label per repository. These counts describe this snapshot; they do not describe skill level, code volume or project dependencies.</p>
  </div>;
}

export default function GitHubArchive({ snapshot }: { snapshot: GithubSnapshot }) {
  const [language, setLanguage] = useState("All languages");
  const [sortBy, setSortBy] = useState<"updated" | "stars" | "name">("updated");
  const [query, setQuery] = useState("");
  const [showAll, setShowAll] = useState(false);
  const { profile, repos, meta } = snapshot;
  const counts = githubCounts(repos);
  const languages = Object.keys(counts.languages).sort((a, b) => counts.languages[b] - counts.languages[a] || a.localeCompare(b));
  const filtered = useMemo(() => [...repos]
    .filter((repo) => language === "All languages" || repo.language === language)
    .filter((repo) => !query || `${repo.name} ${repo.description ?? ""} ${repo.language ?? ""}`.toLowerCase().includes(query.trim().toLowerCase()))
    .sort((a, b) => sortBy === "stars"
      ? b.stars - a.stars || a.name.localeCompare(b.name)
      : sortBy === "name"
        ? a.name.localeCompare(b.name)
        : b.updated_at.localeCompare(a.updated_at) || a.name.localeCompare(b.name)), [repos, language, query, sortBy]);
  const visible = showAll ? filtered : filtered.slice(0, 10);
  const featured = repos.filter((repo) => Boolean(caseStudies[repo.name])).slice(0, 4);
  const freshness = freshnessName[meta.status] ?? "Unavailable";

  return <div className={styles.archive}>
    <header className={styles.hero}>
      <div className={styles.masthead}><span>GitHub activity / {profile.login}</span><a href={profile.html_url} target="_blank" rel="noreferrer">Open profile <ArrowUpRight size={15} /></a></div>
      <div className={styles.heroBody}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>Public source, in context</p>
          <h1>GitHub<br /><i>field notes.</i></h1>
          <p className={styles.intro}>Repositories, source links and the work behind selected projects.</p>
          <div className={styles.snapshotLine} data-status={meta.status}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>{freshness}{meta.origin === "snapshot" ? " · committed fallback" : ""}</span>
            <time dateTime={meta.fetchedAt ?? meta.lastSuccessfulSync ?? undefined}>{exactTimestamp(meta.fetchedAt ?? meta.lastSuccessfulSync)}</time>
          </div>
          <a className={styles.heroLink} href="#repositories">Browse repositories <ArrowRight size={16} /></a>
        </div>
        <BeaconRidge />
      </div>
      <div className={styles.heroFoot}><span>{repos.length} repositories in this snapshot</span><span>{friendlyDate(profile.created_at)} · GitHub account created</span></div>
    </header>

    <div className={styles.content} data-align>
      <section className={styles.featuredSection} aria-labelledby="featured-title">
        <div className={styles.sectionIntro}><p className={styles.kicker}>Source and case studies</p><h2 id="featured-title">A few paths<br />into the work.</h2><p>Case-study links appear only for exact repository-name matches. A pairing is a navigation aid, not a claim about authorship or project status.</p></div>
        <div className={styles.featuredList}>{featured.length ? featured.map((repo) => <article key={repo.name} className={styles.featuredRow}>
          <div className={styles.featuredMeta}><span>{repo.language ?? "Language unavailable"}</span><time dateTime={repo.updated_at}>Updated {friendlyDate(repo.updated_at)}</time></div>
          <div className={styles.featuredCopy}><h3>{repo.name}</h3><p>{repo.description ?? "No repository description published."}</p></div>
          <div className={styles.featuredLinks}><a href={repo.html_url} target="_blank" rel="noreferrer">Source <ArrowUpRight size={15} /></a><a href={caseStudies[repo.name]}>Case study <ArrowRight size={15} /></a></div>
        </article>) : <p className={styles.empty}>No exact case-study matches appear in this snapshot.</p>}</div>
      </section>

      <section className={styles.indexSection} id="repositories" aria-labelledby="index-title">
        <div className={styles.indexHead}><div><p className={styles.kicker}>Repository index</p><h2 id="index-title">Open source,<br />easy to inspect.</h2><p>Search names and descriptions, then filter by GitHub’s primary-language label.</p></div><div className={styles.snapshotCounts}><strong>{repos.length}</strong><span>repositories</span><span><Star size={14} /> {counts.stars} stars · {counts.forks} forks in snapshot</span></div></div>
        <div className={styles.tools}>
          <label className={styles.search}><Search size={17} aria-hidden="true" /><span className={styles.srOnly}>Search repositories</span><input type="search" value={query} onChange={(event) => { setQuery(event.target.value); setShowAll(false); }} placeholder="Search repositories" /></label>
          <label className={styles.sort}>Sort by<select value={sortBy} onChange={(event) => setSortBy(event.target.value as typeof sortBy)}><option value="updated">Recently updated</option><option value="stars">Stars</option><option value="name">Name A to Z</option></select></label>
        </div>
        <div className={styles.filters} role="group" aria-label="Filter repositories by primary language"><button type="button" aria-pressed={language === "All languages"} onClick={() => { setLanguage("All languages"); setShowAll(false); }}>All <span>{repos.length}</span></button>{languages.map((name) => <button type="button" key={name} aria-pressed={language === name} onClick={() => { setLanguage(name); setShowAll(false); }}>{name} <span>{counts.languages[name]}</span></button>)}</div>
        <p className={styles.resultCount} aria-live="polite">Showing {visible.length} of {filtered.length} matching repositories</p>
        <ol className={styles.repoList}>{visible.map((repo, index) => <li key={repo.name}>
          <span className={styles.rowNo}>{String(index + 1).padStart(2, "0")}</span>
          <div className={styles.repoCopy}><h3><a href={repo.html_url} target="_blank" rel="noreferrer">{repo.name}<ArrowUpRight size={15} /></a></h3><p>{repo.description ?? "No repository description published."}</p></div>
          <span className={styles.language}>{repo.language ?? "Unlabeled"}</span><time className={styles.updated} dateTime={repo.updated_at}>{friendlyDate(repo.updated_at)}</time><span className={styles.repoStats}><Star size={14} /> {repo.stars}<span aria-hidden="true"> · </span>{repo.forks} forks</span>
        </li>)}</ol>
        {filtered.length === 0 ? <p className={styles.empty}>No repositories match. Clear the search or choose another language.</p> : null}
        {filtered.length > 10 && <button className={styles.showAll} type="button" onClick={() => setShowAll(!showAll)}>{showAll ? "Show first 10" : `Show all ${filtered.length}`} <ArrowRight size={15} /></button>}
      </section>

      <section className={styles.languageSection} aria-labelledby="language-title"><div className={styles.sectionIntro}><p className={styles.kicker}>Snapshot composition</p><h2 id="language-title">Language<br /><i>labels.</i></h2><p>GitHub’s labels group repositories for browsing. They are not skill ratings.</p></div><LanguageIndex languages={languages} counts={counts} total={repos.length} /></section>
    </div>
    <footer className={styles.footer}><span>Public source index · {profile.login}</span><a href={profile.html_url} target="_blank" rel="noreferrer">Explore on GitHub <ArrowUpRight size={15} /></a></footer>
  </div>;
}
