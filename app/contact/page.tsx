import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Copy, Mail } from "lucide-react";
import Scene from "../../components/living/Scene";
import EmailCopyButton from "../../components/ui/EmailCopyButton";
import { profile, socials } from "../../data/profile";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Karkala Shiva Reddy about engineering, projects, and technical work.",
  alternates: { canonical: "/contact" },
};

const depth = { "--depth": "4px" } as CSSProperties;

export default function ContactPage() {
  return (
    <Scene className={styles.page} label="Dawn mountain scene and contact links">
      <section className={styles.closing} aria-labelledby="contact-title">
        <div className={styles.artFrame} aria-hidden="true">
          <picture className={styles.horizon}>
            <source media="(max-width: 700px)" srcSet="/assets/scenes/dawn/dawn-mobile.webp" />
            <Image className={`layer ${styles.painting}`} src="/assets/scenes/dawn/dawn-desktop.webp" alt="" fill priority sizes="(max-width: 700px) 100vw, 100vw" style={depth} />
          </picture>
          <div className={`${styles.mist} layer amb drift`} aria-hidden="true" />
        </div>

        <div className={styles.copy} data-align>
          <p className={styles.eyebrow}>Open to software engineering internships</p>
          <h1 id="contact-title" className={styles.title}>Let&apos;s build together.</h1>
          <p className={styles.intro}>I&apos;m Karkala Shiva Reddy, a Computer Science undergraduate at {profile.university}. I&apos;m glad to talk about backend engineering, a project, or an internship opportunity.</p>
          {socials.email && <div className={styles.emailRow}>
            <a className={styles.email} href={`mailto:${socials.email}`}><Mail aria-hidden size={17} /><span>{socials.email}</span><ArrowUpRight aria-hidden size={16} /></a>
            <EmailCopyButton className={styles.copyButton}><Copy aria-hidden size={15} /><span>Copy address</span></EmailCopyButton>
          </div>}
        </div>

        <nav className={styles.routePanel} aria-label="Public profiles">
          <p>Continue the conversation</p>
          <div className={styles.panelLinks}>
            <a href={socials.github.url} target="_blank" rel="noreferrer"><span>GitHub</span><ArrowUpRight aria-hidden size={17} /></a>
            <a href={socials.linkedin.url} target="_blank" rel="noreferrer"><span>LinkedIn</span><ArrowUpRight aria-hidden size={17} /></a>
            <a href={socials.codolio.url} target="_blank" rel="noreferrer"><span>Codolio</span><ArrowUpRight aria-hidden size={17} /></a>
          </div>
          <Link className={styles.reviewLink} href="/quick-review">Read the quick review <ArrowUpRight aria-hidden size={15} /></Link>
        </nav>
      </section>
    </Scene>
  );
}
