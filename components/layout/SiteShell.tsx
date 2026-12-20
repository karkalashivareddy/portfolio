"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import Nav from "./Nav";
import WorldField from "./WorldField";
import { attachOutboundTracking, trackPageview } from "../../lib/client-analytics";

const CommandPalette = dynamic(() => import("./CommandPalette"), { ssr: false });

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const paletteOpener = useRef<HTMLElement | null>(null);
  const pathname = usePathname();
  const studioPreview = pathname === "/studio-preview";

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

  return (
    <>
      {!studioPreview && <WorldField />}
      {!studioPreview && <Nav onOpenPalette={openPalette} />}
      {!studioPreview && paletteOpen && <CommandPalette open onClose={closePalette} />}
      <div className="relative z-[1]">{children}</div>
    </>
  );
}
