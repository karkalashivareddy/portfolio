"use client";

import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowUpRight, GitFork, Star } from "lucide-react";
import { exactTimestamp, friendlyDate } from "../../lib/format";
import type { GithubCounts, GithubRepo, GithubSnapshot } from "../../lib/types";
import styles from "./GitHubArchive.module.css";

export function githubCounts(repos: GithubRepo[]): GithubCounts {
  return repos.reduce((acc, repo) => {
    acc.stars += repo.stars;
    acc.forks += repo.forks;
    if (repo.language) acc.languages[repo.language] = (acc.languages[repo.language] ?? 0) + 1;
    return acc;
  }, { stars: 0, forks: 0, languages: {} as Record<string, number> });
}

// Only exact repository-name matches are linked to a case study.
const caseStudies: Record<string, string> = {
  "DataBase-System-and-Distributed-Backend-Development": "/projects/pharmastock-medicine-stock-management",
  "Command-Argument-Passing-System": "/projects/command-argument-passing-system",
  "hospital-bed-dashboard": "/projects/hospital-bed-management-system",
  FWD: "/projects/fwd-coursework",
  "DSA2-Projects": "/projects/dsa2-java-projects",
};
const freshnessName: Record<string, string> = { live: "Live API", recent: "Recent API snapshot", synced: "Synchronized", stale: "Stale snapshot", "very-stale": "Very stale snapshot", unavailable: "Unavailable" };

function LanguageIndex({ languages, counts, total }: { languages: string[]; counts: GithubCounts; total: number }) {
  const max = Math.max(1, ...Object.values(counts.languages));
  return <div className={styles.languageIndex}>
    <div className={styles.languageAxis} aria-hidden="true"><span>LANGUAGE LABEL</span><span>REPOSITORIES IN SNAPSHOT</span></div>
    {languages.map((name, index) => {
      const count = counts.languages[name];
      return <div className={styles.languageRow} key={name}>
        <span className={styles.languageNumber}>{String(index + 1).padStart(2, "0")}</span>
        <span className={styles.languageName}>{name}</span>
        <span className={styles.barTrack} aria-hidden="true"><i style={{ width: `${(count / max) * 100}%` }}/></span>
        <span className={styles.languageCount}>{count}<small> / {total}</small></span>
      </div>;
    })}
    <p className={styles.visualNote}>A conceptual index of GitHub’s primary-language labels. Bar length compares repository counts; it does not describe project dependencies, code volume or proficiency.</p>
  </div>;
}

