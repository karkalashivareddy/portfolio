"use client";

import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from "react";

const ProjectExhibit3D = lazy(() => import("../projects/ProjectExhibit3D"));

type Props = {
  slug: string;
  title: string;
  poster: ReactNode;
};

/**
 * Keep the server-rendered exhibit artwork visible, and hydrate its interactive
 * renderer only as the gallery approaches the viewport. This avoids paying the
 * project-scene bundle and its hydration cost during the initial homepage visit.
 */
export default function LazyWorldExhibit({ slug, title, poster }: Props) {
  const sentinelRef = useRef<HTMLSpanElement>(null);
  const [nearViewport, setNearViewport] = useState(false);

  useEffect(() => {
    if (nearViewport) return;
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const gallery = sentinel.closest(".ie-exhibit-art");
    if (!gallery || !("IntersectionObserver" in window)) {
      setNearViewport(true);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      setNearViewport(true);
      observer.disconnect();
    }, { rootMargin: "640px 0px" });
    observer.observe(gallery);
    return () => observer.disconnect();
  }, [nearViewport]);

  return <>
    <span ref={sentinelRef} aria-hidden="true" hidden data-lazy-world-exhibit data-state={nearViewport ? "active" : "deferred"} />
    {nearViewport ? (
      <Suspense fallback={poster}>
        <ProjectExhibit3D slug={slug} title={title} poster={poster} context="archive" />
      </Suspense>
    ) : poster}
  </>;
}
