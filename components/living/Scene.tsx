"use client";

import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

export default function Scene({
  children,
  className = "",
  label,
}: {
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let intersects = false;
    const sync = () => {
      element.dataset.live = String(intersects && !document.hidden);
    };
    if (typeof IntersectionObserver === "undefined") {
      element.dataset.live = String(!document.hidden);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      intersects = entry.isIntersecting;
      sync();
    }, { threshold: 0.01 });
    const onVisibility = () => sync();
    observer.observe(element);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      delete element.dataset.live;
    };
  }, []);

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || document.documentElement.dataset.motion === "paused") return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    event.currentTarget.style.setProperty("--px", ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3));
    event.currentTarget.style.setProperty("--py", ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3));
  };

  const reset = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    event.currentTarget.style.setProperty("--px", "0");
    event.currentTarget.style.setProperty("--py", "0");
  };

  return (
    <div
      ref={ref}
      className={`scene ${className}`.trim()}
      data-live="false"
      role={label ? "group" : undefined}
      aria-label={label}
      onPointerMove={move}
      onPointerLeave={reset}
    >
      {children}
    </div>
  );
}