function RepositoryConstellation({ repos, languages }: { repos: GithubRepo[]; languages: string[] }) {
  const [selectedName, setSelectedName] = useState(repos[0]?.name ?? "");
  const selected = repos.find((repo) => repo.name === selectedName) ?? repos[0];
  // Keep repositories without a GitHub language label visible in the archive.
  // This is a metadata grouping only; it does not imply a technical relationship.
  const mapLanguages = [...languages, ...(repos.some((repo) => !repo.language) ? ["Unlabeled"] : [])];
  const columns = mapLanguages.map((language) => ({
    language,
    repos: [...repos].filter((repo) => (repo.language ?? "Unlabeled") === language).sort((a, b) => b.updated_at.localeCompare(a.updated_at)),
  }));
  const rowStep = 56;
  const height = Math.max(310, 132 + Math.max(1, ...columns.map(({ repos: group }) => group.length)) * rowStep);
  const tones = ["#ba7950", "#69777c", "#8b604c", "#9c9b8f", "#52625d"];
  const columnWidth = 960 / Math.max(1, columns.length);
  return <div className={styles.constellationWrap} role="region" tabIndex={0} aria-label="Repository language map; scroll horizontally on narrow screens">
    <svg className={styles.constellation} viewBox={`0 0 1000 ${height}`} role="group" aria-label="Public repositories grouped by GitHub primary language. Connectors show a shared language label, not a dependency relationship. Node size reflects stars in this snapshot.">
      <title>Repository constellation by primary language</title>
      <desc>Each column groups repositories by GitHub&apos;s language label. Connected nodes share a label; node size represents the snapshot star count.</desc>
      {columns.map(({ language, repos: group }, columnIndex) => {
        const x = 30 + columnWidth * (columnIndex + 0.5);
        const tone = tones[columnIndex % tones.length];
        return <g key={language} className={styles.constellationCluster} style={{ "--cluster-tone": tone } as React.CSSProperties}>
          <text className={styles.clusterLabel} x={x} y="30" textAnchor="middle">{language.toUpperCase()}</text>
          <text className={styles.clusterCount} x={x} y="48" textAnchor="middle">{String(group.length).padStart(2, "0")} REPOSITORIES</text>
          {group.length > 1 ? <path className={styles.clusterSpine} d={`M${x} 76V${92 + (group.length - 1) * rowStep}`} /> : null}
          {group.map((repo, index) => {
            const y = 94 + index * rowStep;
            const radius = 7 + Math.min(7, Math.sqrt(Math.max(0, repo.stars)));
            const revealWidth = Math.min(920, Math.max(150, repo.name.length * 8 + 20));
            const preferredRevealX = x < 500 ? x + 15 : x - revealWidth - 15;
            const revealX = Math.max(8, Math.min(992 - revealWidth, preferredRevealX));
            // Keep the map legible: short names label nodes directly; longer
            // names remain available on hover/focus and in the full index below.
            const showMapLabel = repo.name.length <= 16;
            return <g key={repo.name} className={styles.constellationNode} role="button" tabIndex={0} aria-pressed={selectedName === repo.name} aria-label={`Inspect ${repo.name}, labelled ${language}`} onClick={() => setSelectedName(repo.name)} onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setSelectedName(repo.name); } }}>
              <title>{`${repo.name} · ${language ?? "Unlabeled"} · ${repo.stars} stars · ${friendlyDate(repo.updated_at)}`}</title>
              <circle cx={x} cy={y} r={radius} />
              {showMapLabel ? <text className={styles.nodeLabel} x={x} y={y + 21} textAnchor="middle">{repo.name}</text> : null}
              <g className={styles.fullNameReveal} aria-hidden="true">
                <rect x={revealX} y={y - 15} width={revealWidth} height="28" rx="2" />
                <text x={revealX + 9} y={y + 4} textAnchor="start">{repo.name}</text>
              </g>
            </g>;
          })}
        </g>;
      })}
    </svg>
    {selected ? <aside className={styles.selectedRepository} aria-live="polite" aria-atomic="true">
      <div className={styles.selectedRepositoryCopy}>
        <span>SELECTED REPOSITORY <b>{selected.language ?? "Unlabeled"}</b></span>
        <h2>{selected.name}</h2>
        <p>{selected.description ?? "No repository description published."}</p>
        <small>Updated {friendlyDate(selected.updated_at)} · {selected.stars} {selected.stars === 1 ? "star" : "stars"} · {selected.forks} {selected.forks === 1 ? "fork" : "forks"}</small>
      </div>
      <div className={styles.selectedRepositoryActions}>
        <a href={selected.html_url} target="_blank" rel="noopener noreferrer">Open source <ArrowUpRight size={14}/></a>
        {caseStudies[selected.name] ? <a href={caseStudies[selected.name]}>View case study <ArrowUpRight size={14}/></a> : null}
      </div>
    </aside> : null}
    <div className={styles.mobileConstellation} aria-label="Repository groups by primary language">
      {columns.map(({ language, repos: group }, index) => <details key={language}>
        <summary><i style={{ backgroundColor: tones[index % tones.length] }}/>{language}<small>{group.length} {group.length === 1 ? "repository" : "repositories"}</small></summary>
        <ul>{group.map((repo) => <li key={repo.name}><button type="button" aria-pressed={selectedName === repo.name} onClick={() => setSelectedName(repo.name)}><span>{repo.name}</span><small>Updated {friendlyDate(repo.updated_at)} · {repo.stars} {repo.stars === 1 ? "star" : "stars"}</small></button></li>)}</ul>
      </details>)}
    </div>
    <p className={styles.constellationNote}>SELECT A NODE OR OPEN A LANGUAGE GROUP / FULL REPOSITORY INDEX FOLLOWS</p>
  </div>;
}

