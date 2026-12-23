"use client";

import { useEffect } from "react";
import styles from "./HybridHome.module.css";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

const documentTop = (element: HTMLElement) => {
  let top = 0;
  let current: HTMLElement | null = element;
  while (current && current !== document.body) {
    top += current.offsetTop;
    current = current.offsetParent instanceof HTMLElement ? current.offsetParent : null;
  }
  return top;
};

/** Lightweight scroll choreography for the illustrated home sequence.
 * Every state is a direct function of scroll position, so reverse and fast
 * scrolling reach the same visual state without queued animation work.
 */
export default function PortfolioMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".hybrid-home");
    if (!root) return;
    const site: HTMLElement = root;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const hero = site.querySelector<HTMLElement>(`.${styles.hero}`);
    const featured = site.querySelector<HTMLElement>(`.${styles.featured}`);
    const folio = site.querySelector<HTMLElement>(`.${styles.folio}`);
    const trail = site.querySelector<SVGPathElement>(`.${styles.trailBridge} path`);
    const art = site.querySelectorAll<HTMLElement>(`.${styles.heroArt}`);
    const cards = [...site.querySelectorAll<HTMLElement>(`.${styles.projectCard}, .${styles.projectFeature}`)];
    const toggle = site.querySelector<HTMLButtonElement>(`.${styles.motionToggle}`);
    if (!hero || !featured || !folio) return;

    let frame = 0;
    let disposed = false;
    let heroVisible = typeof IntersectionObserver === "undefined";
    let userPaused = false;
    let heroHeight = hero.offsetHeight;
    let featuredTop = documentTop(featured);
    let cardTops = cards.map(documentTop);
    const canopyAssets = Array.from(site.querySelectorAll<HTMLImageElement | HTMLSourceElement>("[data-landscape-static][data-landscape-motion]"));
    site.dataset.motionReady = "true";

    type CanopyMode = "static" | "growth" | "motion";
    const setCanopySource = (mode: CanopyMode) => {
      for (const asset of canopyAssets) {
        const isSource = asset instanceof HTMLSourceElement;
        const attribute = isSource ? "srcset" : "src";
        const next = mode === "motion"
          ? asset.dataset.landscapeMotion
          : mode === "growth"
            ? asset.dataset.landscapeGrowth
            : asset.dataset.landscapeStatic;
        if (next && asset.getAttribute(attribute) !== next) asset.setAttribute(attribute, next);
      }
    };

    let growthAssetsReady = false;
    let growthAssetsFailed = false;
    let startGrowthTimer = 0;
    let settleGrowthTimer = 0;
    const clearGrowthTimers = () => {
      if (startGrowthTimer) window.clearTimeout(startGrowthTimer);
      if (settleGrowthTimer) window.clearTimeout(settleGrowthTimer);
      startGrowthTimer = 0;
      settleGrowthTimer = 0;
    };

    const beginGrowth = () => {
      if (media.matches || userPaused || !heroVisible || document.hidden || !growthAssetsReady) return;
      site.dataset.canopyPhase = "forming";
      setCanopySource("growth");
      settleGrowthTimer = window.setTimeout(() => {
        settleGrowthTimer = 0;
        if (media.matches || userPaused || !heroVisible || document.hidden) {
          delete site.dataset.canopyPhase;
          setCanopySource("static");
          return;
        }
        site.dataset.canopyPhase = "wind";
        setCanopySource("motion");
      }, 1900);
    };

    function syncAmbient() {
      const reduced = media.matches;
      const active = !reduced && !userPaused && heroVisible && !document.hidden;
      site.querySelectorAll<SVGElement>(`.${styles.desktopFogLayer}, .${styles.mobileFogLayer}`).forEach((layer) => {
        layer.setAttribute("data-paused", String(!active));
      });
      if (toggle) {
        toggle.hidden = reduced;
        toggle.setAttribute("aria-pressed", String(userPaused));
        toggle.setAttribute("aria-label", userPaused ? "Resume scene" : "Pause scene");
        toggle.textContent = userPaused ? "Resume scene" : "Pause scene";
      }
      if (active) {
        site.dataset.landscapeActive = "true";
        if (!growthAssetsReady && growthAssetsFailed) {
          site.dataset.canopyPhase = "wind";
          setCanopySource("motion");
        } else if (!growthAssetsReady) {
          site.dataset.canopyPhase = "loading";
          setCanopySource("static");
        } else if (site.dataset.canopyPhase === "wind") {
          setCanopySource("motion");
        } else if (site.dataset.canopyPhase === "forming") {
          setCanopySource("growth");
        } else if (site.dataset.canopyPhase !== "waiting") {
          site.dataset.canopyPhase = "waiting";
          setCanopySource("static");
          startGrowthTimer = window.setTimeout(() => {
            startGrowthTimer = 0;
            beginGrowth();
          }, 300);
        }
      } else {
        clearGrowthTimers();
        delete site.dataset.landscapeActive;
        delete site.dataset.canopyPhase;
        setCanopySource("static");
      }
    }

    const responsiveGrowthSource = window.matchMedia("(max-width: 620px)").matches
      ? site.querySelector<HTMLSourceElement>("source[data-landscape-growth]")?.dataset.landscapeGrowth
      : site.querySelector<HTMLImageElement>(`.${styles.heroArt}`)?.dataset.landscapeGrowth;
    const leafImages = Array.from(site.querySelectorAll<HTMLImageElement>("picture[data-canopy-leaf] img"));
    const preload = (url: string) => new Promise<boolean>((resolve) => {
      const image = new Image();
      image.decoding = "async";
      image.onload = () => resolve(true);
      image.onerror = () => resolve(false);
      image.src = url;
      if (image.complete) resolve(image.naturalWidth > 0);
      else void image.decode?.().then(() => resolve(true)).catch(() => resolve(false));
    });
    const growthAssets = [responsiveGrowthSource, ...leafImages.map((image) => image.currentSrc || image.src)]
      .filter((url): url is string => Boolean(url));
    void Promise.all(growthAssets.map(preload)).then((loaded) => {
      growthAssetsReady = loaded.length > 0 && loaded.every(Boolean);
      growthAssetsFailed = !growthAssetsReady;
      if (!disposed) syncAmbient();
    });

    const toggleMotion = () => {
      userPaused = !userPaused;
      syncAmbient();
    };
    const treePauseChange = (event: Event) => {
      const value = (event as CustomEvent<boolean>).detail;
      if (typeof value !== "boolean") return;
      userPaused = value;
      syncAmbient();
    };
    toggle?.addEventListener("click", toggleMotion);
    document.addEventListener("hybrid-tree-pause", treePauseChange);
    const visibilityChange = () => syncAmbient();
    document.addEventListener("visibilitychange", visibilityChange);
    const intersection = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries) => {
      heroVisible = entries.some((entry) => entry.isIntersecting);
      syncAmbient();
    }, { threshold: 0.01 });
    intersection?.observe(hero);
    syncAmbient();

    const update = () => {
      frame = 0;
      if (media.matches) {
        delete site.dataset.motionReady;
        delete site.dataset.landscapeActive;
        folio.style.removeProperty("--folio-progress");
        hero.style.removeProperty("--hero-progress");
        for (const layer of art) layer.style.removeProperty("transform");
        for (const card of cards) card.style.removeProperty("--project-reveal");
        syncAmbient();
        return;
      }
      const viewport = window.innerHeight || 1;
      const scrollY = window.scrollY;
      const heroProgress = clamp(scrollY / Math.max(1, heroHeight * 0.8));
      const folioStart = Math.max(0, featuredTop - viewport * 0.88);
      const folioProgress = clamp((window.scrollY - folioStart) / (viewport * 0.64));

      // Element positions are measured after layout changes and cached. Scroll
      // frames then use only arithmetic and compositor transforms, with no
      // repeated geometry reads that can force style or layout recalculation.
      const cardProgress = cardTops.map((top) => clamp((viewport * 0.84 - (top - scrollY) - 14) / (viewport * 0.48 - 14)));

      hero.style.setProperty("--hero-progress", heroProgress.toFixed(4));
      if (!site.hasAttribute("data-motion-ready")) site.dataset.motionReady = "true";
      folio.style.setProperty("--folio-progress", folioProgress.toFixed(4));
      if (trail) trail.style.strokeDashoffset = String(1 - folioProgress);
      cards.forEach((card, index) => card.style.setProperty("--project-reveal", cardProgress[index].toFixed(4)));
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const measureLayout = () => {
      heroHeight = hero.offsetHeight;
      featuredTop = documentTop(featured);
      cardTops = cards.map(documentTop);
      requestUpdate();
    };

    update();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", measureLayout, { passive: true });
    media.addEventListener("change", requestUpdate);
    const resizeObserver = new ResizeObserver(measureLayout);
    resizeObserver.observe(hero);
    resizeObserver.observe(featured);
    cards.forEach((card) => resizeObserver.observe(card));
    void document.fonts.ready.then(() => {
      if (!disposed) measureLayout();
    });
    return () => {
      disposed = true;
      resizeObserver.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", measureLayout);
      media.removeEventListener("change", requestUpdate);
      document.removeEventListener("visibilitychange", visibilityChange);
      intersection?.disconnect();
      toggle?.removeEventListener("click", toggleMotion);
      document.removeEventListener("hybrid-tree-pause", treePauseChange);
      clearGrowthTimers();
      setCanopySource("static");
      delete site.dataset.motionReady;
      delete site.dataset.landscapeActive;
      folio.style.removeProperty("--folio-progress");
      hero.style.removeProperty("--hero-progress");
      for (const layer of art) layer.style.removeProperty("transform");
      for (const card of cards) card.style.removeProperty("--project-reveal");
    };
  }, []);

  return null;
}
