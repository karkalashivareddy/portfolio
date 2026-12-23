import type { Metadata } from "next";
import "./globals.css";
import SiteShell from "../components/layout/SiteShell";
import Footer from "../components/layout/Footer";
import { profile, socials } from "../data/profile";
import { SITE_URL } from "../lib/site";
import localFont from "next/font/local";

const instrumentSerif = localFont({ src: "../public/fonts/studio-preview/instrument-serif-regular.woff2", variable: "--font-space", weight: "400", display: "swap" });
const manrope = localFont({ src: "../public/fonts/studio-preview/manrope-latin.woff2", variable: "--font-inter", weight: "400", display: "swap" });

export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
  title: {
    default: `${profile.displayName} — Computer Science undergraduate`,
    template: `%s · ${profile.displayName}`,
  },
  description: profile.headline,
  keywords: [
    "Shiva Reddy",
    "Karkala Shiva Reddy",
    "software engineer",
    "Java",
    "Data Structures & Algorithms",
    "backend",
    "full-stack",
    "competitive programming",
    "KL University",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    ...(SITE_URL ? { url: SITE_URL } : {}),
    siteName: `${profile.displayName} — Portfolio`,
    title: `${profile.displayName} — Computer Science undergraduate`,
    description: profile.headline,
    ...(SITE_URL ? { images: [
      {
        url: `${SITE_URL}/og.png`,
        width: 1200,
        height: 630,
        alt: profile.headline,
      },
    ] } : {}),
  },
  twitter: {
    card: SITE_URL ? "summary_large_image" : "summary",
    title: `${profile.displayName} — Computer Science undergraduate`,
    description: profile.headline,
    ...(SITE_URL ? { images: [`${SITE_URL}/og.png`] } : {}),
  },
  robots: { index: true, follow: true },
  ...(SITE_URL ? { alternates: { canonical: SITE_URL } } : {}),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: profile.name,
        alternateName: profile.displayName,
        jobTitle: "Computer Science Engineering Student",
        affiliation: {
          "@type": "CollegeOrUniversity",
          name: profile.universityLong,
        },
        alumniOf: { "@type": "CollegeOrUniversity", name: profile.universityLong },
        ...(SITE_URL ? { url: SITE_URL } : {}),
        sameAs: [socials.github.url, socials.linkedin.url, socials.codolio.url],
        knowsAbout: [
          "Software Engineering",
          "Java",
          "Data Structures",
          "Algorithms",
          "Backend Development",
          "Full-Stack Development",
          "Databases",
        ],
      },
      {
        "@type": "WebSite",
        name: `${profile.displayName} — Portfolio`,
        ...(SITE_URL ? { url: SITE_URL } : {}),
      },
    ],
  };

  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${instrumentSerif.variable} ${manrope.variable} antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#7aa2ff] focus:text-[#06070b] text-sm font-medium"
        >
          Skip to content
        </a>
        <SiteShell>
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
        </SiteShell>
      </body>
    </html>
  );
}
