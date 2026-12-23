"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "./MotionProvider";

/** The real value is server-rendered; animation is only decoration. */
export default function CountUp({ value, duration = 900, metric }: { value: number; duration?: number; metric?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { paused } = useMotion();
  const done = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || paused || done.current) return;
    let raf = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      done.current = true;
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, Math.max(0, (now - start) / duration));
        el.textContent = Math.round(value * (1 - (1 - p) ** 3)).toLocaleString("en-IN");
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = value.toLocaleString("en-IN"); };
  }, [value, duration, paused]);
  return <span ref={ref} data-metric={metric} style={{ fontVariantNumeric: "tabular-nums" }}>{value.toLocaleString("en-IN")}</span>;
}
