import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Scene from "../living/Scene";
import EmailCopyButton from "../ui/EmailCopyButton";
import { profile, socials } from "../../data/profile";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={`${styles.footer} site-footer`}>
      <div className={styles.artFrame} aria-hidden="true">
        <Scene className={styles.ridgeScene}>
          <svg className={styles.ridge} viewBox="0 0 1440 200" preserveAspectRatio="none">
            <path className={styles.farRidge} d="M0 124c52-2 78-17 124-16 48 1 78 19 129 8 49-10 89-43 139-40 48 2 68 32 118 29 52-2 86-34 139-30 48 4 72 35 124 29 46-5 80-34 127-33 50 1 77 36 127 32 54-4 80-31 132-29 46 2 72 25 120 21 48-4 81-28 127-25 39 3 60 14 98 12V200H0Z" />
            <path className={`${styles.mistBand} amb drift`} d="M-40 133C166 97 242 151 424 119S716 111 887 132s337 17 593-12v80H-40Z" />
            <path className={styles.midRidge} d="M0 150c139-18 185-7 300-27s205 6 333-12 229 8 360-12 269 2 447-9v110H0Z" />
            <path className={styles.ridgeLine} d="M0 153c103-16 183-6 266-16 61-7 89-24 147-15 49 8 67 15 120 5 43-8 77-26 122-19 36 6 49 22 91 16 35-5 62-18 98-14 31 3 51 16 91 10 38-6 63-20 105-15 38 4 56 18 97 12 42-6 60-18 101-15 57 4 98 16 202 7" />
            <path className={styles.ridgeEcho} d="M0 156c103-16 183-6 266-16 61-7 89-24 147-15 49 8 67 15 120 5 43-8 77-26 122-19 36 6 49 22 91 16 35-5 62-18 98-14 31 3 51 16 91 10 38-6 63-20 105-15 38 4 56 18 97 12 42-6 60-18 101-15 57 4 98 16 202 7" />
            <path className={styles.ridgeTufts} d="M160 145l5-8 2 8m12-4 4-7 3 7m604 9 4-7 3 7m12-2 4-10 3 10m242-15 4-8 2 8m13-2 5-9 2 9" />
            <path className={styles.trailInk} d="M70 178c76-8 122 6 180-2 45-6 54-24 91-22 35 2 45 17 77 18 42 1 63-22 98-20 38 3 57 19 95 17 31-2 48-17 82-13 33 4 56 17 92 15 40-2 53-16 88-14 36 2 46 15 80 14 42-1 66-15 104-13 36 1 62 15 100 14" />
            <g className={styles.sapling}>
              <path className={styles.saplingStem} d="M1190 160c2-21-1-42 3-67m-1 43c-15-8-24-18-29-31m28 20c15-9 23-21 27-35m-26 20c-7-12-7-24-4-34" />
              <g className={`${styles.saplingCrown} amb sway`}>
                <path className={styles.saplingLeaf} d="M1163 106c-18-12-23-25-18-32 18 2 28 12 27 28Z" />
                <path className={styles.saplingLeaf} d="M1217 96c14-17 27-20 33-14-4 18-14 26-31 25Z" />
                <path className={styles.saplingLeaf} d="M1187 97c-8-20-3-32 5-34 13 14 14 27 5 39Z" />
                <path className={styles.saplingLeaf} d="M1182 119c-17-4-27-14-25-22 16-3 28 4 32 17Z" />
                <path className={styles.saplingLeaf} d="M1201 120c8-16 20-22 28-18 1 14-8 25-25 28Z" />
                <path className={styles.leafVein} d="m1151 77 19 22m64-14-22 18m-16-40 1 27m-40 10 20 10m28 9 15-10" />
              </g>
              <path className={styles.rootInk} d="M1193 159c-9 5-18 5-26 3m26-3c8 4 17 4 25 1" />
            </g>
          </svg>
        </Scene>
      </div>
      <div className={styles.content}>
        <section className={styles.identity} aria-label="About Shiva Reddy">
          <p className={styles.name}>Karkala Shiva Reddy</p>
          <p className={styles.summary}>Computer Science undergraduate at {profile.university}, building software across algorithms, backend systems and databases.</p>
          <p className={styles.availability}>Open to software engineering internships · Expected {profile.graduationYear}</p>
        </section>
        <nav className={styles.routes} aria-label="Footer navigation">
          <p>Explore</p>
          <Link href="/projects">Projects</Link>
          <Link href="/coding">Coding practice</Link>
          <Link href="/github">GitHub</Link>
          <Link href="/about">About</Link>
          <Link href="/journey">Journey</Link>
          <Link href="/systems">Skills map</Link>
          <Link href="/learning">Learning</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/quick-review">Quick review</Link>
        </nav>
        <section className={styles.profiles} aria-label="Professional profiles">
          <p>Elsewhere</p>
          <a href={socials.github.url} target="_blank" rel="noreferrer">GitHub <ArrowUpRight aria-hidden="true" size={14} /></a>
          <a href={socials.linkedin.url} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight aria-hidden="true" size={14} /></a>
          <a href={socials.codolio.url} target="_blank" rel="noreferrer">Codolio <ArrowUpRight aria-hidden="true" size={14} /></a>
          <EmailCopyButton compact className={styles.emailButton} />
        </section>
      </div>
      <div className={styles.bottom}>
        <span>© {year} {profile.name}</span>
        <span>{profile.university} · B.Tech CSE</span>
        <a href="#main" className={styles.toTop}>
          <svg className={styles.risingLeaf} viewBox="0 0 20 22" aria-hidden="true"><path d="M16.8 2.8C8.1 3.1 3.7 7.4 4.2 13.2c.3 3.7 3.1 5.4 6.3 3.8 4.5-2.2 6.9-7.4 6.3-14.2Z" /><path d="M3 20c3.3-5 7.1-8.4 11.5-11.2" /></svg>
          Back to top
        </a>
      </div>
    </footer>
  );
}
