import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="portfolio-not-found">
      <section aria-labelledby="not-found-title">
        <p className="portfolio-not-found-label">THE INVISIBLE ENGINEER / ROUTE NOT FOUND</p>
        <h1 id="not-found-title">404<span>.</span></h1>
        <p className="portfolio-not-found-copy">This address does not match a page in the portfolio. Choose a route below to continue.</p>
        <nav aria-label="Helpful destinations">
          <Link href="/projects"><ArrowLeft aria-hidden="true" size={16}/> Browse the projects</Link>
          <Link href="/quick-review">Open the quick review <ArrowUpRight aria-hidden="true" size={16}/></Link>
        </nav>
      </section>
      <p className="portfolio-not-found-mark">KARKALA SHIVA REDDY / B.TECH COMPUTER SCIENCE</p>
    </div>
  );
}
