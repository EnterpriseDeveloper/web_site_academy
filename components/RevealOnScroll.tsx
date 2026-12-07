"use client";

import { cloneElement, useCallback, useState, type ReactElement } from "react";

const revealCallbacks = new Map<Element, () => void>();
let observer: IntersectionObserver | undefined;

function observeReveal(element: HTMLElement, reveal: () => void) {
  if (typeof window.IntersectionObserver !== "function") {
    const frame = window.requestAnimationFrame(reveal);
    return () => window.cancelAnimationFrame(frame);
  }

  const revealObserver = (observer ??= new IntersectionObserver(
    (entries, currentObserver) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const callback = revealCallbacks.get(entry.target);
        revealCallbacks.delete(entry.target);
        currentObserver.unobserve(entry.target);
        callback?.();
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
  ));

  revealCallbacks.set(element, reveal);
  revealObserver.observe(element);
  return () => {
    revealObserver.unobserve(element);
    revealCallbacks.delete(element);
  };
}

export function RevealOnScroll({ element }: { element: ReactElement<Record<string, unknown>> }) {
  const [revealed, setRevealed] = useState(false);
  const watch = useCallback((node: HTMLElement | null) => {
    if (node) return observeReveal(node, () => setRevealed(true));
  }, []);

  const className = revealed
    ? [element.props.className, "is-revealed"].filter(Boolean).join(" ")
    : element.props.className;

  return cloneElement(element, { ref: watch, className });
}
