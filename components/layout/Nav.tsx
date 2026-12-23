"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Leaf, Menu, Search as SearchIcon, X } from "lucide-react";
import { MotionToggle } from "../living/MotionProvider";

const LINKS = [
  { href: "/projects", label: "Work" },
  { href: "/coding", label: "Coding" },
  { href: "/github", label: "GitHub" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
const MENU_LINKS = [
  ...LINKS,
  { href: "/journey", label: "Journey" },
  { href: "/systems", label: "Skills map" },
  { href: "/learning", label: "Learning" },
  { href: "/quick-review", label: "Quick review" },
];

export default function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const lastY = useRef(0);

  const closeMenu = useCallback((restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const direction = y - lastY.current;
      const focused = headerRef.current?.contains(document.activeElement) ?? false;
      setScrolled(y > 24);
      setHidden(y > 120 && direction > 4 && !focused && !open);
      if (direction < -3) setHidden(false);
      lastY.current = y;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [open, pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        closeMenu();
        onOpenPalette();
      }
      if (event.key === "Escape" && open) {
        event.preventDefault();
        closeMenu(true);
      }
      if (event.key === "Tab" && open) {
        const panel = document.getElementById("world-route-menu");
        const items = panel?.querySelectorAll<HTMLElement>("a[href],button:not([disabled])");
        if (!items?.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeMenu, onOpenPalette, open]);

  useEffect(() => {
    if (!open) return;
    requestAnimationFrame(() => document.querySelector<HTMLElement>("#world-route-menu a")?.focus());
  }, [open]);

  const isActive = (href: string) => href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div className="living-nav-wrap">
      <header
        ref={headerRef}
        aria-label="Site header"
        className={`living-nav ${scrolled ? "is-scrolled" : ""} ${hidden ? "is-hidden" : ""}`}
      >
        <Link href="/" className="living-brand" aria-label="Karkala Shiva Reddy, home">
          <span className="living-brand-mark" aria-hidden="true">SR</span>
          <span>Karkala Shiva Reddy</span>
        </Link>

        <nav className="living-nav-links" aria-label="Primary">
          {LINKS.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined} className="living-nav-link">
              {isActive(href) && <Leaf className="living-nav-leaf" size={12} strokeWidth={1.8} aria-hidden="true" />}
              {label}
            </Link>
          ))}
        </nav>

        <div className="living-nav-actions">
          <Link href="/quick-review" className="living-quick-review">Quick review <ArrowUpRight size={14} aria-hidden="true" /></Link>
          <button type="button" onClick={onOpenPalette} className="living-search" aria-label="Open site search. Shortcut: Control K." title="Search (Ctrl K)">
            <SearchIcon size={17} aria-hidden="true" />
            <span>Search</span>
          </button>
          <MotionToggle className="living-motion-toggle" />
          <button
            ref={menuButtonRef}
            type="button"
            className="living-menu-toggle"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="world-route-menu"
            aria-label={open ? "Close site menu" : "Open site menu"}
          >
            {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </header>

      {open && (
        <>
          <button className="living-menu-scrim" type="button" aria-label="Close menu" onClick={() => closeMenu(true)} />
          <nav id="world-route-menu" className="living-route-menu" aria-label="Site destinations">
            <svg className="living-menu-branch" viewBox="0 0 140 90" aria-hidden="true"><path d="M5 85C40 68 48 48 66 7M47 55 22 35m29 7 25-21m-13 7 19 18m-23-2-30 8" /></svg>
            {MENU_LINKS.map(({ href, label }, index) => (
              <Link key={href} href={href} onClick={() => closeMenu()} className="living-route-link" style={{ "--row-index": index } as React.CSSProperties} aria-current={isActive(href) ? "page" : undefined}>
                <span>{label}</span>{isActive(href) && <Leaf size={14} aria-hidden="true" />}
              </Link>
            ))}
            <button type="button" onClick={() => { closeMenu(); onOpenPalette(); }} className="living-route-link living-route-search" style={{ "--row-index": MENU_LINKS.length } as React.CSSProperties}>Search the site <SearchIcon size={15} aria-hidden="true" /></button>
          </nav>
        </>
      )}
    </div>
  );
}
