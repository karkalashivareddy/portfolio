"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";

const KEY = "living-motion";
const EVENT = "living-motion-change";
const REDUCE = "(prefers-reduced-motion: reduce)";
const MotionContext = createContext({ paused: true, reduced: true, toggle: () => {} });

function readReduced() {
  return window.matchMedia(REDUCE).matches;
}

function readPaused() {
  if (readReduced()) return true;
  try { return window.localStorage.getItem(KEY) === "paused"; } catch { return false; }
}

function subscribe(callback: () => void) {
  const media = window.matchMedia(REDUCE);
  media.addEventListener("change", callback);
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    media.removeEventListener("change", callback);
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function writePaused(value: boolean) {
  try { window.localStorage.setItem(KEY, value ? "paused" : "playing"); } catch { /* storage may be disabled */ }
  window.dispatchEvent(new Event(EVENT));
}

export function useMotion() {
  return useContext(MotionContext);
}

export default function MotionProvider({ children }: { children: ReactNode }) {
  const reduced = useSyncExternalStore(subscribe, readReduced, () => true);
  const userPaused = useSyncExternalStore(subscribe, readPaused, () => true);
  const paused = reduced || userPaused;

  useEffect(() => {
    const root = document.documentElement;
    const syncVisibility = () => { root.dataset.pageVisible = String(!document.hidden); };
    root.dataset.motion = paused ? "paused" : "playing";
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      document.removeEventListener("visibilitychange", syncVisibility);
      delete root.dataset.motion;
      delete root.dataset.pageVisible;
    };
  }, [paused]);

  return (
    <MotionContext.Provider value={{ paused, reduced, toggle: () => { if (!reduced) writePaused(!userPaused); } }}>
      {children}
    </MotionContext.Provider>
  );
}

export function MotionToggle({ className = "" }: { className?: string }) {
  const { paused, reduced, toggle } = useMotion();
  return (
    <button
      type="button"
      className={className}
      onClick={toggle}
      aria-pressed={paused}
      aria-label={reduced ? "Motion is off because reduced motion is enabled" : paused ? "Play ambient motion" : "Pause ambient motion"}
      title={reduced ? "Reduced motion is enabled in your system settings" : undefined}
    >
      <span aria-hidden="true" className="motion-toggle-mark" />
      <span>{reduced ? "Motion off" : paused ? "Play motion" : "Pause motion"}</span>
    </button>
  );
}
