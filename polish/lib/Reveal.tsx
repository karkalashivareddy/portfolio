"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Kind = "rise" | "wash" | "left" | "right";
const FROM: Record<Kind, Keyframe> = {
  rise: { opacity: 0, transform: "translateY(32px)" },
  wash: { opacity: 0, clipPath: "inset(0 100% 0 0)" }, // painted on, left to right
  left: { opacity: 0, transform: "translateX(-40px)" },
  right: { opacity: 0, transform: "translateX(40px)" },
};

/** Server HTML is fully visible. Only blocks still BELOW the screen are hidden, then revealed once. */
export default function Reveal({ children, kind = "rise", delay = 0, className }:
  { children: ReactNode; kind?: Kind; delay?: number; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current, frame = box.current;
    if (!el || !frame || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (document.documentElement.dataset.motion === "paused") return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
    const animation = el.animate([FROM[kind], { opacity: 1, transform: "none", clipPath: "inset(0 0 0 0)" }],
      { duration: kind === "wash" ? 1100 : 750, delay, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" });
    animation.pause();
    // Watch the unclipped outer box: a fully clipped element is never reported as intersecting.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { animation.play(); io.disconnect(); }
    }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(frame);
    const show = () => animation.cancel(); // keyboard focus or printing must never meet hidden content
    el.addEventListener("focusin", show);
    window.addEventListener("beforeprint", show);
    return () => { io.disconnect(); animation.cancel(); el.removeEventListener("focusin", show); window.removeEventListener("beforeprint", show); };
  }, [kind, delay]);
  return <div ref={box} className={className}><div ref={ref}>{children}</div></div>;
}
