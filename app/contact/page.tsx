import type { Metadata } from "next";
import Image from "next/image";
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
        <picture className={styles.horizon}>
          <source media="(max-width: 700px)" srcSet="/assets/portfolio/hybrid-09-10/contact-horizon-mobile.webp" />
          <Image src="/assets/portfolio/hybrid-09-10/contact-horizon-desktop.webp" alt="" fill priority sizes="(max-width: 850px) 100vw, 1320px" />
        </picture>
        <svg className={`${styles.fogLayer} ${styles.desktopFog}`} viewBox="0 0 1400 875" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <filter id="contact-fog-soft" x="-8%" y="-55%" width="116%" height="210%">
              <feGaussianBlur stdDeviation="13" />
            </filter>
          </defs>
          <path className={styles.fogFar} d="M390 620 C470 592 530 591 596 611 C655 629 713 621 769 591 C795 578 818 579 842 590 L842 615 C813 606 793 607 769 620 C710 650 655 659 596 638 C529 615 470 616 390 647 Z" fill="#fff" fillOpacity=".62" filter="url(#contact-fog-soft)" />
          <path className={styles.fogNear} d="M488 675 C548 651 601 654 658 675 C713 695 766 687 825 657 L825 682 C769 711 713 722 658 700 C601 679 548 677 488 702 Z" fill="#fff" fillOpacity=".56" filter="url(#contact-fog-soft)" />
        </svg>
        <svg className={`${styles.fogLayer} ${styles.mobileFog}`} viewBox="0 0 700 875" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <filter id="contact-fog-mobile-soft" x="-10%" y="-55%" width="120%" height="210%">
              <feGaussianBlur stdDeviation="11" />
            </filter>
          </defs>
          <path className={styles.fogFar} d="M188 625 C236 605 279 608 316 624 C340 635 360 638 385 630 L385 653 C358 660 337 655 314 645 C277 629 235 626 188 650 Z" fill="#fff" fillOpacity=".82" filter="url(#contact-fog-mobile-soft)" />
          <path className={styles.fogNear} d="M190 697 C238 676 276 678 313 695 C333 704 347 705 366 699 L366 722 C346 730 330 725 311 717 C275 700 238 699 190 723 Z" fill="#fff" fillOpacity=".74" filter="url(#contact-fog-mobile-soft)" />
        </svg>
        <div className={styles.copy}>
          <p className={styles.eyebrow}><span className={styles.statusMark} /> Open to software engineering internships</p>
          <h1 id="contact-title" className={styles.title}>Let&apos;s<br /><em>build together.</em></h1>
          <p className={styles.intro}>I&apos;m Karkala Shiva Reddy, a Computer Science undergraduate at {profile.university}. I&apos;m glad to talk about backend engineering, a project, or an internship opportunity.</p>
          {socials.email && <div className={styles.emailRow}>
            <a className={styles.email} href={`mailto:${socials.email}`}><Mail aria-hidden size={17} /> <span>{socials.email}</span><ArrowUpRight aria-hidden size={17} /></a>
            <EmailCopyButton className={styles.copyButton}><Copy aria-hidden size={14} /><span>Copy address</span></EmailCopyButton>
          </div>}
        </div>

        <aside className={styles.routePanel} aria-label="Public profiles and portfolio routes">
          <div className={styles.panelTop}><span>Continue the conversation</span><span>01 — 04</span></div>
          <div className={styles.signal} aria-hidden="true"><i /><i /><i /><i /></div>
          <nav className={styles.panelLinks} aria-label="Profiles and portfolio">
            <a href={socials.github.url} target="_blank" rel="noreferrer"><span>01 / SOURCE</span><strong>GitHub</strong><ExternalLink aria-hidden size={16} /></a>
            <a href={socials.linkedin.url} target="_blank" rel="noreferrer"><span>02 / NETWORK</span><strong>LinkedIn</strong><ExternalLink aria-hidden size={16} /></a>
            <Link href="/projects"><span>03 / SELECTED WORK</span><strong>Project archive</strong><ArrowUpRight aria-hidden size={16} /></Link>
            <Link href="/quick-review"><span>04 / SUMMARY</span><strong>Quick review</strong><ArrowUpRight aria-hidden size={16} /></Link>
          </nav>
          <div className={styles.panelFoot}><span>DIRECT EMAIL IS BEST</span><a href={`mailto:${socials.email}`}>Email me <ArrowUpRight aria-hidden size={15} /></a></div>
        </aside>
      </section>

    </div>
  );
}
