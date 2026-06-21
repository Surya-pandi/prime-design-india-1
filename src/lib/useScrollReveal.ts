"use client";

import { useEffect, useRef } from "react";

/**
 * Observes all reveal-* elements within the returned ref's subtree and
 * adds the `revealed` class when they scroll into view, mirroring the
 * original site's vanilla-JS IntersectionObserver behavior.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const els = root.querySelectorAll(
      ".reveal-up, .reveal-left, .reveal-right, .reveal-card, .reveal-scale"
    );

    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    els.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return ref;
}
