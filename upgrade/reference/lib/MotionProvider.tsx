"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";

const KEY = "motion";
const EVENT = "motion-change";
const REDUCE = "(prefers-reduced-motion: reduce)";

function subscribe(cb: () => void) {
  const mq = window.matchMedia(REDUCE);
  mq.addEventListener("change", cb);
  window.addEventListener(EVENT, cb);
  return () => { mq.removeEventListener("change", cb); window.removeEventListener(EVENT, cb); };
}
let memory: string | null = null;
function read(): boolean {
  let saved = memory;
  try { saved = window.localStorage.getItem(KEY) ?? memory; } catch { /* storage blocked */ }
  return window.matchMedia(REDUCE).matches || saved === "paused";
}
function write(paused: boolean) {
  memory = paused ? "paused" : "playing";
  try { window.localStorage.setItem(KEY, memory); } catch { /* storage blocked */ }
  window.dispatchEvent(new Event(EVENT));
}

const Ctx = createContext({ paused: true, toggle: () => {} });
export const useMotion = () => useContext(Ctx);

/** Wrap the app once. Every ambient animation reads this. */
export default function MotionProvider({ children }: { children: ReactNode }) {
  const paused = useSyncExternalStore(subscribe, read, () => true);
  useEffect(() => { document.documentElement.dataset.motion = paused ? "paused" : "playing"; }, [paused]);
  return <Ctx.Provider value={{ paused, toggle: () => write(!paused) }}>{children}</Ctx.Provider>;
}

export function MotionToggle({ className }: { className?: string }) {
  const { paused, toggle } = useMotion();
  return (
    <button type="button" className={className} onClick={toggle}>
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}
