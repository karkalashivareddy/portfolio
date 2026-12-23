"use client";

import type { PointerEvent, ReactNode } from "react";
import styles from "./SpotlightCard.module.css";

/** Hover: light follows the pointer, tilt under 3 degrees. Keyboard focus gets the lift too. */
export default function SpotlightCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || document.documentElement.dataset.motion === "paused") return;
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--x", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--y", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--rx", `${((0.5 - y) * 3).toFixed(2)}deg`);
    el.style.setProperty("--ry", `${((x - 0.5) * 3).toFixed(2)}deg`);
  };
  const leave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty("--rx"); e.currentTarget.style.removeProperty("--ry");
  };
  return <div className={`${styles.card} ${className}`} onPointerMove={move} onPointerLeave={leave}>{children}</div>;
}