export default function GitHubArchive({ snapshot }: { snapshot: GithubSnapshot }) {
  const [language, setLanguage] = useState("All languages");
  const [sortBy, setSortBy] = useState<"updated" | "stars" | "name">("updated");
  const { profile, repos, meta } = snapshot;
  const counts = githubCounts(repos);
  const languages = Object.keys(counts.languages).sort((a, b) => counts.languages[b] - counts.languages[a] || a.localeCompare(b));
  const visible = useMemo(() => [...repos]
    .filter((repo) => language === "All languages" || repo.language === language)
    .sort((a, b) => sortBy === "stars"
      ? b.stars - a.stars || a.name.localeCompare(b.name)
      : sortBy === "name"
        ? a.name.localeCompare(b.name)
        : b.updated_at.localeCompare(a.updated_at) || a.name.localeCompare(b.name)), [repos, language, sortBy]);
  const featured = repos.filter((repo) => Boolean(caseStudies[repo.name]));
  const freshness = freshnessName[meta.status] ?? "Unavailable";

  return <div className={styles.archive}>
    <header className={styles.hero}>
      <div className={styles.masthead}><span>ENGINEERING ARCHIVE <b>/</b> {profile.login}</span><a href={profile.html_url} target="_blank" rel="noopener noreferrer">GitHub profile <ArrowUpRight size={14}/></a></div>
      <div className={styles.heroBody}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>A FIELD GUIDE TO PUBLIC SOURCE</p>
          <h1>Systems<br/><i>in public.</i></h1>
          <div className={styles.heroAside}><p>A small atlas of public work. Each point is a repository; placement groups GitHub’s primary-language labels, and size reflects its star count in this dated snapshot.</p><a className={styles.scrollCue} href="#source-trail">ENTER THE EXHIBIT <ArrowDownRight size={15}/></a></div>
        </div>
        <RepositoryConstellation repos={repos} languages={languages} />
      </div>
      <div className={styles.colophon}>
        <span className={styles.freshness} data-status={meta.status} data-sync-status={meta.status} data-sync-origin={meta.origin} data-synced-at={meta.fetchedAt ?? meta.lastSuccessfulSync}><i aria-hidden="true"/>{freshness}{meta.origin === "snapshot" ? " · committed fallback" : ""} · {exactTimestamp(meta.fetchedAt ?? meta.lastSuccessfulSync)}</span>
        <span>{repos.length} repositories in this snapshot</span><span>{friendlyDate(profile.created_at)} <small>ACCOUNT CREATED</small></span>
      </div>
    </header>

    <section className={styles.sourceTrail} id="source-trail" aria-labelledby="trail-title">
      <div className={styles.sectionHead}><p className={styles.kicker}>01 / SELECTED SOURCE RECORDS</p><h2 id="trail-title">A few paths<br/>into the <i>work.</i></h2><p>Each source link below is paired with a case study only when its repository name has an explicit match. The pairing is a navigation aid, not a claim about authorship or project status.</p></div>
      <div className={styles.trailList}>{featured.length ? featured.map((repo, index) => <article className={styles.trailItem} key={repo.name}>
        <span className={styles.trailNo}>{String(index + 1).padStart(2, "0")}</span>
        <div className={styles.trailCopy}><p className={styles.trailMeta}>{repo.language ?? "Language unavailable"} <b>·</b> UPDATED {friendlyDate(repo.updated_at)}</p><h3>{repo.name}</h3><p>{repo.description ?? "No repository description published."}</p></div>
        <div className={styles.trailLinks}><a href={repo.html_url} target="_blank" rel="noopener noreferrer">SOURCE <ArrowUpRight size={14}/></a><a href={caseStudies[repo.name]}>CASE STUDY <ArrowUpRight size={14}/></a></div>
      </article>) : <p className={styles.empty}>There are no exact case-study matches in this snapshot.</p>}</div>
    </section>

    <section className={styles.indexSection} aria-labelledby="index-title">
      <div className={styles.indexHeading}><div className={styles.sectionHead}><p className={styles.kicker}>02 / COMPLETE REPOSITORY INDEX</p><h2 id="index-title">Open<br/><i>shelf.</i></h2><p>Browse the full public snapshot by GitHub language label. Entries follow the repository update timestamps; descriptions and labels come from public metadata.</p></div>
        <div className={styles.snapshotMark}><span>SNAPSHOT</span><strong className="github-archive-count">{repos.length}</strong><span>PUBLIC REPOSITORIES</span><div><b>{counts.stars}</b> stars <b>{counts.forks}</b> forks</div></div>
      </div>
      <div className={styles.filterBar} role="group" aria-label="Filter repositories by GitHub language label"><span>FILTER INDEX</span><button type="button" aria-pressed={language === "All languages"} onClick={() => setLanguage("All languages")}>All <i>{repos.length}</i></button>{languages.map((name) => <button type="button" key={name} aria-pressed={language === name} onClick={() => setLanguage(name)}>{name}<i>{counts.languages[name]}</i></button>)}</div>
      <label className={styles.sortControl}>Sort repositories
        <select value={sortBy} onChange={(event) => setSortBy(event.target.value as typeof sortBy)}>
          <option value="updated">Recently updated</option>
          <option value="stars">Stars</option>
          <option value="name">Name A to Z</option>
        </select>
      </label>
      <div className={styles.tableLabel}><span>NO.</span><span>REPOSITORY / DESCRIPTION</span><span>LANGUAGE</span><span>UPDATED</span><span>STARS · FORKS</span></div>
      <ol className={styles.repoList} aria-label="Public GitHub repositories">{visible.map((repo, index) => <li key={repo.name}>
        <span className={styles.rowIndex}>{String(index + 1).padStart(2, "0")}</span><div className={styles.repoIdentity}><a href={repo.html_url} target="_blank" rel="noopener noreferrer">{repo.name}<ArrowUpRight size={14}/></a><p>{repo.description ?? "No repository description published."}</p></div><span className={styles.language}>{repo.language ?? "Unlabeled"}</span><time className={styles.updated} dateTime={repo.updated_at}>{friendlyDate(repo.updated_at)}</time><span className={styles.repoStats}><span><Star size={13}/>{repo.stars}</span><span><GitFork size={13}/>{repo.forks}</span></span>
      </li>)}</ol>
      <ol className={styles.mobileRepoList} data-mobile-repository-list aria-label="Repository links for narrow screens">{visible.map((repo, index) => <li key={repo.name}><span>{String(index + 1).padStart(2, "0")}</span><a href={repo.html_url} target="_blank" rel="noopener noreferrer">{repo.name}<ArrowUpRight size={14}/><small>{repo.language ?? "Unlabeled"} · {friendlyDate(repo.updated_at)} · {repo.stars} stars · {repo.forks} forks</small><em>{repo.description ?? "No repository description published."}</em></a></li>)}</ol>
      {visible.length === 0 ? <p className={styles.empty}>No repositories in this snapshot use that language label.</p> : null}
      <p className={styles.indexFoot}>SHOWING {visible.length} OF {repos.length} REPOSITORIES <span>ORDERED BY UPDATED_AT · SOURCE: GITHUB METADATA</span></p>
    </section>

    <section className={styles.contextSection} aria-labelledby="language-title"><div className={styles.sectionHead}><p className={styles.kicker}>03 / SNAPSHOT COMPOSITION</p><h2 id="language-title">Language<br/><i>labels.</i></h2><p>GitHub assigns one primary-language label to each repository. Counts describe this snapshot only, not skill, code volume, time spent or project relationships.</p></div><LanguageIndex languages={languages} counts={counts} total={repos.length}/></section>
    <footer className={styles.footer}><span>PUBLIC SOURCE INDEX · {profile.login}</span><a href={profile.html_url} target="_blank" rel="noopener noreferrer">Explore on GitHub <ArrowUpRight size={14}/></a></footer>
  </div>;
}
