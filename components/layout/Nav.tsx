"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Search as SearchIcon, X } from "lucide-react";

const LINKS = [
  { href: "/projects", label: "Work" },
  { href: "/coding", label: "Coding" },
  { href: "/github", label: "GitHub" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
const PRIMARY_LINKS = LINKS;

export default function Nav({ onOpenPalette }: { onOpenPalette: () => void }) {
  const pathname = usePathname();
  const hybridTheme = !pathname.startsWith("/admin");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let raf = 0;
    const update = () => setScrolled(window.scrollY > 24);
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        update();
      });
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenPalette();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onOpenPalette]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <div className="fixed top-0 inset-x-0 z-50 flex justify-center px-0 pointer-events-none">
      <header
        aria-label="Primary"
        className={`world-nav pointer-events-auto relative w-full flex items-center justify-between px-5 sm:px-8 transition-all duration-300 ${hybridTheme ? "hybrid-nav" : ""} ${
          scrolled
            ? "h-14 backdrop-blur-md bg-[rgba(10,11,12,.72)]"
            : "h-16 bg-[rgba(10,11,12,.28)] backdrop-blur-sm"
        }`}
      >
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[rgba(198,139,89,.45)] to-transparent"
        />
        <Link
          href="/"
          className="world-brand flex items-center gap-3 font-display font-semibold tracking-tight text-fg-0"
        >
          <span aria-hidden="true" className="world-brand-mark relative flex items-center justify-center w-7 h-7 text-[11px] font-mono text-cyan border border-cyan/50">SR</span>
          <span className="sr-only">Shiva Reddy B.Tech CS home</span>
          <span className="hidden sm:inline text-[15px]">
            Shiva Reddy
            <span className="ml-2 text-[10px] font-mono text-fg-2 tracking-[0.14em] uppercase">
              B.Tech CS
            </span>
          </span>
        </Link>

        <nav className="world-nav-links flex items-center gap-1" aria-label="Primary">
          {PRIMARY_LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`world-nav-link nav-link relative px-3 py-2 text-[13px] transition-colors ${
                isActive(l.href) ? "text-white" : "text-fg-1 hover:text-white"
              }`}
            >
              {isActive(l.href) && (
                <span className="nav-active" aria-hidden />
              )}
              <span className="relative">{l.label}</span>
            </Link>
          ))}
          <button
            type="button"
            onClick={onOpenPalette}
            data-cursor="COMMAND PALETTE"
            aria-label="Open site search. Keyboard shortcut: Control K."
            title="Search (Ctrl K)"
            className="world-nav-search ml-2 flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] text-fg-2 border border-line hover:text-fg-0 hover:border-line-strong transition-colors font-mono"
          >
            <SearchIcon className="w-3.5 h-3.5" aria-hidden />
            <span className="hidden lg:inline">Search</span>
            <kbd className="hidden lg:inline text-[10px] bg-white/[0.06] px-1.5 py-0.5 rounded">
              Ctrl K
            </kbd>
          </button>
        </nav>

        {hybridTheme && (
          <Link href="/quick-review" className="hybrid-quick-review">Quick review <ArrowUpRight size={14} aria-hidden="true" /></Link>
        )}

        <button
          ref={menuButtonRef}
          type="button"
          className="world-nav-menu flex items-center justify-center w-10 h-10 rounded-lg text-fg-0"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="world-route-menu"
          aria-label={open ? "Close site menu" : "Open site menu"}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {open && (
        <nav id="world-route-menu" className="world-route-menu pointer-events-auto absolute top-[calc(100%+10px)] right-4 w-[min(22rem,calc(100vw-2rem))] border border-line-strong bg-ink/95 backdrop-blur-xl px-3 pb-3 pt-3 flex flex-col gap-1 shadow-[0_16px_48px_-16px_rgba(0,0,0,0.8)]" aria-label="Site destinations">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`px-3 py-2.5 rounded-lg text-sm ${
                isActive(l.href) ? "text-white bg-white/[0.06]" : "text-fg-1"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenPalette();
            }}
            className="px-3 py-2.5 rounded-lg text-sm text-fg-1 text-left"
          >
            Ctrl K — Command palette
          </button>
        </nav>
      )}
    </div>
  );
}
