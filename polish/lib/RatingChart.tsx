"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./RatingChart.module.css";

type Point = { contest: string; date: string; rating: number };
const W = 1000, H = 360, PAD = { l: 56, r: 24, t: 24, b: 40 };

/** One continuous line. x = contest ORDER (two contests in one month never stack).
 *  Drawn by revealing a clip rectangle: no stroke-dasharray, no vector-effect, so no gaps. */
export default function RatingChart({ points }: { points: Point[] }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(points.length - 1);
  const values = points.map((p) => p.rating);
  const lo = Math.floor(Math.min(...values) / 200) * 200, hi = Math.ceil(Math.max(...values) / 200) * 200 || lo + 200;
  const x = (i: number) => PAD.l + (i / Math.max(1, points.length - 1)) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - (v - lo) / (hi - lo || 1)) * (H - PAD.t - PAD.b);
  const line = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.rating).toFixed(1)}`).join(" ");
  const ticks = Array.from({ length: (hi - lo) / 200 + 1 }, (_, i) => lo + i * 200);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.8) return;
    el.dataset.state = "waiting";
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.state = "drawn"; io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el);
    return () => { io.disconnect(); delete el.dataset.state; };
  }, []);

  const p = points[active];
  if (!p) return null;
  return (
    <figure ref={ref} className={styles.chart}>
      <p className={styles.readout} aria-live="polite"><strong>{p.rating}</strong> {p.contest}, {p.date}</p>
      <div className={styles.scroll}>
        <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="Contest rating by contest">
          {ticks.map((t) => (<g key={t}><line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} /><text x={PAD.l - 10} y={y(t) + 4}>{t}</text></g>))}
          <clipPath id="rating-reveal"><rect className={styles.wipe} x="0" y="0" width={W} height={H} /></clipPath>
          <g clipPath="url(#rating-reveal)">
            <path className={styles.area} d={`${line} L${x(points.length - 1)} ${H - PAD.b} L${x(0)} ${H - PAD.b}Z`} />
            <path className={styles.line} d={line} />
          </g>
          {points.map((pt, i) => (
            <circle key={pt.contest} cx={x(i)} cy={y(pt.rating)} r={i === active ? 9 : 6} tabIndex={0} role="button"
              aria-label={`${pt.contest}, ${pt.date}, ${pt.rating}`}
              onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} />
          ))}
        </svg>
      </div>
    </figure>
  );
}
