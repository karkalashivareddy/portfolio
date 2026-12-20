import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDownLeft, ArrowUpRight, Copy, ExternalLink, Mail } from "lucide-react";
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
      <div className={styles.topline}>
        <Link href="/" className={styles.wordmark}>KSR <span>— THE INVISIBLE ENGINEER</span></Link>
        <p className={styles.index}>08 <span>/</span> BEYOND THE INTERFACE</p>
      </div>

      <section className={styles.closing} aria-labelledby="contact-title">
        <figure className={styles.world} aria-label="A quiet architectural passage opens toward a distant horizon, with a copper line leading forward.">
          <Image
            className={styles.worldImage}
            src="/assets/contact/contact-architectural-horizon.webp"
            alt=""
            fill
            priority
            sizes="(max-width: 800px) 100vw, 100vw"
          />
          <figcaption><span>AN OPEN SYSTEM</span><span>01 — CONTINUE THE CONVERSATION</span></figcaption>
        </figure>
        <div className={styles.copy}>
          <p className={styles.eyebrow}><span className={styles.statusMark} /> A closing point, not an endpoint</p>
          <h1 id="contact-title" className={styles.title}>Let&apos;s make<br /><em>the invisible</em><br />work.</h1>
          <p className={styles.intro}>I&apos;m Karkala Shiva Reddy, a Computer Science undergraduate at {profile.university}. If you&apos;d like to talk about backend systems, algorithms, or a project, reach me directly.</p>
          {socials.email && <div className={styles.emailRow}>
            <a className={styles.email} href={`mailto:${socials.email}`}><Mail aria-hidden size={17} /> <span>{socials.email}</span><ArrowUpRight aria-hidden size={17} /></a>
            <EmailCopyButton className={styles.copyButton}><Copy aria-hidden size={14} /><span>Copy address</span></EmailCopyButton>
          </div>}
        </div>

      </section>

      <section className={styles.bottom} aria-label="Contact and portfolio links">
        <div className={styles.socials}>
          <p className={styles.label}>Find the work</p>
          <a href={socials.github.url} target="_blank" rel="noreferrer">GitHub <ExternalLink aria-hidden size={14} /></a>
          <a href={socials.linkedin.url} target="_blank" rel="noreferrer">LinkedIn <ExternalLink aria-hidden size={14} /></a>
          <a href={socials.codolio.url} target="_blank" rel="noreferrer">Codolio <ExternalLink aria-hidden size={14} /></a>
        </div>
        <nav className={styles.next} aria-label="Continue exploring">
          <Link href="/quick-review"><span>For a concise introduction</span><strong>Quick review <ArrowUpRight aria-hidden size={17} /></strong></Link>
          <Link href="/projects"><span>Explore what I&apos;ve built</span><strong>Project archive <ArrowUpRight aria-hidden size={17} /></strong></Link>
        </nav>
      </section>

      <footer className={styles.footer}><span>{profile.location} <b>·</b> {profile.university} <b>·</b> B.Tech CSE, {profile.graduationYear}</span><Link href="/" aria-label="Return to the beginning"><ArrowDownLeft aria-hidden size={15} /> Back to the beginning</Link></footer>
    </div>
  );
}
