import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Copy, ExternalLink, Mail } from "lucide-react";
import EmailCopyButton from "../../components/ui/EmailCopyButton";
import { profile, socials } from "../../data/profile";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Karkala Shiva Reddy about engineering, projects, and technical work.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <section className={styles.closing} aria-labelledby="contact-title">
        <div className={styles.copy}>
          <p className={styles.eyebrow}><span className={styles.statusMark} /> A closing point, not an endpoint</p>
          <h1 id="contact-title" className={styles.title}>Let&apos;s make<br /><em>the invisible</em><br />work.</h1>
          <p className={styles.intro}>I&apos;m Karkala Shiva Reddy, a Computer Science undergraduate at {profile.university}. If you&apos;d like to talk about backend systems, algorithms, or a project, reach me directly.</p>
          {socials.email && <div className={styles.emailRow}>
            <a className={styles.email} href={`mailto:${socials.email}`}><Mail aria-hidden size={17} /> <span>{socials.email}</span><ArrowUpRight aria-hidden size={17} /></a>
            <EmailCopyButton className={styles.copyButton}><Copy aria-hidden size={14} /><span>Copy address</span></EmailCopyButton>
          </div>}
        </div>

        <aside className={styles.routePanel} aria-label="Public profiles and portfolio routes">
          <div className={styles.panelTop}><span>KEEP EXPLORING</span><span>PUBLIC LINKS</span></div>
          <div className={styles.signal} aria-hidden="true"><i /><i /><i /><i /></div>
          <nav className={styles.panelLinks} aria-label="Profiles and portfolio">
            <a href={socials.github.url} target="_blank" rel="noreferrer"><span>01 / CODE</span><strong>GitHub</strong><ExternalLink aria-hidden size={16} /></a>
            <a href={socials.linkedin.url} target="_blank" rel="noreferrer"><span>02 / NETWORK</span><strong>LinkedIn</strong><ExternalLink aria-hidden size={16} /></a>
            <a href={socials.codolio.url} target="_blank" rel="noreferrer"><span>03 / PRACTICE</span><strong>Codolio</strong><ExternalLink aria-hidden size={16} /></a>
            <Link href="/projects"><span>04 / ENGINEERING</span><strong>Project archive</strong><ArrowUpRight aria-hidden size={16} /></Link>
          </nav>
          <div className={styles.panelFoot}><span>30-SECOND INTRODUCTION</span><Link href="/quick-review">Quick review <ArrowUpRight aria-hidden size={15} /></Link></div>
        </aside>
      </section>

    </div>
  );
}
