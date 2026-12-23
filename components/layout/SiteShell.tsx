"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Nav from "./Nav";
import { attachOutboundTracking, trackPageview } from "../../lib/client-analytics";
import MotionProvider from "../living/MotionProvider";

const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const paletteOpener = useRef<HTMLElement | null>(null);
  const routeScrollPositions = useRef(new Map<string, number>());
  const pendingHistoryRestore = useRef<string | null>(null);
  const pathname = usePathname();

  const openPalette = () => {
    paletteOpener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setPaletteOpen(true);
  };

  const closePalette = () => {
    setPaletteOpen(false);
    window.requestAnimationFrame(() => paletteOpener.current?.focus());
  };

  useEffect(() => {
    trackPageview(pathname, document.referrer ? new URL(document.referrer).origin : undefined);
  }, [pathname]);

  useEffect(() => attachOutboundTracking(), []);

  useEffect(() => {
    const savePosition = () => routeScrollPositions.current.set(pathname, window.scrollY);
    savePosition();
    window.addEventListener("scroll", savePosition, { passive: true });
    return () => {
      savePosition();
      window.removeEventListener("scroll", savePosition);
    };
  }, [pathname]);

  useLayoutEffect(() => {
    if (pendingHistoryRestore.current !== pathname) return;
    pendingHistoryRestore.current = null;
    const position = routeScrollPositions.current.get(pathname) ?? 0;
    let firstFrame = 0;
    let secondFrame = 0;
    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => window.scrollTo(0, position));
    });
    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
    };
  }, [pathname]);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    let restoreTimer = 0;
    const markHistoryTraversal = () => {
      // Smooth scroll is useful for deliberate anchor links, but it makes the
      // browser's history restoration look like a slow jump through the page.
      document.documentElement.classList.add("history-restoring");
      pendingHistoryRestore.current = window.location.pathname;
      window.clearTimeout(restoreTimer);
      restoreTimer = window.setTimeout(() => {
        document.documentElement.classList.remove("history-restoring");
      }, 1200);
    };
    window.addEventListener("popstate", markHistoryTraversal);
    return () => {
      window.removeEventListener("popstate", markHistoryTraversal);
      window.clearTimeout(restoreTimer);
      document.documentElement.classList.remove("history-restoring");
    };
  }, []);

  return (
    <>
      <MotionProvider>
        <Nav onOpenPalette={openPalette} />
        {paletteOpen && <CommandPalette open onClose={closePalette} />}
        <div className="relative z-[1]">{children}</div>
      </MotionProvider>
    </>
  );
}
