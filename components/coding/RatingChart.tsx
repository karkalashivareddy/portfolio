"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import styles from "./RatingChart.module.css";

type Point = { contest: string; date: string; rating: number };
const W = 1000, H = 360, PAD = { l: 56, r: 24, t: 24, b: 40 };

export default function RatingChart({ points }: { points: Point[] }) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(points.length - 1);
  const uid = useId().replace(/:/g, "");
  const values = points.map((p) => p.rating);
  const lo = Math.floor(Math.min(...values) / 200) * 200;
  const hi = Math.ceil(Math.max(...values) / 200) * 200 || lo + 200;
  const x = (i: number) => PAD.l + i / Math.max(1, points.length - 1) * (W - PAD.l - PAD.r);
  const y = (v: number) => PAD.t + (1 - (v - lo) / (hi - lo || 1)) * (H - PAD.t - PAD.b);
  const line = points.map((p, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(p.rating).toFixed(1)}`).join(" ");
  const ticks = Array.from({ length: (hi - lo) / 200 + 1 }, (_, i) => lo + i * 200);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.dataset.motion === "paused") return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.dataset.state = "waiting";
        requestAnimationFrame(() => { el.dataset.state = "drawn"; });
        io.disconnect();
      }
    }, { threshold: 0.2 });
    io.observe(el);
    return () => { io.disconnect(); delete el.dataset.state; };
  }, []);

  const point = points[active];
  if (!point) return null;
  const chooseByKey = (event: KeyboardEvent<SVGCircleElement>, index: number) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setActive(index); }
  };
  return <figure ref={ref} className={styles.chart}>
    <p className={styles.readout} aria-live="polite"><strong>{point.rating.toLocaleString("en-US")}</strong> {point.contest}, {point.date}</p>
    <div className={styles.scroll}>
      <svg viewBox={`0 0 ${W} ${H}`} role="group" aria-label="CodeChef rating by contest">
        {ticks.map((tick) => <g key={tick}><line x1={PAD.l} x2={W - PAD.r} y1={y(tick)} y2={y(tick)} /><text x={PAD.l - 10} y={y(tick) + 4}>{tick}</text></g>)}
        <clipPath id={`rating-reveal-${uid}`}><rect className={styles.wipe} x="0" y="0" width={W} height={H} /></clipPath>
        <g clipPath={`url(#rating-reveal-${uid})`}><path className={styles.area} d={`${line} L${x(points.length - 1)} ${H - PAD.b} L${x(0)} ${H - PAD.b}Z`} /><path className={styles.line} d={line} /></g>
        {points.map((item, index) => <circle key={item.contest} cx={x(index)} cy={y(item.rating)} r={index === active ? 9 : 6} tabIndex={0} role="button" aria-label={`${item.contest}, ${item.date}, ${item.rating}`} aria-pressed={index === active} onPointerEnter={() => setActive(index)} onFocus={() => setActive(index)} onClick={() => setActive(index)} onKeyDown={(event) => chooseByKey(event, index)} />)}
      </svg>
    </div>
  </figure>;
}
